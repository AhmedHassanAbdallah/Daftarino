package app.lessonbook.local;

import android.app.*;
import android.content.Intent;
import android.os.Bundle;
import android.view.*;
import android.webkit.WebView;
import java.util.concurrent.*;

public final class Smoke extends Instrumentation {
  /**
   * Draws the file of each family from the data that the app sends: tests/press.test.js keeps it
   * true. Each family has one file with the right number of sheets. They are kept for a person to
   * look at.
   */
  private void reports() throws Exception {
    java.nio.charset.Charset utf8 = java.nio.charset.StandardCharsets.UTF_8;
    java.io.ByteArrayOutputStream text = new java.io.ByteArrayOutputStream();
    try (java.io.InputStream input = getContext().getAssets().open("reports.json")) {
      copy(input, text);
    }
    org.json.JSONObject all = new org.json.JSONObject(new String(text.toByteArray(), utf8));
    for (String language : new String[] {"ar", "en"}) {
      String name = "reports-" + language + ".zip";
      java.io.File zip = new java.io.File(getTargetContext().getFilesDir(), name);
      new Reports(getTargetContext(), all.getJSONObject(language))
          .archive(new java.io.FileOutputStream(zip));
      org.json.JSONArray students = all.getJSONObject(language).getJSONArray("students");
      java.util.Map<String, Integer> hope = new java.util.TreeMap<>();
      for (int i = 0; i < students.length(); i++) {
        String code = students.getJSONObject(i).getString("code");
        hope.put("student-" + code + ".pdf", code.equals("1002") ? 3 : 1);
      }
      if (!families(zip).equals(hope)) throw new AssertionError(families(zip) + ", not " + hope);
    }
  }

  /** The files in an archive of reports and the number of sheets in each. None is without words. */
  private java.util.Map<String, Integer> families(java.io.File zip) throws Exception {
    java.util.Map<String, Integer> found = new java.util.TreeMap<>();
    java.io.File one = new java.io.File(getTargetContext().getCacheDir(), "one.pdf");
    try (java.util.zip.ZipInputStream input =
        new java.util.zip.ZipInputStream(new java.io.FileInputStream(zip))) {
      for (java.util.zip.ZipEntry entry; (entry = input.getNextEntry()) != null; ) {
        try (java.io.OutputStream output = new java.io.FileOutputStream(one)) {
          copy(input, output);
        }
        try (android.os.ParcelFileDescriptor open =
                android.os.ParcelFileDescriptor.open(
                    one, android.os.ParcelFileDescriptor.MODE_READ_ONLY);
            android.graphics.pdf.PdfRenderer sheets = new android.graphics.pdf.PdfRenderer(open)) {
          if (!words(sheet(sheets, 0, 3))) throw new AssertionError(entry + " has no words");
          found.put(entry.getName(), sheets.getPageCount());
        }
      }
    }
    return found;
  }

  /**
   * The button for these files, from the first press to the file on the phone: Android asks where
   * to keep it, and every student of the group has a file in it.
   */
  private void saved() throws Exception {
    java.util.Set<String> hope = new java.util.TreeSet<>(), found = new java.util.TreeSet<>();
    String codes =
        js("[...document.querySelectorAll('main .tile')].map(n=>n.innerText.match(/\\d+/)).join()");
    for (String code : codes.replace("\"", "").split(",")) hope.add("student-" + code + ".pdf");
    js("tap('تقارير PDF منفصلة')");
    js("document.querySelector('dialog[open] form button.primary').click()");
    for (int i = 0; !press("documentsui", "Save"); i++) {
      if (i == 120) throw new AssertionError("no window to keep the reports: " + front(""));
      Thread.sleep(500);
    }
    java.io.File zip = new java.io.File(getTargetContext().getFilesDir(), "reports-app.zip");
    for (int i = 0; !found.equals(hope); i++) {
      if (i == 60) throw new AssertionError("reports of " + found + ", not " + hope);
      Thread.sleep(1000);
      try (java.io.OutputStream output = new java.io.FileOutputStream(zip)) {
        String place = new String(shell("find /sdcard/ -name reports.zip")).trim();
        if (!place.isEmpty()) output.write(shell("cat " + place));
      }
      try {
        found = families(zip).keySet();
      } catch (java.io.IOException unfinished) {
        // The app is still writing.
      }
    }
    for (int i = 0; front("app.lessonbook.tutor").isEmpty(); i++) {
      if (i == 60) throw new AssertionError("the app does not come back");
      Thread.sleep(500);
    }
  }

  /** Presses a button of the window in front, if it belongs to the app that is meant. */
  private boolean press(String app, String text) {
    android.view.accessibility.AccessibilityNodeInfo root =
        getUiAutomation().getRootInActiveWindow();
    if (root == null || !String.valueOf(root.getPackageName()).endsWith(app)) return false;
    for (android.view.accessibility.AccessibilityNodeInfo node :
        root.findAccessibilityNodeInfosByText(text))
      if (node.isClickable() && node.isEnabled())
        return node.performAction(android.view.accessibility.AccessibilityNodeInfo.ACTION_CLICK);
    return false;
  }

  private byte[] shell(String command) throws java.io.IOException {
    java.io.ByteArrayOutputStream answer = new java.io.ByteArrayOutputStream();
    try (java.io.InputStream input =
        new android.os.ParcelFileDescriptor.AutoCloseInputStream(
            getUiAutomation().executeShellCommand(command))) {
      copy(input, answer);
    }
    return answer.toByteArray();
  }

