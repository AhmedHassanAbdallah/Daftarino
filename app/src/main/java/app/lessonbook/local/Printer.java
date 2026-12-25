package app.lessonbook.local;

import android.app.*;
import android.bluetooth.*;
import android.graphics.*;
import android.widget.Toast;
import java.io.*;
import java.util.UUID;
import java.util.concurrent.Executor;

final class Printer {
  private final Activity activity;
  private final Executor worker;

  Printer(Activity activity, Executor worker) {
    this.activity = activity;
    this.worker = worker;
  }

  private void message(String arabic, String english) {
    String s = Look.say(activity, arabic, english);
    activity.runOnUiThread(() -> Toast.makeText(activity, s, Toast.LENGTH_LONG).show());
  }

  @android.annotation.SuppressLint("MissingPermission")
  void choose(String image) {
    try {
      BluetoothAdapter adapter = activity.getSystemService(BluetoothManager.class).getAdapter();
      if (adapter == null || !adapter.isEnabled()) {
        message("شغّل البلوتوث أولًا", "Turn on Bluetooth first");
        return;
      }
      BluetoothDevice[] choices = adapter.getBondedDevices().toArray(new BluetoothDevice[0]);
      if (choices.length == 0) {
        message(
            "اربط طابعة ESC/POS من إعدادات الهاتف",
            "Pair an ESC/POS printer in the phone's settings");
        return;
      }
      String[] names = new String[choices.length];
      for (int i = 0; i < names.length; i++) names[i] = choices[i].getName();
      new AlertDialog.Builder(activity)
          .setTitle(Look.say(activity, "اختر الطابعة المقترنة", "Choose the paired printer"))
          .setItems(names, (dialog, i) -> worker.execute(() -> send(choices[i], image)))
          .show();
    } catch (SecurityException e) {
      message(
          "يلزم إذن الأجهزة القريبة للطباعة", "Printing needs the permission for nearby devices");
    }
  }

  @android.annotation.SuppressLint("MissingPermission")
  private void send(BluetoothDevice device, String image) {
    UUID spp = UUID.fromString("00001101-0000-1000-8000-00805f9b34fb");
    try (BluetoothSocket socket = device.createRfcommSocketToServiceRecord(spp)) {
      byte[] png = android.util.Base64.decode(image, android.util.Base64.NO_WRAP);
      Bitmap bmp = BitmapFactory.decodeByteArray(png, 0, png.length);
      int width = bmp.getWidth() / 8, height = bmp.getHeight();
      if ((width != 48 && width != 72) || height > 6000) throw new IOException();
      socket.connect();
      OutputStream out = socket.getOutputStream();
      out.write(new byte[] {27, 64});
      for (int y = 0; y < height; y += 96) {
        int n = Math.min(96, height - y);
        out.write(new byte[] {29, 118, 48, 0, (byte) width, 0, (byte) n, 0});
        byte[] block = new byte[width * n];
        for (int j = 0; j < n; j++)
          for (int x = 0; x < width * 8; x++)
            if (Color.red(bmp.getPixel(x, y + j)) < 140)
              block[j * width + x / 8] |= 1 << (7 - x % 8);
        out.write(block);
        out.flush();
      }
      out.write(new byte[] {10, 10, 10});
      out.flush();
      message("أُرسلت بيانات الطباعة", "Sent to the printer");
    } catch (Exception ex) {
      message("تعذرت الطباعة، استخدم PDF", "Printing failed. Use PDF.");
    }
  }
}
