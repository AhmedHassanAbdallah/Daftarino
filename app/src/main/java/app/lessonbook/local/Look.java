package app.lessonbook.local;

import android.content.Context;
import android.content.SharedPreferences;

/** What Android has to know of the page: its colours, and the language chosen in the settings. */
final class Look {
  private static SharedPreferences kept(Context ctx) {
    return ctx.getSharedPreferences("look", Context.MODE_PRIVATE);
  }

  static void keep(Context ctx, boolean dark, boolean english) {
    kept(ctx).edit().putBoolean("dark", dark).putBoolean("english", english).apply();
  }

  static boolean dark(Context ctx) {
    return kept(ctx).getBoolean("dark", false);
  }

  static String say(Context ctx, String arabic, String english) {
    return kept(ctx).getBoolean("english", false) ? english : arabic;
  }
}