  /** One sheet of a printed file as a picture, so many halves of a dot for each point. */
  private static android.graphics.Bitmap sheet(
      android.graphics.pdf.PdfRenderer sheets, int number, int size) {
    try (android.graphics.pdf.PdfRenderer.Page sheet = sheets.openPage(number)) {
      android.graphics.Bitmap picture =
          android.graphics.Bitmap.createBitmap(
              sheet.getWidth() * size / 2,
              sheet.getHeight() * size / 2,
              android.graphics.Bitmap.Config.ARGB_8888);
      picture.eraseColor(android.graphics.Color.WHITE);
      sheet.render(
          picture, null, null, android.graphics.pdf.PdfRenderer.Page.RENDER_MODE_FOR_PRINT);
      return picture;
    }
  }

  private static void copy(java.io.InputStream input, java.io.OutputStream output)
      throws java.io.IOException {
    byte[] part = new byte[8192];
    for (int n; (n = input.read(part)) > 0; ) output.write(part, 0, n);
  }

  private void storage() throws Exception {
    android.content.Context ctx =
        new android.content.ContextWrapper(getTargetContext()) {
          @Override
          public java.io.File getDatabasePath(String name) {
            return super.getDatabasePath("test-only-" + name);
          }
        };
    if (VisitReminder.departure("2026-01-01", "00:05", "Africa/Cairo", 15)
        != java.time.Instant.parse("2025-12-31T21:50:00Z").toEpochMilli())
      throw new AssertionError("departure date");
    android.database.sqlite.SQLiteDatabase.deleteDatabase(ctx.getDatabasePath("book.db"));
    android.database.sqlite.SQLiteDatabase legacy =
        android.database.sqlite.SQLiteDatabase.openOrCreateDatabase(
            ctx.getDatabasePath("book.db"), null);
    legacy.execSQL(
        "CREATE TABLE records(space TEXT,kind TEXT,rid TEXT,iv BLOB NOT NULL,body BLOB NOT"
            + " NULL,PRIMARY KEY(space,kind,rid))");
    // Build one actual v1 AES-GCM record with a non-exportable master key.
    try (Vault first = new Vault(ctx)) {
      java.security.KeyStore ks = java.security.KeyStore.getInstance("AndroidKeyStore");
      ks.load(null);
      javax.crypto.Cipher enc = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
      enc.init(javax.crypto.Cipher.ENCRYPT_MODE, ks.getKey("lessonbook.local.1", null));
      enc.updateAAD("student/old".getBytes(java.nio.charset.StandardCharsets.UTF_8));
      byte[] encrypted =
          enc.doFinal(
              "{\"t\":\"student\",\"id\":\"old\"}"
                  .getBytes(java.nio.charset.StandardCharsets.UTF_8));
      legacy.execSQL(
          "INSERT INTO records VALUES('demo','student','old',?,?)",
          new Object[] {enc.getIV(), encrypted});
    }
    legacy.setVersion(1);
    legacy.close();
    try (Vault vault = new Vault(ctx)) {
      if (!vault.read("demo").contains("old")) throw new AssertionError("migration");
      vault.store("demo", "[]", true);
      String rows = "[{\"t\":\"student\",\"id\":\"1\",\"name\":\"نور\"}]";
      vault.store("main", rows, false);
      if (!rows.equals(vault.read("main"))) throw new AssertionError("read");
      int payload = Runtime.getRuntime().maxMemory() < 48L * 1024 * 1024 ? 300000 : 2200000;
      char[] chars = new char[payload];
      java.util.Arrays.fill(chars, 'Z');
      String file = "[{\"t\":\"note\",\"id\":\"3\",\"data\":\"" + new String(chars) + "\"}]";
      vault.store("demo", file, false);
      if (!file.equals(vault.read("demo"))) throw new AssertionError("large attachment");
      try {
        vault.store("main", "[{},{}]", true);
        throw new AssertionError("expected transaction failure");
      } catch (org.json.JSONException expected) {
      }
      if (!rows.equals(vault.read("main"))) throw new AssertionError("rollback");
      vault.store("main", "[{\"t\":\"student\",\"id\":\"2\"}]", true);
      if (!rows.equals(vault.read("safety"))) throw new AssertionError("safety copy");
    }
    try (Vault vault = new Vault(ctx)) {
      if (!vault.read("main").contains("\"2\"")) throw new AssertionError("reopen");
    }
    android.util.Log.i(
        "LessonTest",
        "PASS Android populated migration, Keystore, encrypted SQLite rollback, restore and"
            + " reopen");
  }

  /** What the window in front says, one text on each line. Empty while another app is in front. */
  private String front(String app) {
    android.view.accessibility.AccessibilityNodeInfo root =
        getUiAutomation().getRootInActiveWindow();
    StringBuilder text = new StringBuilder();
    if (root != null && String.valueOf(root.getPackageName()).endsWith(app)) collect(root, text);
    return text.toString();
  }

  private void collect(android.view.accessibility.AccessibilityNodeInfo node, StringBuilder text) {
    if (node == null) return;
    text.append(node.getText()).append('\n').append(node.getContentDescription()).append('\n');
    for (int i = 0; i < node.getChildCount(); i++) collect(node.getChild(i), text);
  }

