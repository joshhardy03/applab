package uk.tradebot.tickwidget

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import org.json.JSONArray
import java.lang.ref.WeakReference

class TickWidgetModule : Module() {
  private val context: Context
    get() = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("TickWidget")

    Events("onChange")

    OnCreate { current = WeakReference(this@TickWidgetModule) }

    Function("getState") { TickStore.read(context).toString() }

    Function("setHabits") { json: String ->
      TickStore.setHabits(context, JSONArray(json))
      TickWidgetProvider.refresh(context)
    }

    Function("setDone") { day: String, id: String, done: Boolean ->
      TickStore.setDone(context, day, id, done)
      TickWidgetProvider.refresh(context)
    }

    Function("buzz") { allDone: Boolean -> Buzz.play(context, allDone) }

    Function("addWidget") {
      val manager = AppWidgetManager.getInstance(context)
      manager.isRequestPinAppWidgetSupported &&
        manager.requestPinAppWidget(ComponentName(context, TickWidgetProvider::class.java), null, null)
    }
  }

  companion object {
    private var current: WeakReference<TickWidgetModule>? = null

    /** Tells the app, if it is running, that the widget changed something. */
    fun notifyChanged() {
      // Fails only if the app's JavaScript has shut down; it reloads when next opened.
      runCatching { current?.get()?.sendEvent("onChange") }
    }
  }
}
