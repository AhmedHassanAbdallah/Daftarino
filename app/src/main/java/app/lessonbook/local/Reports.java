package app.lessonbook.local;

import android.content.Context;
import android.content.res.AssetManager;
import android.graphics.*;
import android.graphics.pdf.PdfDocument;
import android.text.Layout.Alignment;
import android.text.StaticLayout;
import android.text.TextDirectionHeuristics;
import android.text.TextPaint;
import java.io.*;
import java.util.zip.*;
import org.json.*;

/**
 * A PDF for each family, drawn without a page of the screen. It has the parts, the words and the
 * colours of the report that the app prints: reportFiles in print.js prepares what is written here.
 */
final class Reports {
  /** The size of a letter, the height of its line, and the edges of the paper, in points. */
  private static final float EM = 10.5f, LINE = 1.65f, SIDE = 40, WIDE = 515, TOP = 40, FOOT = 790;

  private static final int BLACK = 0xff1b1932, GRAY = 0xff5a5775;
  private static final Alignment START = Alignment.ALIGN_NORMAL, MIDDLE = Alignment.ALIGN_CENTER;
  private final JSONObject data;
  private final boolean arabic;
  private final Typeface plain, strong, bold;
  private final int ink, dark, thin, soft, pale, accent;
  private final Bitmap logo, sign;
  private PdfDocument pdf;
  private PdfDocument.Page page;
  private Canvas canvas;
  private float y;
  private int number;

  Reports(Context context, JSONObject data) throws JSONException {
    this.data = data;
    arabic = "rtl".equals(data.getString("dir"));
    plain = weight(context.getAssets(), 500);
    strong = weight(context.getAssets(), 600);
    bold = weight(context.getAssets(), 700);
    JSONObject tones = data.getJSONObject("tones");
    ink = Color.parseColor(tones.getString("k"));
    dark = Color.parseColor(tones.getString("kd"));
    thin = Color.parseColor(tones.getString("kl"));
    soft = Color.parseColor(tones.getString("ks"));
    pale = Color.parseColor(tones.getString("kp"));
    accent = Color.parseColor(tones.getString("ka"));
    logo = image(data.getString("logo"));
    sign = image(data.getString("sign"));
  }

  private static Typeface weight(AssetManager assets, int weight) {
    return new Typeface.Builder(assets, "Cairo.ttf")
        .setFontVariationSettings("'wght' " + weight)
        .build();
  }

  private static Bitmap image(String text) {
    if (!text.startsWith("data:image/")) return null;
    byte[] bytes = android.util.Base64.decode(text.substring(text.indexOf(',') + 1), 0);
    return BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
  }

  void archive(OutputStream output) throws Exception {
    JSONArray students = data.getJSONArray("students");
    try (ZipOutputStream zip = new ZipOutputStream(new BufferedOutputStream(output))) {
      for (int i = 0; i < students.length(); i++) {
        JSONObject student = students.getJSONObject(i);
        String code = student.getString("code");
        if (!code.matches("[0-9]+")) throw new IOException();
        zip.putNextEntry(new ZipEntry("student-" + code + ".pdf"));
        PdfDocument doc = new PdfDocument();
        try {
          pdf = doc;
          page = null;
          number = 0;
          start();
          title();
          about(student);
          figures(student.getJSONArray("figures"));
          exams(student.getJSONArray("exams"), student.getString("change"));
          lessons(student.getJSONArray("lessons"));
          plan(student.getString("plan"));
          signs();
          doc.finishPage(page);
          doc.writeTo(zip);
        } finally {
          doc.close();
        }
        zip.closeEntry();
      }
    }
  }

  // --- The parts of a report, from the top ---