  private void keep(android.graphics.Bitmap picture, String file) throws Exception {
    try (java.io.OutputStream out =
        getTargetContext().openFileOutput(file, android.content.Context.MODE_PRIVATE)) {
      picture.compress(
          file.endsWith("png")
              ? android.graphics.Bitmap.CompressFormat.PNG
              : android.graphics.Bitmap.CompressFormat.JPEG,
          60,
          out);
    }
  }

  /** The whole screen as a file, and a small copy of it for the log. */
  private void picture(String name) throws Exception {
    android.graphics.Bitmap all = null;
    // Asked again for ten seconds, because the window may still be changing.
    for (int i = 0; i < 20 && (all = getUiAutomation().takeScreenshot()) == null; i++)
      Thread.sleep(500);
    if (all == null) throw new AssertionError("Android gives no picture of " + name);
    keep(all, "print-" + name + ".png");
    keep(
        android.graphics.Bitmap.createScaledBitmap(
            all, all.getWidth() * 2 / 3, all.getHeight() * 2 / 3, true),
        "print-" + name + ".jpg");
  }

  // Some pages ask for a group first.
  private static final String GROUP =
      "[...document.querySelectorAll('main .tile,dialog[open] button')]"
          + ".filter(b=>b.innerText.includes('تالتة')).slice(0,1).forEach(b=>b.click())";

  /** Waits until the screen shows what the page holds now. */
  private void drawn() throws Exception {
    CountDownLatch shown = new CountDownLatch(1);
    runOnMainSync(
        () ->
            web.postVisualStateCallback(
                1,
                new WebView.VisualStateCallback() {
                  @Override
                  public void onComplete(long id) {
                    shown.countDown();
                  }
                }));
    if (!shown.await(60, TimeUnit.SECONDS)) throw new AssertionError("the screen stays as it was");
    Thread.sleep(1000);
  }

  /**
   * Nothing may be wider than the phone. A WebView that was never updated then shows the empty side
   * of a page that is read from the right.
   */
  private void fits(String where) throws Exception {
    js("window.phone=" + web.getWidth() / web.getResources().getDisplayMetrics().density);
    String page =
        js(
            """
(()=>{
 const size=(n)=>{const r=n.getBoundingClientRect();return n.tagName+'.'+n.getAttribute('class')+' '+Math.round(r.left)+' to '+Math.round(r.right)};
 const past=[...document.querySelectorAll('header,header *,nav,nav *')].filter(n=>n.matches('svg')||!n.closest('svg'))
  .filter(n=>{const r=n.getBoundingClientRect();return r.width&&(r.left<-1||r.right>phone+1)});
 const width=document.documentElement.scrollWidth;
 return width<=phone+1&&!past.length?'':'phone '+phone+', window '+innerWidth+', page '+width+': '
  +past.concat([...document.querySelectorAll('header svg,header button')]).map(size).join(', ')
})()
""");
    if (!page.equals("\"\"")) throw new AssertionError(where + " is wider than the phone: " + page);
  }

  /**
   * The questions stand as far from each other on the paper as on the screen. A WebView that was
   * never updated can move a line down where it believes that the paper ends.
   */
  private void even(android.graphics.Bitmap sheet, int number) throws Exception {
    org.json.JSONArray lines = new org.json.JSONArray(js("questions(" + number + ")"));
    double found = 0, before = 0;
    for (int i = 0; i < lines.length(); i++) {
      int right = (int) (lines.getJSONArray(i).getDouble(0) * sheet.getWidth());
      double top = lines.getJSONArray(i).getDouble(1) * sheet.getHeight();
      int hope = (int) Math.round(i == 0 ? top : found + top - before), y = hope - 4;
      while (y < hope + 60 && !ink(sheet, right, y)) y++;
      if (i > 0 && Math.abs(y - hope) > 3)
        throw new AssertionError(
            "question " + (i + 1) + " of sheet " + (number + 1) + " moved by " + (y - hope));
      found = y;
      before = top;
    }
  }

  private static boolean ink(android.graphics.Bitmap sheet, int right, int y) {
    for (int x = right - 45; x < right; x++)
      if (android.graphics.Color.luminance(sheet.getPixel(x, y)) < .3) return true;
    return false;
  }

  /** The teacher's name stands at the head of a list, a receipt and a report, in dark letters. */
  private static boolean words(android.graphics.Bitmap sheet) {
    int dark = 0;
    for (int y = 0; y < sheet.getHeight() / 8; y++)
      for (int x = 0; x < sheet.getWidth(); x++) {
        int dot = sheet.getPixel(x, y);
        if (android.graphics.Color.red(dot) < 140
            && android.graphics.Color.green(dot) < 140
            && android.graphics.Color.blue(dot) < 140) dark++;
      }
    return dark > 100;
  }

