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
  private final String teacher;
  private final Bitmap logo;
  private PdfDocument pdf;
  private PdfDocument.Page page;
  private int y, number;

  Reports(Context context, JSONObject data) throws JSONException {
    face = Typeface.createFromAsset(context.getAssets(), "Cairo.ttf");
    teacher = data.getString("teacher");
    String image = data.optString("logo", "");
    if (image.startsWith("data:image/")) {
      byte[] bytes = android.util.Base64.decode(image.substring(image.indexOf(',') + 1), 0);
      logo = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
    } else logo = null;
  }

  private void start() {
    if (page != null) pdf.finishPage(page);
    page = pdf.startPage(new PdfDocument.PageInfo.Builder(595, 842, ++number).create());
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setTypeface(face);
    p.setTextSize(19);
    p.setTextAlign(Paint.Align.RIGHT);
    p.setColor(0xff00685c);
    Canvas canvas = page.getCanvas();
    canvas.drawText(teacher, 550, 56, p);
    if (logo != null) canvas.drawBitmap(logo, null, new Rect(45, 25, 85, 65), p);
    canvas.drawRect(45, 75, 550, 78, p);
    p.setTextSize(11);
    canvas.drawText(Integer.toString(number), 300, 810, p);
    y = 105;
  }

  private void text(String line, int size) {
    TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
    p.setTypeface(face);
    p.setColor(0xff142f38);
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
    Paint p = new Paint();
    p.setColor(0xffe4efee);
    page.getCanvas().drawRect(45, y, 550, y + 7, p);
    p.setColor(0xff00685c);
    page.getCanvas().drawRect(550 - 5.05f * percent, y, 550, y + 7, p);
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