  /** A sheet under the letterhead: the logo's outline laid flat, with its spine and two rings. */
  private void start() throws JSONException {
    if (page != null) pdf.finishPage(page);
    page = pdf.startPage(new PdfDocument.PageInfo.Builder(595, 842, ++number).create());
    canvas = page.getCanvas();
    float high = 5.1f * EM, side = 3.7f * EM, from = 1.9f * EM, text = from + side + EM;
    fill(box(0, TOP, WIDE, high), 0.4f * EM, high / 2, soft);
    fill(box(0, TOP, 0.8f * EM, high), 0.4f * EM, 0, ink);
    rings(-0.45f * EM, TOP, high, 0.32f, 1.7f * EM, 0.55f * EM);
    RectF mark = box(from, TOP + (high - side) / 2, side, side);
    if (logo == null) symbol(mark);
    else picture(logo, mark, 0.5f * EM, 0.5f * EM, false);
    float room = WIDE - text - high / 2;
    stack(
        text,
        TOP + high / 2,
        one(data.getString("teacher"), bold, 1.3f * EM, dark, room, START),
        one(data.getString("details"), strong, 0.88f * EM, dark, room, START));
    write(one(Integer.toString(number), bold, 9, BLACK, WIDE, MIDDLE), 0, 802);
    y = TOP + high + EM;
  }

  /** The name of the paper between two lines. */
  private void title() throws JSONException {
    StaticLayout name = one(data.getString("title"), bold, 1.15f * EM, dark, WIDE, MIDDLE);
    float side = (WIDE - name.getLineWidth(0)) / 2 - EM, high = high(name);
    write(name, 0, y);
    fill(box(0, y + high / 2, side, 1.3f), 0.6f, 0.6f, thin);
    fill(box(WIDE - side, y + high / 2, side, 1.3f), 0.6f, 0.6f, thin);
    y += high + 1.2f * EM;
  }

  /** The student beside a photo, or the first letter of the name when there is no photo. */
  private void about(JSONObject student) throws JSONException {
    float side = 5.2f * EM, from = 0.5f * EM, text = from + side + 1.1f * EM, room = WIDE - text;
    RectF face = box(from, y, side, side);
    fill(face, 0.4f * EM, side / 2, soft);
    String name = student.getString("name");
    Bitmap photo = image(student.getString("photo"));
    if (photo != null) picture(photo, face, 0.4f * EM, side / 2, true);
    else
      write(
          one(name.substring(0, name.offsetByCodePoints(0, 1)), bold, 2 * EM, ink, side, MIDDLE),
          from,
          y + side / 2 - LINE * EM);
    rings(from - 0.4f * EM, y, side, 0.27f, 0.92f * EM, 0.35f * EM);
    stack(
        text,
        y + side / 2,
        one(name, bold, 1.43f * EM, dark, room, START),
        one(student.getString("group"), plain, EM, BLACK, room, START),
        one(student.getString("spell"), strong, EM, BLACK, room, START));
    y += side + 1.2f * EM;
  }

  /** The numbers of the period side by side: a name, a value, a bar and a remark. */
  private void figures(JSONArray list) throws JSONException {
    int n = list.length();
    float gap = 0.7f * EM, wide = (WIDE - gap * (n - 1)) / n, high = 6.6f * EM, pad = 0.9f * EM;
    for (int i = 0; i < n; i++) {
      JSONArray x = list.getJSONArray(i);
      float from = i * (wide + gap), room = wide - 2 * pad;
      fill(box(from, y, wide, high), 0.8f * EM, 0.8f * EM, soft);
      fill(box(from + 0.6f, y + 0.6f, wide - 1.2f, high - 1.2f), 0.75f * EM, 0.75f * EM, pale);
      write(one(x.getString(0), strong, 0.8f * EM, GRAY, room, START), from + pad, y + 0.5f * EM);
      write(one(x.getString(1), bold, 1.35f * EM, ink, room, START), from + pad, y + 1.7f * EM);
      if (!x.isNull(3)) bar(from + pad, y + 4 * EM, room, x.getInt(3));
      write(one(x.getString(2), strong, 0.8f * EM, GRAY, room, START), from + pad, y + 4.8f * EM);
    }
    y += high;
  }

