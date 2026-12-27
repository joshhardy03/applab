package uk.tradebot.tickwidget

import android.content.Context
import android.os.Build
import android.os.VibrationAttributes
import android.os.VibrationEffect
import android.os.VibratorManager

/** Vibration for a tick: a light click, or a rising triple buzz when the whole day is done. */
object Buzz {
  fun play(context: Context, allDone: Boolean) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
    val vibrator = context.getSystemService(VibratorManager::class.java)?.defaultVibrator ?: return
    val effect =
      if (allDone) VibrationEffect.createWaveform(longArrayOf(0, 40, 70, 50, 70, 140), intArrayOf(0, 120, 0, 180, 0, 255), -1)
      else VibrationEffect.createPredefined(VibrationEffect.EFFECT_CLICK)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
      // Android drops ordinary touch vibrations from apps that aren't on screen, which is the
      // case for a widget tap. Hardware feedback is allowed, and still follows the user's settings.
      vibrator.vibrate(effect, VibrationAttributes.createForUsage(VibrationAttributes.USAGE_HARDWARE_FEEDBACK))
    } else {
      vibrator.vibrate(effect)
    }
  }
}
