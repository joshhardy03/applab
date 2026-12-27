package uk.tradebot.tickwidget

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/** The app's data, shared by the widget and the JavaScript side. Shape: see SPEC.md. */
object TickStore {
  class Item(val id: String, val label: String, val done: Boolean)

  private fun prefs(context: Context): SharedPreferences =
    context.getSharedPreferences("dailyticks", Context.MODE_PRIVATE)

  fun today(): String = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

  @Synchronized
  fun read(context: Context): JSONObject {
    prefs(context).getString("state", null)?.let { return JSONObject(it) }
    return firstRun().also { write(context, it) }
  }

  @Synchronized
  fun setHabits(context: Context, habits: JSONArray) {
    write(context, read(context).put("habits", habits))
  }

  @Synchronized
  fun setDone(context: Context, day: String, id: String, done: Boolean) {
    val state = read(context)
    val days = state.getJSONObject("done")
    val ids = strings(days.optJSONArray(day)).filter { it != id }
    days.put(day, JSONArray(if (done) ids + id else ids))
    write(context, state)
  }

  /** Today's habits in the user's order. Same rule as isDue() in habits.ts. */
  fun dueToday(context: Context): List<Item> {
    val state = read(context)
    val today = today()
    val weekday = Calendar.getInstance().get(Calendar.DAY_OF_WEEK) - 1 // 0 = Sunday
    val done = strings(state.getJSONObject("done").optJSONArray(today))
    val habits = state.getJSONArray("habits")
    return (0 until habits.length()).map { habits.getJSONObject(it) }
      .filter { h ->
        val days = h.getJSONArray("days")
        h.getString("created") <= today && (0 until days.length()).any { days.getInt(it) == weekday }
      }
      .map { h ->
        val id = h.getString("id")
        Item(id, "${h.optString("emoji")} ${h.getString("name")}".trim(), id in done)
      }
  }

  private fun strings(array: JSONArray?): List<String> =
    if (array == null) emptyList() else (0 until array.length()).map { array.getString(it) }

  // commit(), not apply(): the process may be stopped right after a widget tap.
  private fun write(context: Context, state: JSONObject) {
    prefs(context).edit().putString("state", state.toString()).commit()
  }

  /** Keep in step with firstRun() in habits.ts. */
  private fun firstRun(): JSONObject {
    val habits = JSONArray()
    listOf(
      Triple("workout", "💪", "Work out"),
      Triple("learn", "📚", "Learn"),
      Triple("eatclean", "🥗", "Eat clean")
    ).forEach { (id, emoji, name) ->
      habits.put(
        JSONObject().put("id", id).put("emoji", emoji).put("name", name)
          .put("days", JSONArray(listOf(0, 1, 2, 3, 4, 5, 6))).put("created", today())
      )
    }
    return JSONObject().put("habits", habits).put("done", JSONObject())
  }
}