  private void exams(JSONArray rows, String change) throws JSONException {
    float mark = 6 * EM, chart = 13 * EM, when = 6 * EM, gap = 0.9f * EM;
    float room = WIDE - mark - chart - when - 3 * gap;
    for (int i = 0; i < rows.length(); i++) {
      JSONArray x = rows.getJSONArray(i);
      StaticLayout name = words(x.getString(0), bold, EM, BLACK, room, START);
      float high = high(name) + 0.7f * EM;
      if (i == 0) heading("exams", high);
      else room(high);
      float line = y + (high - LINE * EM) / 2;
      write(name, 0, y + 0.35f * EM);
      write(one(x.getString(1), strong, 0.86f * EM, GRAY, when, START), room + gap, line + 1);
      if (!x.isNull(3)) bar(room + when + 2 * gap, y + high / 2 - 0.25f * EM, chart, x.getInt(3));
      write(one(x.getString(2), bold, EM, ink, mark, Alignment.ALIGN_OPPOSITE), WIDE - mark, line);
      y += high;
      fill(box(0, y - 0.8f, WIDE, 0.8f), 0, 0, soft);
    }
    if (rows.length() == 0 || change.isEmpty()) return;
    StaticLayout note = one(change, strong, 0.86f * EM, GRAY, WIDE, START);
    room(high(note) + 0.4f * EM);
    write(note, 0, y + 0.4f * EM);
    y += high(note) + 0.4f * EM;
  }

  /** The table of the lessons. Its heading stands again on each new sheet. */
  private void lessons(JSONArray rows) throws JSONException {
    if (rows.length() == 0) return;
    StaticLayout[] head = cells(data.getJSONArray("columns"), bold, Color.WHITE);
    for (int i = 0; i < rows.length(); i++) {
      StaticLayout[] row = cells(rows.getJSONArray(i), plain, BLACK);
      boolean fresh = i == 0;
      if (fresh) heading("lessons", tall(head) + tall(row));
      else if (y + tall(row) > FOOT) {
        start();
        fresh = true;
      }
      if (fresh) row(head, ink, 0.5f * EM);
      row(row, i % 2 == 0 ? Color.WHITE : pale, 0);
      fill(box(0, y - 0.8f, WIDE, 0.8f), 0, 0, soft);
    }
  }

  private StaticLayout[] cells(JSONArray texts, Typeface face, int color) throws JSONException {
    StaticLayout[] row = new StaticLayout[texts.length()];
    for (int i = 0; i < row.length; i++)
      row[i] = words(texts.getString(i), face, EM, color, column(row.length, i) - EM, START);
    return row;
  }

  /** The first column holds a name, so it is wider than the others. */
  private static float column(int count, int i) {
    return i == 0 ? WIDE * 0.4f : WIDE * 0.6f / (count - 1);
  }

  private static float tall(StaticLayout[] row) {
    float high = 0;
    for (StaticLayout cell : row) high = Math.max(high, high(cell));
    return high + 0.7f * EM;
  }

  private void row(StaticLayout[] row, int color, float corner) {
    float from = 0, high = tall(row);
    fill(box(0, y, WIDE, high), corner, corner, color);
    for (int i = 0; i < row.length; i++) {
      write(row[i], from + EM / 2, y + 0.35f * EM);
      from += column(row.length, i);
    }
    y += high;
  }