  /**
   * The sheets as Android writes them for a printer, kept as pictures. A design that reaches the
   * edges of the paper has its colour at both ends of the foot of every sheet, so a page that came
   * out smaller, or that starts on the sheet before, is noticed.
   */
  private void paper(String name, int pages, boolean wide, boolean designed, boolean whole)
      throws Exception {
    java.io.File file = new java.io.File(getTargetContext().getCacheDir(), name + ".pdf");
    android.print.PrintAttributes.MediaSize a4 = android.print.PrintAttributes.MediaSize.ISO_A4;
    CompletableFuture<String> answer = new CompletableFuture<>();
    runOnMainSync(
        () -> {
          android.print.PrintDocumentAdapter document = web.createPrintDocumentAdapter(name);
          android.print.Paper.write(
              designed ? new WholePages(document) : document,
              wide ? a4.asLandscape() : a4,
              file,
              answer);
        });
    String fault = answer.get(120, TimeUnit.SECONDS);
    if (!fault.isEmpty()) throw new AssertionError(name + " on paper: " + fault);
    try (android.os.ParcelFileDescriptor open =
            android.os.ParcelFileDescriptor.open(
                file, android.os.ParcelFileDescriptor.MODE_READ_ONLY);
        android.graphics.pdf.PdfRenderer sheets = new android.graphics.pdf.PdfRenderer(open)) {
      // The codes on the cards are thin, so their picture is large enough for a reader of codes.
      int size = name.equals("cards") ? 6 : 3;
      for (int i = 0; i < Math.min(2, sheets.getPageCount()); i++) {
        android.graphics.Bitmap picture = sheet(sheets, i, size);
        keep(picture, "print-" + name + "-sheet-" + (i + 1) + ".jpg");
        int foot = picture.getHeight() * 985 / 1000;
        if (whole
            && (picture.getPixel(3, foot) == android.graphics.Color.WHITE
                || picture.getPixel(picture.getWidth() - 4, foot) == android.graphics.Color.WHITE))
          throw new AssertionError(name + ": sheet " + (i + 1) + " does not fill the paper");
        if (name.equals("exam")) even(picture, i);
        if (!designed && i == 0 && !words(picture))
          throw new AssertionError(name + ": the paper came out with no words");
      }
      if (sheets.getPageCount() != pages)
        throw new AssertionError(
            name + ": " + pages + " pages on " + sheets.getPageCount() + " sheets of paper");
    }
    java.nio.file.Files.delete(file.toPath());
  }

  /** The number of sheets that Android's print window shows, or nothing yet. */
  private String sheets() {
    java.util.regex.Matcher count =
        java.util.regex.Pattern.compile("(?m)^(?:1/|Page 1 of )(\\d+)$")
            .matcher(front(".printspooler"));
    return count.find() ? count.group(1) : "";
  }

  /** Presses the app's print button and compares the designed pages with the sheets of paper. */
  private void print(String name, int pages) throws Exception {
    js("tap('طباعة أو حفظ PDF')");
    // The window counts again while it draws, so only a number that stays is taken.
    for (int i = 0; i < 180 && !sheets().equals("" + pages); i++) Thread.sleep(500);
    Thread.sleep(4000);
    picture(name);
    if (!sheets().equals("" + pages))
      throw new AssertionError(
          name + ": " + pages + " pages, and the print window says " + front(".printspooler"));
    for (int i = 0; front("app.lessonbook.tutor").isEmpty(); i++) {
      if (i % 10 == 0)
        getUiAutomation()
            .performGlobalAction(
                android.accessibilityservice.AccessibilityService.GLOBAL_ACTION_BACK);
      if (i == 60) throw new AssertionError("the print window stays open");
      Thread.sleep(500);
    }
  }

  private void openDemo() throws Exception {
    waitJs("!!window.backApp && !!document.querySelector('button')");
    js(
        """
window.tap=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.split('\\n').some(x=>x.trim().startsWith(t))).click();
if(document.querySelector('nav')){tap('المزيد');tap('فتح التجربة المنفصلة')}else tap('جرّب ببيانات تدريبية')
""");
    waitJs(
        "!!document.querySelector('nav')&&document.querySelector('header').innerText.includes('تجربة')");
  }

