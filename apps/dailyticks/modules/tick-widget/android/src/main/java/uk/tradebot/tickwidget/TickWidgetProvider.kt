package uk.tradebot.tickwidget

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import android.widget.RemoteViews
import androidx.annotation.RequiresApi
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/** Home-screen checklist. Each row is a real checkbox, so it flips as soon as it is tapped. */
class TickWidgetProvider : AppWidgetProvider() {
  override fun onReceive(context: Context, intent: Intent) {
    when (intent.action) {
      ACTION_TICK -> {
        val id = intent.getStringExtra(EXTRA_ID) ?: return
        val done = intent.getBooleanExtra(RemoteViews.EXTRA_CHECKED, false)
        // Always today's date, even if the widget was drawn before midnight.
        TickStore.setDone(context, TickStore.today(), id, done)
        if (done) Buzz.play(context, allDone = TickStore.dueToday(context).all { it.done })
        refresh(context)
        TickWidgetModule.notifyChanged()
      }
      ACTION_NEW_DAY, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED -> refresh(context)
      else -> super.onReceive(context, intent)
    }
  }

  override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) = refresh(context)

  companion object {
    private const val ACTION_TICK = "uk.tradebot.tickwidget.TICK"
    private const val ACTION_NEW_DAY = "uk.tradebot.tickwidget.NEW_DAY"
    private const val EXTRA_ID = "habit"

    fun refresh(context: Context) {
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
      val manager = AppWidgetManager.getInstance(context) ?: return
      val ids = manager.getAppWidgetIds(ComponentName(context, TickWidgetProvider::class.java))
      if (ids.isEmpty()) return
      manager.updateAppWidget(ids, render(context))
      scheduleNewDay(context)
    }

    @RequiresApi(Build.VERSION_CODES.S)
    private fun render(context: Context): RemoteViews {
      val items = TickStore.dueToday(context)
      val done = items.count { it.done }
      val allDone = items.isNotEmpty() && done == items.size
      val views = RemoteViews(context.packageName, R.layout.tick_widget)
      views.setTextViewText(R.id.tick_day, SimpleDateFormat("EEE d MMM", Locale.getDefault()).format(Date()))
      views.setTextViewText(
        R.id.tick_count,
        if (allDone) context.getString(R.string.tick_all_done)
        else context.getString(R.string.tick_count, done, items.size)
      )
      // A finished day turns the header solid, so it shows at a glance.
      views.setInt(R.id.tick_header, "setBackgroundResource", if (allDone) R.drawable.tick_header_done else 0)
      views.setColor(R.id.tick_day, "setTextColor", if (allDone) R.color.tick_on_accent else R.color.tick_text)
      views.setColor(R.id.tick_count, "setTextColor", if (allDone) R.color.tick_on_accent else R.color.tick_muted)
      views.setProgressBar(R.id.tick_progress, maxOf(items.size, 1), done, false)

      val rows = RemoteViews.RemoteCollectionItems.Builder().setHasStableIds(true).setViewTypeCount(1)
      items.forEach { item ->
        val row = RemoteViews(context.packageName, R.layout.tick_widget_row)
        row.setTextViewText(R.id.tick_box, item.label)
        row.setCompoundButtonChecked(R.id.tick_box, item.done)
        row.setOnCheckedChangeResponse(
          R.id.tick_box,
          RemoteViews.RemoteResponse.fromFillInIntent(Intent().putExtra(EXTRA_ID, item.id))
        )
        rows.addItem(item.id.hashCode().toLong(), row)
      }
      views.setRemoteAdapter(R.id.tick_list, rows.build())
      views.setEmptyView(R.id.tick_list, R.id.tick_empty)
      // Mutable so the launcher can add the habit id and the new checked state. The intent names
      // this class explicitly, so it can't be redirected.
      views.setPendingIntentTemplate(
        R.id.tick_list,
        PendingIntent.getBroadcast(
          context, 0, self(context, ACTION_TICK),
          PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE
        )
      )
      context.packageManager.getLaunchIntentForPackage(context.packageName)?.let {
        views.setOnClickPendingIntent(
          R.id.tick_header,
          PendingIntent.getActivity(context, 1, it, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        )
      }
      return views
    }

    // Inexact, so it needs no permission. The 30-minute update in tick_widget_info.xml backs it up.
    private fun scheduleNewDay(context: Context) {
      val midnight = Calendar.getInstance().apply {
        add(Calendar.DAY_OF_YEAR, 1)
        set(Calendar.HOUR_OF_DAY, 0)
        set(Calendar.MINUTE, 0)
        set(Calendar.SECOND, 1)
      }
      val intent = PendingIntent.getBroadcast(
        context, 2, self(context, ACTION_NEW_DAY),
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
      context.getSystemService(AlarmManager::class.java)?.set(AlarmManager.RTC, midnight.timeInMillis, intent)
    }

    private fun self(context: Context, action: String): Intent =
      Intent(context, TickWidgetProvider::class.java).setAction(action)
  }
}