  /** What to do next, on a plate of its own. A long one goes on over the next sheet. */
  private void plan(String text) throws JSONException {
    float pad = 0.8f * EM, from = 1.4f * EM, room = WIDE - 2 * from;
    StaticLayout name = one(data.getString("plan"), bold, 1.21f * EM, dark, room, START);
    StaticLayout body = words(text, plain, EM, BLACK, room, START);
    float line = high(body) / body.getLineCount(), lead = high(name) + 0.2f * EM;
    y += 0.9f * EM;
    room(2 * pad + lead + line);
    for (int first = 0; first < body.getLineCount(); lead = 0) {
      int last = first + (int) ((FOOT - y - 2 * pad - lead) / line);
      last = Math.max(first + 1, Math.min(last, body.getLineCount()));
      float high = 2 * pad + lead + (last - first) * line;
      fill(box(0, y, WIDE, high), 0.4f * EM, 0.4f * EM, pale);
      fill(box(0, y, 0.3f * EM, high), 0.15f * EM, 0, accent);
      if (first == 0) write(name, from, y + pad);
      canvas.save();
      canvas.clipRect(box(0, y + pad + lead, WIDE, (last - first) * line));
      write(body, from, y + pad + lead - first * line);
      canvas.restore();
      y += high;
      first = last;
      if (first < body.getLineCount()) start();
    }
  }

  private void signs() throws JSONException {
    JSONArray names = data.getJSONArray("signs");
    float wide = WIDE / 3, name = LINE * EM, high = name + 3.6f * EM;
    y += 1.2f * EM;
    room(high);
    Paint dots = new Paint(Paint.ANTI_ALIAS_FLAG);
    dots.setColor(GRAY);
    for (int i = 0; i < 2; i++) {
      float from = i * 2 * wide;
      write(one(names.getString(i), strong, EM, GRAY, wide, MIDDLE), from, y);
      if (i == 1 && sign != null)
        picture(sign, box(from + EM, y + name, wide - 2 * EM, 3.4f * EM), 0, 0, false);
      RectF line = box(from, y + high, wide, 0);
      for (float x = line.left; x < line.right; x += 2.6f)
        canvas.drawCircle(x, line.top, 0.55f, dots);
    }
    y += high;
  }

  // --- Drawing ---

  /** A heading stays with the first line under it. */
  private void heading(String name, float next) throws JSONException {
    StaticLayout text = one(data.getString(name), bold, 1.21f * EM, dark, WIDE, START);
    y += 0.9f * EM;
    room(high(text) + 0.2f * EM + next);
    write(text, 0, y);
    y += high(text) + 0.2f * EM;
  }

  private void room(float high) throws JSONException {
    if (y + high > FOOT) start();
  }

  /** A place measured from the side where the lines start: the right in Arabic. */
  private RectF box(float from, float top, float wide, float high) {
    float left = SIDE + (arabic ? WIDE - from - wide : from);
    return new RectF(left, top, left + wide, top + high);
  }

  /** The outline of the logo: one corner where the lines start, and another on the far side. */
  private Path shape(RectF box, float near, float far) {
    float left = arabic ? far : near, right = arabic ? near : far;
    float[] corners = {left, left, right, right, right, right, left, left};
    Path path = new Path();
    path.addRoundRect(box, corners, Path.Direction.CW);
    return path;
  }

  private void fill(RectF box, float near, float far, int color) {
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setColor(color);
    canvas.drawPath(shape(box, near, far), p);
  }

  private void rings(float from, float top, float high, float at, float wide, float thick) {
    fill(box(from, top + at * high - thick / 2, wide, thick), thick / 2, thick / 2, accent);
    fill(box(from, top + (1 - at) * high - thick / 2, wide, thick), thick / 2, thick / 2, accent);
  }

  private void bar(float from, float top, float wide, int percent) {
    float high = 0.5f * EM, full = wide * Math.min(100, percent) / 100;
    fill(box(from, top, wide, high), high / 2, high / 2, soft);
    if (percent > 0) fill(box(from, top, Math.max(high, full), high), high / 2, high / 2, ink);
  }