  // An exam, certificates, cards, a receipt and a report in Android's own print window, on a phone
  // whose owner asked for large letters. Every page of the design is one sheet of paper, and the
  // letters on it keep their size.
  private void printing() throws Exception {
    openDemo();
    expect(
        """
(()=>{
 const rows=JSON.parse(Device.read('demo')),group=rows.find(r=>r.t==='group'),own=rows.filter(r=>r.t==='settings').pop();
 const ask=(type,name,options,points)=>({type,name,options,points,key:'1',explain:'',lesson:'الوحدة'});
 const list=[...Array(26)].map((_,i)=>ask('اختيار','ناتج جمع '+(125+i)+' + 375 يساوي ..........',['400','500','600','250'],1))
  .concat([...Array(6)].map((_,i)=>ask('مقالي','مع أحمد '+(250+i)+' جنيهًا، اشترى كتابين. كم يتبقى معه؟',[],2)));
 rows.push({...own,name:'أ. مريم حسن',specialty:'الرياضيات',center:'سنتر النور',contact:'01000000000'},
  {t:'exam',id:'print',name:'شهر أكتوبر',g:group.id,date:'2026-10-20',duration:60,instructions:'',max:38,models:{A:list}});
 const students=[...new Set(rows.filter(r=>r.t==='member'&&r.g===group.id).map(r=>r.s))];
 for(let k=0;k<11;k++){
  const x={t:'exam',id:'marks'+k,name:['امتحان الوحدة','مراجعة سريعة','نصف الترم'][k%3]+' '+(k+1),g:group.id,date:'2026-11-'+(10+k),duration:30,instructions:'',max:20,published:true,models:{A:list.slice(0,1)}};
  rows.push(x,...students.map((s,i)=>({t:'result',id:x.id+s,exam:x.id,s,g:group.id,max:20,total:11+(i*7+k*3)%9,status:'مرصود',marks:[]})));
 }
 return Device.save('demo',JSON.stringify(rows),true)
})()
""");
    js("window.beforePrint=true");
    runOnMainSync(() -> web.reload());
    waitJs("!window.beforePrint && !!window.backApp");
    openDemo();
    // The first print since the app was opened. Paper has a font that the screen has not used yet.
    js("tap('الحسابات');tap('إيصال 1 ')");
    waitJs("!!document.querySelector('.slip')&&document.fonts.check('700 16px Cairo','أبجد')");
    paper("first", 1, false, false, false);
    js(
        """
window.width=(node)=>{const r=document.createRange();r.selectNode(node);return r.getBoundingClientRect().width};
window.onPaper=()=>width(document.querySelector('.leaf .item .text').firstChild)/document.querySelector('.leaf').getBoundingClientRect().width;
window.onScreen=()=>width([...document.querySelectorAll('main button')].find(b=>b.innerText.includes('PDF')).lastChild);
window.questions=(sheet)=>{const leaf=document.querySelectorAll('.leaf')[sheet],page=leaf.getBoundingClientRect();
 return [...leaf.querySelectorAll('.choice .text')].map(n=>n.getBoundingClientRect()).map(r=>[(r.right-page.left)/page.width,(r.top-page.top)/page.height])};
tap('المزيد');tap('الامتحانات');tap('شهر أكتوبر');tap('الأسئلة')
""");
    String ready = "!!document.querySelector('.pages.ready')";
    waitJs(ready);
    js("window.paper=onPaper();window.screen100=onScreen()");
    runOnMainSync(() -> web.getSettings().setTextZoom(130));
    waitJs("onScreen()/screen100>1.2");
    js("tap('دفترينو')");
    waitJs("!!document.querySelector('.pages.ready .d-cover')");
    drawn();
    picture("screen");
    fits("the exam");
    String letters = js("onPaper()/paper");
    if (Math.abs(Double.parseDouble(letters) - 1) > .02)
      throw new AssertionError("letters on paper grew with the phone's: " + letters);
    int pages = Integer.parseInt(js("document.querySelectorAll('.leaf').length"));
    if (pages < 2) throw new AssertionError("a long exam on one sheet");
    paper("exam", pages, false, true, true);
    print("exam", pages);
    js("tap('المزيد');tap('تقارير وكارنيهات')");
    js(GROUP);
    js("tap('شهادات');document.querySelector('dialog[open] form button.primary').click()");
    waitJs(ready + "&&!!document.querySelector('.award')");
    pages = Integer.parseInt(js("document.querySelectorAll('.leaf').length"));
    paper("certificates", pages, true, true, true);
    print("certificates", pages);
    js("backApp();tap('كارنيهات المجموعة');document.querySelector('dialog [name=token]').click()");
    js("document.querySelector('dialog[open] form button.primary').click()");
    waitJs(ready + "&&document.querySelectorAll('.card .bars').length>1");
    paper("cards", 1, false, true, false);
    print("cards", 1);
    js("backApp()");
    saved();
    js("tap('المزيد');tap('كشف الدرجات')");
    js(GROUP);
    waitJs("!!document.querySelector('.listPaper')");
    drawn();
    paper("marks", 1, false, false, false);
    js("tap('الحسابات');tap('إيصال 1 ')");
    waitJs("!!document.querySelector('.slip')");
    paper("receipt", 1, false, false, false);
    print("receipt", 1);
    js(
        "tap('الطلاب');tap('نور أحمد علي');tap('تقرير');document.querySelector('dialog[open] form"
            + " button.primary').click()");
    waitJs("!!document.querySelector('.sheet .signs')");
    paper("report", 1, false, false, false);
    print("report", 1);
    for (String tab : new String[] {"اليوم", "المجموعات", "الطلاب", "الحسابات", "المزيد"}) {
      js(
          "[...document.querySelectorAll('nav button')].find(b=>b.innerText.trim()==='"
              + tab
              + "').click()");
      fits(tab);
    }
  }

  /** A picture of the whole screen, and a small copy of it for the log. */
  private android.graphics.Bitmap screen(String name) throws Exception {
    android.graphics.Bitmap all = null;
    for (int i = 0; i < 20 && (all = getUiAutomation().takeScreenshot()) == null; i++)
      Thread.sleep(500);
    if (all == null) throw new AssertionError("Android gives no picture of " + name);
    all = all.copy(android.graphics.Bitmap.Config.ARGB_8888, false);
    keep(all, "screen-" + name + ".png");
    keep(
        android.graphics.Bitmap.createScaledBitmap(
            all, all.getWidth() / 2, all.getHeight() / 2, true),
        "screen-" + name + ".jpg");
    return all;
  }

