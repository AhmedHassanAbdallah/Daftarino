package app.lessonbook.local;

import android.app.*;
import android.content.Intent;
import android.os.Bundle;
import android.view.*;
import android.webkit.WebView;
import java.util.concurrent.*;

public final class Smoke extends Instrumentation {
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
    java.io.ByteArrayOutputStream output = new java.io.ByteArrayOutputStream();
    org.json.JSONArray students = new org.json.JSONArray();
    for (int i = 1; i <= 2; i++) {
      org.json.JSONArray lines = new org.json.JSONArray();
      for (int n = 0; n < i * 6; n++)
        lines.put(new org.json.JSONObject().put("text", "اختبار الفصل " + i).put("percent", 70));
      students.put(
          new org.json.JSONObject()
              .put("code", "100" + i)
              .put("title", i == 1 ? "نور" : "عمر")
              .put("lines", lines));
    }
    new Reports(ctx, new org.json.JSONObject().put("teacher", "أ. مريم")).archive(students, output);
    try (java.util.zip.ZipInputStream input =
        new java.util.zip.ZipInputStream(new java.io.ByteArrayInputStream(output.toByteArray()))) {
      for (int i = 1; i <= 2; i++) {
        String expected = "student-100" + i + ".pdf";
        if (!input.getNextEntry().getName().equals(expected))
          throw new AssertionError("separation");
        byte[] header = new byte[4];
        new java.io.DataInputStream(input).readFully(header);
        if (!"%PDF".equals(new String(header, java.nio.charset.StandardCharsets.US_ASCII)))
          throw new AssertionError("PDF");
        input.closeEntry();
      }
      if (input.getNextEntry() != null) throw new AssertionError("extra report");
    }
    android.util.Log.i(
        "LessonTest",
        "PASS Android separate reports, populated migration, Keystore, encrypted SQLite rollback,"
            + " restore and reopen");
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
  private boolean checkRoll, storageOnly, uiOnly, freshFlow, reopen;

  @Override
  public void onCreate(Bundle args) {
    super.onCreate(args);
    checkRoll = args != null && args.containsKey("checkRoll");
    portable = args == null ? null : args.getString("portable");
    storageOnly = args != null && args.containsKey("storageOnly");
    reopen = args != null && args.containsKey("reopen");
    freshFlow = args != null && args.containsKey("freshFlow");
    uiOnly = args != null && args.containsKey("uiOnly");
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
      if (portable != null) {
        portableTest();
        result.putString("stream", "PASS Android portable backup " + portable);
        finish(Activity.RESULT_OK, result);
        return;
      }
      if (checkRoll) {
        verifyLedger();
        expect("typeof Device.googleAccount()==='string'&&typeof Device.driveBackup==='function'");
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
            "PASS Android cold process restart, one receipt and one attendance, seven remaining, ledger "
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