  /** The app's own symbol, for a teacher without a logo. The numbers come from brand.js. */
  private void symbol(RectF box) {
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    canvas.save();
    canvas.translate(box.left, box.top);
    canvas.scale(box.width() / 1024, box.height() / 1024);
    float[] corners = {67, 67, 512, 512, 512, 512, 67, 67};
    Path body = new Path();
    body.addRoundRect(new RectF(102, 0, 1014, 1024), corners, Path.Direction.CW);
    p.setColor(ink);
    canvas.drawPath(body, p);
    p.setColor(accent);
    canvas.drawRoundRect(new RectF(0, 266.3f, 215, 368.7f), 51.2f, 51.2f, p);
    canvas.drawRoundRect(new RectF(0, 655.3f, 215, 757.7f), 51.2f, 51.2f, p);
    Path tick = new Path();
    tick.moveTo(337.92f, 522.24f);
    tick.lineTo(491.52f, 675.84f);
    tick.lineTo(798.72f, 348.16f);
    p.setColor(Color.WHITE);
    p.setStyle(Paint.Style.STROKE);
    p.setStrokeWidth(122.88f);
    p.setStrokeCap(Paint.Cap.ROUND);
    p.setStrokeJoin(Paint.Join.ROUND);
    canvas.drawPath(tick, p);
    canvas.restore();
  }

  /** A picture in the middle of its place: all of it, or as much as covers the place. */
  private void picture(Bitmap image, RectF box, float near, float far, boolean cover) {
    float x = box.width() / image.getWidth(), y = box.height() / image.getHeight();
    float scale = (cover ? Math.max(x, y) : Math.min(x, y)) / 2;
    float wide = image.getWidth() * scale, high = image.getHeight() * scale;
    RectF whole =
        new RectF(
            box.centerX() - wide, box.centerY() - high, box.centerX() + wide, box.centerY() + high);
    canvas.save();
    canvas.clipPath(shape(box, near, far));
    canvas.drawBitmap(image, null, whole, new Paint(Paint.FILTER_BITMAP_FLAG));
    canvas.restore();
  }

  // --- Letters ---

  /** A text in lines of a given width. */
  private StaticLayout words(
      String text, Typeface face, float size, int color, float wide, Alignment side) {
    TextPaint p =
        new TextPaint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG | Paint.LINEAR_TEXT_FLAG);
    p.setTypeface(face);
    p.setColor(color);
    p.setTextSize(size);
    Paint.FontMetricsInt font = p.getFontMetricsInt();
    return StaticLayout.Builder.obtain(text, 0, text.length(), p, (int) wide)
        .setTextDirection(arabic ? TextDirectionHeuristics.RTL : TextDirectionHeuristics.LTR)
        .setAlignment(side)
        .setIncludePad(false)
        .setLineSpacing(0, LINE * size / (font.descent - font.ascent))
        .build();
  }

  /** One line, in smaller letters when it is too long for its place. */
  private StaticLayout one(
      String text, Typeface face, float size, int color, float wide, Alignment side) {
    StaticLayout line = words(text, face, size, color, wide, side);
    for (int i = 0; i < 40 && line.getLineCount() > 1; i++)
      line = words(text, face, size *= 0.96f, color, wide, side);
    return line;
  }

  private static float high(StaticLayout text) {
    int last = text.getLineCount() - 1;
    return text.getLineBaseline(last)
        - text.getLineBaseline(0)
        + LINE * text.getPaint().getTextSize();
  }

  /** The font leaves more room above its letters than below, so the first line is placed here. */
  private void write(StaticLayout text, float from, float top) {
    Paint.FontMetrics font = text.getPaint().getFontMetrics();
    float line = LINE * text.getPaint().getTextSize();
    float base = top + (line - font.ascent - font.descent) / 2;
    canvas.save();
    canvas.translate(box(from, 0, text.getWidth(), 0).left, base - text.getLineBaseline(0));
    text.draw(canvas);
    canvas.restore();
  }

  /** Lines under each other around the middle of a place. An empty one takes no room. */
  private void stack(float from, float middle, StaticLayout... lines) {
    float top = middle;
    for (StaticLayout line : lines) if (line.getLineWidth(0) > 0) top -= high(line) / 2;
    for (StaticLayout line : lines) {
      if (line.getLineWidth(0) == 0) continue;
      write(line, from, top);
      top += high(line);
    }
  }
}
