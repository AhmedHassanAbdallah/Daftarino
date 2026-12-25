package app.lessonbook.local;

import android.app.*;
import android.content.*;
import java.time.*;
import java.util.TreeSet;
import org.json.*;

public final class VisitReminder extends BroadcastReceiver {
  private static final String CHANNEL = "departure";
  private static final int MAX = 120;
  private static final int IMMUTABLE =
      PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT;

  static long departure(String day, String time, String tz, int travel) {
    return LocalDateTime.parse(day + "T" + time)
        .atZone(ZoneId.of(tz))
        .minusMinutes(travel)
        .toInstant()
        .toEpochMilli();
  }

  static void schedule(Context ctx, String json) throws Exception {
    AlarmManager manager = ctx.getSystemService(AlarmManager.class);
    JSONArray visits = new JSONArray(json);
    TreeSet<Long> times = new TreeSet<>();
    for (int i = 0; i < visits.length(); i++) {
      JSONObject v = visits.getJSONObject(i);
      long at =
          departure(
              v.getString("date"), v.getString("time"), v.getString("tz"), v.getInt("travel"));
      if (at > System.currentTimeMillis()) times.add(at);
    }
    SharedPreferences prefs = ctx.getSharedPreferences(CHANNEL, Context.MODE_PRIVATE);
    int old = prefs.getInt("count", 0);
    int count = Math.min(times.size(), MAX);
    prefs.edit().putInt("count", Math.max(old, count)).apply();
    for (int i = 0; i < Math.max(old, count); i++) {
      Intent intent = new Intent(ctx, VisitReminder.class);
      Long at = times.pollFirst();
      if (at != null) intent.putExtra("depart", at);
      PendingIntent alarm = PendingIntent.getBroadcast(ctx, i, intent, IMMUTABLE);
      if (at == null) {
        manager.cancel(alarm);
        alarm.cancel();
      } else manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarm);
    }
    prefs.edit().putInt("count", count).apply();
  }

  @Override
  public void onReceive(Context ctx, Intent intent) {
    long due = intent.getLongExtra("depart", 0);
    if (Math.abs(System.currentTimeMillis() - due) > 3600000) return;
    if (android.os.Build.VERSION.SDK_INT >= 33
        && ctx.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)
            != android.content.pm.PackageManager.PERMISSION_GRANTED) return;
    NotificationManager manager = ctx.getSystemService(NotificationManager.class);
    if (!manager.areNotificationsEnabled()) return;
    manager.createNotificationChannel(
        new NotificationChannel(
            CHANNEL,
            Look.say(ctx, "مواعيد المدرّس", "Appointments"),
            NotificationManager.IMPORTANCE_DEFAULT));
    PendingIntent open =
        PendingIntent.getActivity(
            ctx,
            101,
            new Intent(ctx, MainActivity.class)
                .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP),
            IMMUTABLE);
    manager.notify(
        101,
        new Notification.Builder(ctx, CHANNEL)
            .setContentTitle(Look.say(ctx, "اقترب موعدك", "Your appointment is near"))
            .setContentText(
                Look.say(
                    ctx,
                    "راجع جدول اليوم للحصص والامتحانات والزيارات.",
                    "Check today's lessons, exams and visits."))
            .setSmallIcon(android.R.drawable.ic_menu_recent_history)
            .setAutoCancel(true)
            .setVisibility(Notification.VISIBILITY_PRIVATE)
            .setContentIntent(open)
            .build());
  }
}