  /** The clock and the battery stand on the colour of the page, and they can be read on it. */
  private void clock(String name, int paper) throws Exception {
    drawn();
    android.graphics.Bitmap all = screen(name);
    int[] top = new int[1];
    runOnMainSync(() -> top[0] = web.getRootWindowInsets().getSystemWindowInsetTop());
    if (top[0] == 0) throw new AssertionError(name + " has no place for the clock");
    int same = 0, clear = 0;
    float ground = android.graphics.Color.luminance(paper);
    for (int y = 0; y < top[0]; y++)
      for (int x = 0; x < all.getWidth(); x++) {
        int dot = all.getPixel(x, y);
        if (near(dot, paper)) same++;
        else if (Math.abs(android.graphics.Color.luminance(dot) - ground) > .4) clear++;
      }
    int dots = top[0] * all.getWidth();
    if (same < dots * .6 || clear < 60)
      throw new AssertionError(
          name + ": " + same + " of " + dots + " dots have the page's colour, " + clear + " clear");
  }

  private static boolean near(int one, int other) {
    return Math.abs(android.graphics.Color.red(one) - android.graphics.Color.red(other)) < 5
        && Math.abs(android.graphics.Color.green(one) - android.graphics.Color.green(other)) < 5
        && Math.abs(android.graphics.Color.blue(one) - android.graphics.Color.blue(other)) < 5;
  }

  /** The phone takes another shape. The page fills it, and what was typed is still there. */
  private void shape(String name, int width, int height, int density) throws Exception {
    shell("wm size " + width + "x" + height);
    shell("wm density " + density);
    String page =
        "window.typing===true&&document.querySelector('dialog[open] [name=name]').value==='نور"
            + " سامي'&&Math.abs(devicePixelRatio-"
            + density / 160f
            + ")<.1&&Math.abs(innerWidth*devicePixelRatio-"
            + width
            + ")<200&&document.documentElement.scrollWidth<=innerWidth+1";
    for (int i = 0; !"true".equals(js(page)); i++) {
      if (i == 40)
        throw new AssertionError(
            name
                + " lost the page: "
                + js(
                    "[window.typing,document.querySelector('dialog[open] [name=name]')?.value,"
                        + "devicePixelRatio,innerWidth,document.documentElement.scrollWidth].join()"));
      Thread.sleep(500);
    }
    drawn();
    screen(name);
  }

  // The phone is unfolded, turned, folded and set to larger things while a name is being typed.
  private void screens() throws Exception {
    openDemo();
    js("tap('اليوم')");
    clock("light", 0xFFF6F6FC);
    js(
        "tap('المزيد');document.querySelector('[aria-label=\"الوضع"
            + " الليلي\"]').click();tap('اليوم')");
    waitJs("document.documentElement.classList.contains('dark')");
    clock("dark", 0xFF121124);
    js("window.typing=true;tap('طالب جديد')");
    waitJs("!!document.querySelector('dialog[open] [name=name]')");
    js("document.querySelector('dialog[open] [name=name]').value='نور سامي'");
    shape("unfolded", 2208, 1840, 420);
    shape("turned", 1840, 2208, 420);
    shape("folded", 1080, 2092, 420);
    shape("larger", 1080, 2092, 500);
    shape("half", 1080, 1100, 420);
    icon();
  }

  /** The icon as the home screen cuts it, and the one that takes the colours of the wallpaper. */
  private void icon() throws Exception {
    android.graphics.drawable.AdaptiveIconDrawable icon =
        (android.graphics.drawable.AdaptiveIconDrawable)
            getTargetContext()
                .getPackageManager()
                .getApplicationIcon(getTargetContext().getPackageName());
    android.graphics.drawable.Drawable plain = icon.getMonochrome();
    if (plain == null) throw new AssertionError("no icon of one colour");
    android.graphics.Bitmap both =
        android.graphics.Bitmap.createBitmap(720, 360, android.graphics.Bitmap.Config.ARGB_8888);
    both.eraseColor(0xFFD9D3FF);
    android.graphics.Canvas canvas = new android.graphics.Canvas(both);
    icon.setBounds(20, 20, 340, 340);
    icon.draw(canvas);
    plain.setTint(0xFF3A2F8F);
    // The layers are half as large again as the part that is seen.
    plain.setBounds(300, -60, 780, 420);
    plain.draw(canvas);
    keep(both, "screen-icon.jpg");
  }

  // These optional fixtures run only on disposable test installations, never on a user's ledger.
  private String portable;

  private void waitJs(String expression) throws Exception {
    for (int i = 0; i < 100; i++) {
      if ("true".equals(js(expression))) return;
      Thread.sleep(500);
    }
    throw new AssertionError("timeout waiting for portable fixture: " + expression);
  }

