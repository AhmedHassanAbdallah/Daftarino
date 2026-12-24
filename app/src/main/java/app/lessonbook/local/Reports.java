package app.lessonbook.local;

import android.content.Context;
import android.graphics.*;
import android.graphics.pdf.PdfDocument;
import android.text.Layout;
import android.text.StaticLayout;
import android.text.TextDirectionHeuristics;
import android.text.TextPaint;
import java.io.*;
import java.util.zip.*;
import org.json.*;

final class Reports {
  private final Typeface face;
  private final String teacher, details;
  private final Bitmap logo;
  private final int ink, accent, soft;
  private PdfDocument pdf;
  private PdfDocument.Page page;
  private int y, number;

  Reports(Context context, JSONObject data) throws JSONException {
    face = Typeface.createFromAsset(context.getAssets(), "Cairo.ttf");
    teacher = data.getString("teacher");
    details = data.optString("details", "");
    ink = Color.parseColor(data.optString("color", "#503CE4"));
    accent = Color.parseColor(data.optString("accent", "#45E6BC"));
    soft = blend(ink, 0.89f);
    String image = data.optString("logo", "");
    if (image.startsWith("data:image/")) {
      byte[] bytes = android.util.Base64.decode(image.substring(image.indexOf(',') + 1), 0);
      logo = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
    } else logo = null;
  }

  private static int blend(int color, float white) {
    return Color.rgb(
        Math.round(Color.red(color) * (1 - white) + 255 * white),
        Math.round(Color.green(color) * (1 - white) + 255 * white),
        Math.round(Color.blue(color) * (1 - white) + 255 * white));
  }

  /** The letterhead of the app: a spine with two rings and a round far side. */
  private void start() {
    if (page != null) pdf.finishPage(page);
    page = pdf.startPage(new PdfDocument.PageInfo.Builder(595, 842, ++number).create());
    Canvas canvas = page.getCanvas();
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setTypeface(face);
    p.setColor(soft);
    Path plate = new Path();
    plate.addRoundRect(
        new RectF(45, 28, 550, 84),
        new float[] {28, 28, 4, 4, 4, 4, 28, 28},
        Path.Direction.CW);
    canvas.drawPath(plate, p);
    p.setColor(ink);
    canvas.drawRoundRect(new RectF(541, 28, 550, 84), 4, 4, p);
    p.setColor(accent);
    canvas.drawRoundRect(new RectF(536, 42, 555, 48), 3, 3, p);
    canvas.drawRoundRect(new RectF(536, 64, 555, 70), 3, 3, p);
    int right = 526;
    if (logo != null) {
      float scale = Math.min(42f / logo.getWidth(), 42f / logo.getHeight());
      float w = logo.getWidth() * scale, h = logo.getHeight() * scale;
      p.setFilterBitmap(true);
      canvas.drawBitmap(logo, null, new RectF(right - w, 56 - h / 2, right, 56 + h / 2), p);
      right -= w + 12;
    }
    line(canvas, teacher, right, details.isEmpty() ? 62 : 52, 17, ink);
    if (!details.isEmpty()) line(canvas, details, right, 71, 10, 0xff4a4766);
    p.setTextAlign(Paint.Align.CENTER);
    p.setTextSize(11);
    p.setColor(ink);
    canvas.drawText(Integer.toString(number), 297, 812, p);
    y = 104;
  }

  /** One line that ends at the right edge, made smaller when it is too long. */
  private void line(Canvas canvas, String text, int right, int base, int size, int color) {
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setTypeface(face);
    p.setColor(color);
    p.setTextAlign(Paint.Align.RIGHT);
    p.setTextSize(size);
    float width = p.measureText(text), room = right - 80;
    if (width > room) p.setTextSize(size * room / width);
    canvas.drawText(text, right, base, p);
  }

  private void text(String line, int size) {
    TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
    p.setTypeface(face);
    p.setColor(size > 18 ? ink : 0xff1b1932);
    p.setTextSize(size);
    StaticLayout layout =
        StaticLayout.Builder.obtain(line, 0, line.length(), p, 505)
            .setTextDirection(TextDirectionHeuristics.RTL)
            .setAlignment(Layout.Alignment.ALIGN_NORMAL)
            .build();
    if (y + layout.getHeight() > 785) start();
    Canvas canvas = page.getCanvas();
    canvas.save();
    canvas.translate(45, y);
    layout.draw(canvas);
    canvas.restore();
    y += layout.getHeight() + 8;
  }

  private void chart(int percent) {
    if (y + 18 > 785) start();
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setColor(soft);
    page.getCanvas().drawRoundRect(new RectF(45, y, 550, y + 7), 4, 4, p);
    p.setColor(ink);
    if (percent > 0)
      page.getCanvas().drawRoundRect(new RectF(550 - 5.05f * percent, y, 550, y + 7), 4, 4, p);
    y += 18;
  }

  void archive(JSONArray students, OutputStream output) throws Exception {
    try (ZipOutputStream zip = new ZipOutputStream(new BufferedOutputStream(output))) {
      for (int i = 0; i < students.length(); i++) {
        JSONObject student = students.getJSONObject(i);
        String code = student.getString("code");
        if (!code.matches("[0-9]+")) throw new IOException();
        zip.putNextEntry(new ZipEntry("student-" + code + ".pdf"));
        {
          PdfDocument doc = new PdfDocument();
          pdf = doc;
          number = 0;
          page = null;
          start();
          text(student.getString("title"), 21);
          JSONArray lines = student.getJSONArray("lines");
          for (int k = 0; k < lines.length(); k++) {
            JSONObject data = lines.getJSONObject(k);
            text(data.getString("text"), 14);
            if (data.has("percent")) chart(data.getInt("percent"));
          }
          doc.finishPage(page);
          try {
            doc.writeTo(zip);
          } finally {
            doc.close();
          }
        }
        zip.closeEntry();
      }
    }
  }
}