  private void portableTest() throws Exception {
    java.io.File file = new java.io.File(getTargetContext().getFilesDir(), "test-fixture.lbk");
    String helpers =
        """
window.step=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim().split('\\n')[0].trim()===t).click();
window.fill=(k,v)=>document.querySelector('dialog[open] [name="'+k+'"]').value=v;
window.submitForm=()=>document.querySelector('dialog[open] form button.primary').click();
""";
    if ("save".equals(portable)) {
      verifyLedger();
      expect("JSON.parse(Device.read('main')).some(r=>r.t==='student'&&r.name==='أحمد اختبار')");
      expect(
          "Device.save('main',JSON.stringify([{t:'note',id:'fixture',file:{name:'test.txt',data:'YWJj'}}]),false)");
      js("window.beforeNote=true");
      runOnMainSync(() -> web.reload());
      Thread.sleep(1800);
      waitJs("!window.beforeNote && !!window.backApp && !!document.querySelector('nav')");
      expect(
          helpers
              + """
  step('المزيد');step('الإعدادات');step('النسخ والاستعادة');step('نسخة احتياطية');fill('pass','fixture-demo');fill('repeat','fixture-demo');
  Object.defineProperty(window,'Device',{configurable:true,value:{exportFile: (n,t,data)=>{window.fixture=data}}});
  submitForm(); true
""");
      waitJs("!!window.fixture");
      String encoded = new org.json.JSONArray("[" + js("window.fixture") + "]").getString(0);
      java.nio.file.Files.write(
          file.toPath(), android.util.Base64.decode(encoded, android.util.Base64.DEFAULT));
    } else if ("restore".equals(portable)) {
      expect("JSON.parse(Device.read('main')).length===0");
      String data =
          android.util.Base64.encodeToString(
              java.nio.file.Files.readAllBytes(file.toPath()), android.util.Base64.NO_WRAP);
      expect(
          helpers
              + "window.fixture='"
              + data
              + "';"
              + """
  step('استعادة نسخة');
  const transfer=new DataTransfer();
  transfer.items.add(new File([Uint8Array.from(atob(window.fixture),c=>c.charCodeAt(0))],'fixture.lbk'));
  document.querySelector('dialog input[type=file]').files=transfer.files;
  fill('pass','wrong-password');submitForm(); true
""");
      waitJs("document.querySelector('dialog .error').innerText.includes('لم تتغير')");
      expect("JSON.parse(Device.read('main')).length===0");
      js("fill('pass','fixture-demo');submitForm()");
      waitJs("document.querySelector('dialog').innerText.includes('تأكيد الاستعادة')");
      expect("JSON.parse(Device.read('main')).length===0");
      js("submitForm()");
      waitJs("!!document.querySelector('nav')");
      verifyLedger();
      expect(
          "JSON.parse(Device.read('main')).some(r=>r.t==='note'&&r.id==='fixture'&&r.file.data==='YWJj')");
      java.nio.file.Files.delete(file.toPath());
    } else throw new AssertionError("unknown fixture");
  }

  private WebView web;
  private boolean checkRoll, storageOnly, uiOnly, freshFlow, reopen, printing, screens;

  @Override
  public void onCreate(Bundle args) {
    super.onCreate(args);
    checkRoll = args != null && args.containsKey("checkRoll");
    portable = args == null ? null : args.getString("portable");
    storageOnly = args != null && args.containsKey("storageOnly");
    reopen = args != null && args.containsKey("reopen");
    freshFlow = args != null && args.containsKey("freshFlow");
    uiOnly = args != null && args.containsKey("uiOnly");
    printing = args != null && args.containsKey("printing");
    screens = args != null && args.containsKey("screens");
    start();
  }

  private WebView find(View view) {
    if (view instanceof WebView) return (WebView) view;
    if (view instanceof ViewGroup) {
      ViewGroup group = (ViewGroup) view;
      for (int i = 0; i < group.getChildCount(); i++) {
        WebView result = find(group.getChildAt(i));
        if (result != null) return result;
      }
    }
    return null;
  }

  private String js(String script) throws Exception {
    CompletableFuture<String> result = new CompletableFuture<>();
    runOnMainSync(() -> web.evaluateJavascript(script, result::complete));
    return result.get(360, TimeUnit.SECONDS);
  }

  private void expect(String script) throws Exception {
    if (!"true".equals(js(script))) throw new AssertionError(script);
  }

  // Opt in on a blank test emulator only. Never clear an existing main ledger.
  private void exerciseLedger() throws Exception {
    expect("JSON.parse(Device.read('main')).length===0");
    expect(
        """
(()=>{
 window.step=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===t).click();
 window.fill=(k,v)=>document.querySelector('dialog[open] [name="'+k+'"]').value=v;
 window.submitForm=()=>document.querySelector('dialog[open] form button.primary').click();
 step("الخروج من التجربة");
 step("ابدأ على الجهاز");fill("name","أستاذ الاختبار");submitForm();
 return !!document.querySelector('dialog[open] select[name=plan]')
})()
""");
    expect(
        "(()=>{fill('name','الثالث"
            + " الإعدادي');fill('plan','باقة');fill('price','350');submitForm();return"
            + " document.body.innerText.includes('طالب جديد')})()");
    js("step('طالب جديد');fill('name','أحمد اختبار');fill('phone','01000000001');submitForm()");
    expect("document.body.innerText.includes('اشتراك')");
    js("step('اشتراك');submitForm();submitForm()");
    js("step('تحصيل');fill('value','350');submitForm();submitForm()");
    expect("document.body.innerText.includes('إيصال رقم 1')");
    js("backApp();backApp();step('ابدأ الحصة')");
    js("step('حاضر');step('حاضر')");
    expect("document.body.innerText.includes('باقي 7')");
    js("step('إنهاء الحصة');step('تأكيد الإغلاق')");
    runOnMainSync(() -> web.reload());
    Thread.sleep(1800);
    for (int i = 0;
        i < 120 && !"true".equals(js("!!document.querySelector('nav')&&!window.step"));
        i++) Thread.sleep(500);
    expect("!window.step && document.body.innerText.includes('انتهت')");
    verifyLedger();
  }

  private void verifyLedger() throws Exception {
    expect(
        """
(()=>{
  let rows=JSON.parse(Device.read('main')),all=t=>rows.filter(r=>r.t===t);
  const sum=k=>all('entry').reduce((x,r)=>x+(r[k]||0),0);
  return all('student').length===1 && all('group').length===1 && all('receipt').length===1 &&
    all('attendance').length===1 && all('lesson')[0].closed && sum('units')===7 &&
    sum('cash')===35000 && sum('paid')===35000 && sum('fee')===35000;
})()
""");
  }

  // The stored rows as one value, so that an update can show it left them as they were.
  private String fingerprint() throws Exception {
    byte[] rows = js("Device.read('main')").getBytes(java.nio.charset.StandardCharsets.UTF_8);
    byte[] hash = java.security.MessageDigest.getInstance("SHA-256").digest(rows);
    return String.format("%064x", new java.math.BigInteger(1, hash));
  }

  @Override
  public void onStart() {
    Bundle result = new Bundle();
    try {
      if (!uiOnly) storage();
      if (storageOnly) {
        result.putString("stream", "PASS Android storage");
        finish(Activity.RESULT_OK, result);
        return;
      }
      Intent launch =
          new Intent(Intent.ACTION_MAIN)
              .setClassName("app.lessonbook.tutor", "app.lessonbook.local.MainActivity")
              .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      Activity target = startActivitySync(launch);
      runOnMainSync(() -> web = find(target.getWindow().getDecorView()));
      for (int i = 0; i < 120 && !"true".equals(js("!!window.backApp")); i++) Thread.sleep(1000);
      expect("!!window.backApp && !!window.crypto.subtle");
      if (printing) {
        // The app keeps its screen out of pictures. This emulator holds nobody's data, and a person
        // has to see the pages.
        runOnMainSync(() -> target.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE));
        reports();
        printing();
        result.putString(
            "stream",
            "PASS Android printing: exam, certificates, cards, marks, receipt and report, one full"
                + " sheet for each page, no question moved, steady letters, nothing wider than the"
                + " phone, and a saved file for each family");
        finish(Activity.RESULT_OK, result);
        return;
      }
      if (screens) {
        // As above: nobody's data is here, and a person has to see the screens.
        runOnMainSync(() -> target.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE));
        screens();
        result.putString(
            "stream",
            "PASS Android screens: light and dark up to the clock, and a phone that is unfolded,"
                + " turned, folded and set to larger things keeps the name that is being typed");
        finish(Activity.RESULT_OK, result);
        return;
      }
      if (portable != null) {
        portableTest();
        result.putString("stream", "PASS Android portable backup " + portable);
        finish(Activity.RESULT_OK, result);
        return;
      }
      if (checkRoll) {
        verifyLedger();
        expect("typeof Device.driveBackup==='function'&&typeof Device.look==='function'");
        expect(
            """
(()=>{
 window.goLab=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===t).click();
 goLab('المزيد');goLab('فتح التجربة المنفصلة');goLab('المجموعات');
 goLab('حصة جديدة');
 return document.querySelectorAll('.roll').length===6
})()
""");
        expect(
            """
(()=>{
  const labelWidths=[...document.querySelectorAll('.states button,.scores button')];
  return labelWidths.length===42 && labelWidths.every(b=>b.scrollWidth<=b.clientWidth+1 && b.clientHeight>=40)
})()
""");
        expect(
            """
(()=>{
  goLab('غائب');goLab('بعذر');goLab('متأخر');goLab('حاضر');
  document.querySelector('.scores button').click();
  const a=JSON.parse(Device.read('demo'));
  return a.some(x=>x.t==='quick' && x.hw>=1) && a.filter(x=>x.t==='attendance').length===1 &&
     a.find(x=>x.t==='attendance').state===1
})()
""");
        verifyLedger();
        result.putString(
            "stream",
            "PASS Android 10 update, retained payment, roll size and button text bounds, 4 states,"
                + " quick point, demo isolation");
        finish(Activity.RESULT_OK, result);
        return;
      }
      if (reopen) {
        expect("document.body.innerText.includes('انتهت')");
        verifyLedger();
        result.putString(
            "stream",
            "PASS Android cold process restart, one receipt and one attendance, seven remaining,"
                + " ledger "
                + fingerprint());
        finish(Activity.RESULT_OK, result);
        return;
      }
      expect("document.body.innerText.includes('ابدأ على الجهاز')");
      expect(
          "(()=>{const"
              + " go=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===t).click();go('جرّب"
              + " ببيانات تدريبية');return document.querySelectorAll('nav button').length===5})()");
      expect(
          "JSON.parse(Device.read('demo')).filter(x=>x.t==='student').length===6 &&"
              + " JSON.parse(Device.read('main')).length===0");
      expect(
          "(()=>{let a=JSON.parse(Device.read('demo'));return"
              + " !Device.save('demo','[{},{}]',true)&&JSON.parse(Device.read('demo')).length===a.length})()");
      if (freshFlow) exerciseLedger();
      result.putString(
          "stream",
          "PASS Android WebView, encrypted SQLite round trip and rollback"
              + (freshFlow ? ", enrollment, receipt, attendance, close and reload" : ""));
      finish(Activity.RESULT_OK, result);
    } catch (Throwable e) {
      result.putString("stream", "FAIL " + e.toString());
      finish(Activity.RESULT_CANCELED, result);
    }
  }
}
