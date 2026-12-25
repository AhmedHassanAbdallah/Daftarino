package app.lessonbook.local;

import android.app.*;
import android.content.*;
import android.net.Uri;
import android.os.*;
import android.print.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import org.json.JSONObject;

public class MainActivity extends Activity {
  private WebView web;
  private FrameLayout frame;
  private Vault vault;
  private ValueCallback<Uri[]> picker;
  private byte[] download;
  private String pendingReports;
  private final ExecutorService worker = Executors.newSingleThreadExecutor();
  private static final String ROOT = "https://lessonbook.invalid/";

  private String say(String arabic, String english) {
    return Look.say(this, arabic, english);
  }

  private void toast(String arabic, String english) {
    runOnUiThread(() -> Toast.makeText(this, say(arabic, english), Toast.LENGTH_LONG).show());
  }

  /**
   * Android 15 shows the window behind the clock and the battery. They take the colours of the page
   * here, light or dark, and so do the seconds before the page opens.
   */
  @SuppressWarnings("deprecation")
  private void paint(boolean dark) {
    int paper = dark ? 0xFF121124 : 0xFFF6F6FC;
    frame.setBackgroundColor(paper);
    web.setBackgroundColor(paper);
    getWindow().setStatusBarColor(paper);
    getWindow().setNavigationBarColor(paper);
    androidx.core.view.WindowInsetsControllerCompat bars =
        androidx.core.view.WindowCompat.getInsetsController(getWindow(), frame);
    bars.setAppearanceLightStatusBars(!dark);
    bars.setAppearanceLightNavigationBars(!dark);
  }

  @Override
  public void onCreate(Bundle b) {
    super.onCreate(b);
    File[] backups = new File(getCacheDir(), "backups").listFiles();
    if (backups != null)
      for (File file : backups)
        if (file.lastModified() < System.currentTimeMillis() - 86400000L) file.delete();
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
    try {
      vault = new Vault(this);
    } catch (Exception e) {
      toast("تعذر فتح مفتاح البيانات", "The key of your data could not be opened");
      finish();
      return;
    }
    File oldImage = new File(getCacheDir(), "omr/answer.jpg");
    if (oldImage.exists() && !oldImage.delete()) oldImage.deleteOnExit();
    web = new WebView(this);
    frame = new FrameLayout(this);
    frame.addView(web);
    setContentView(frame);
    paint(Look.dark(this));
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      frame.setOnApplyWindowInsetsListener(
          (view, insets) -> {
            android.graphics.Insets pad =
                insets.getInsets(
                    WindowInsets.Type.systemBars()
                        | WindowInsets.Type.ime()
                        | WindowInsets.Type.displayCutout());
            view.setPadding(pad.left, pad.top, pad.right, pad.bottom);
            return WindowInsets.CONSUMED;
          });
    }
    WebSettings settings = web.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setAllowFileAccess(false);
    settings.setAllowContentAccess(false);
    settings.setBlockNetworkLoads(true);
    settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
    web.setWebViewClient(
        new WebViewClient() {
          @Override
          public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            ((ViewGroup) view.getParent()).removeView(view);
            view.destroy();
            web = null;
            new AlertDialog.Builder(MainActivity.this)
                .setMessage(
                    say(
                        "توقف عرض الواجهة. أعد فتح الدفتر لاستكمال العمل من آخر عملية محفوظة.",
                        "The page stopped. Open the ledger again to go on from the last saved"
                            + " step."))
                .setCancelable(false)
                .setPositiveButton(say("إعادة الفتح", "Open again"), (d, k) -> recreate())
                .setNegativeButton(say("إغلاق", "Close"), (d, k) -> finish())
                .show();
            return true;
          }

          @Override
          public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return true;
          }

          @Override
          public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
            String url = req.getUrl().toString();
            if (url.startsWith(ROOT)) {
              String file = url.substring(ROOT.length());
              if (file.matches("[A-Za-z0-9_-]+[.](html|js|css|ttf|png)")) {
                String type =
                    file.endsWith(".png")
                        ? "image/png"
                        : file.endsWith(".js")
                            ? "application/javascript"
                            : file.endsWith(".css")
                                ? "text/css"
                                : file.endsWith(".ttf") ? "font/ttf" : "text/html";
                try {
                  return new WebResourceResponse(type, "UTF-8", getAssets().open(file));
                } catch (IOException ignored) {
                }
              }
            }
            return new WebResourceResponse(
                "text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
          }
        });
    web.setWebChromeClient(
        new WebChromeClient() {
          @Override
          public boolean onShowFileChooser(
              WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (picker != null) picker.onReceiveValue(null);
            picker = cb;
            Intent i =
                new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*");
            try {
              startActivityForResult(i, 10);
              return true;
            } catch (ActivityNotFoundException ex) {
              picker = null;
              return false;
            }
          }
        });
    web.addJavascriptInterface(new Bridge(), "Device");
    if (Build.VERSION.SDK_INT >= 33)
      getOnBackInvokedDispatcher()
          .registerOnBackInvokedCallback(
              android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::navigateBack);
    web.loadUrl(ROOT + "index.html");
  }

  private File capture;
  private android.speech.SpeechRecognizer recognizer;
  private java.lang.Runnable permitted;

  private void permission(String permission, Runnable next) {
    if (checkSelfPermission(permission) == android.content.pm.PackageManager.PERMISSION_GRANTED)
      next.run();
    else {
      permitted = next;
      requestPermissions(new String[] {permission}, 55);
    }
  }

  @Override
  public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
    super.onRequestPermissionsResult(request, permissions, results);
    if (request == 55) {
      Runnable next = permitted;
      permitted = null;
      if (results.length > 0 && results[0] == 0 && next != null) next.run();
      else toast("يمكنك المتابعة من دون منح الإذن", "You can go on without this permission");
    }
  }

  private void sheetImage(boolean success) {
    File file = capture;
    capture = null;
    if (file == null) return;
    worker.execute(
        () -> {
          try {
            if (!success) return;
            if (file.length() > 16000000 || file.length() == 0) throw new IOException();
            byte[] data = java.nio.file.Files.readAllBytes(file.toPath());
            String image = android.util.Base64.encodeToString(data, android.util.Base64.NO_WRAP);
            runOnUiThread(
                () ->
                    web.evaluateJavascript(
                        "window.omrCapture && window.omrCapture('" + image + "')", null));
          } catch (Exception e) {
            toast(
                "لم نتمكن من قراءة الورقة. اختر صورة من ملف.",
                "The sheet could not be read. Choose a picture from a file.");
          } finally {
            if (!file.delete()) file.deleteOnExit();
          }
        });
  }

  private void captureSheet() {
    try {
      File dir = new File(getCacheDir(), "omr");
      if (!dir.exists() && !dir.mkdirs()) throw new IOException();
      capture = new File(dir, "answer.jpg");
      Uri dest =
          androidx.core.content.FileProvider.getUriForFile(
              this, getPackageName() + ".sheets", capture);
      Intent intent =
          new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE)
              .putExtra(android.provider.MediaStore.EXTRA_OUTPUT, dest);
      intent.addFlags(
          Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
      intent.setClipData(ClipData.newRawUri("OMR", dest));
      startActivityForResult(intent, 12);
    } catch (Exception e) {
      sheetImage(false);
      toast("اختر صورة الورقة من ملف", "Choose a picture of the sheet from a file");
    }
  }

  private void recognize() {
    if (Build.VERSION.SDK_INT < 31
        || !android.speech.SpeechRecognizer.isOnDeviceRecognitionAvailable(this)) return;
    if (recognizer != null) recognizer.destroy();
    recognizer = android.speech.SpeechRecognizer.createOnDeviceSpeechRecognizer(this);
    recognizer.setRecognitionListener(
        new android.speech.RecognitionListener() {
          public void onReadyForSpeech(Bundle b) {
            toast("اتكلم الآن", "Speak now");
          }

          public void onBeginningOfSpeech() {}

          public void onRmsChanged(float n) {}

          public void onBufferReceived(byte[] bytes) {}

          public void onEndOfSpeech() {}

          public void onError(int code) {
            toast(
                "تعذّر التعرف المحلي، اكتب السؤال",
                "The phone did not catch that. Type your question.");
          }

          public void onResults(Bundle b) {
            ArrayList<String> words =
                b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
            if (words != null && !words.isEmpty())
              web.evaluateJavascript(
                  "window.voiceText && window.voiceText(" + JSONObject.quote(words.get(0)) + ")",
                  null);
          }

          public void onPartialResults(Bundle b) {}

          public void onEvent(int t, Bundle b) {}
        });
    recognizer.startListening(
        new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "ar-EG")
            .putExtra(android.speech.RecognizerIntent.EXTRA_PREFER_OFFLINE, true));
  }

  private void biometric() {
    new android.hardware.biometrics.BiometricPrompt.Builder(this)
        .setTitle(say("فتح دفتر المالك", "Open the owner's ledger"))
        .setNegativeButton(
            say("إلغاء", "Cancel"), getMainExecutor(), (dialog, which) -> dialog.dismiss())
        .build()
        .authenticate(
            new CancellationSignal(),
            getMainExecutor(),
            new android.hardware.biometrics.BiometricPrompt.AuthenticationCallback() {
              @Override
              public void onAuthenticationSucceeded(
                  android.hardware.biometrics.BiometricPrompt.AuthenticationResult r) {
                web.evaluateJavascript("window.unlockOwner && window.unlockOwner()", null);
              }

              @Override
              public void onAuthenticationError(int code, CharSequence msg) {
                toast("استخدم رمز المالك", "Use the owner's PIN");
              }
            });
  }

  public final class Bridge {
    @JavascriptInterface
    public void look(boolean dark, boolean english) {
      Look.keep(MainActivity.this, dark, english);
      runOnUiThread(
          () -> {
            if (web != null) paint(dark);
          });
    }

    @JavascriptInterface
    public void driveBackup(String encoded) {
      worker.execute(
          () -> {
            try {
              byte[] bytes = android.util.Base64.decode(encoded, android.util.Base64.DEFAULT);
              JSONObject envelope =
                  new JSONObject(new String(bytes, java.nio.charset.StandardCharsets.UTF_8));
              if (envelope.length() != 3
                  || !envelope.has("salt")
                  || !envelope.has("iv")
                  || !envelope.has("body")) throw new IOException();
              File folder = new File(getCacheDir(), "backups");
              if (!folder.isDirectory() && !folder.mkdirs()) throw new IOException();
              File file =
                  File.createTempFile(
                      "Sekretary-" + java.time.LocalDate.now() + "-", ".lbk", folder);
              try (FileOutputStream out = new FileOutputStream(file)) {
                out.write(bytes);
              }
              Uri u =
                  androidx.core.content.FileProvider.getUriForFile(
                      MainActivity.this, getPackageName() + ".sheets", file);
              runOnUiThread(
                  () -> {
                    try {
                      Intent i =
                          new Intent(Intent.ACTION_SEND)
                              .setType("application/octet-stream")
                              .setPackage("com.google.android.apps.docs")
                              .putExtra(Intent.EXTRA_STREAM, u)
                              .putExtra(Intent.EXTRA_TITLE, file.getName())
                              .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                      i.setClipData(ClipData.newRawUri("Backup", u));
                      startActivity(i);
                    } catch (ActivityNotFoundException | SecurityException ex) {
                      toast(
                          "اختر Google Drive من قائمة التخزين أو احفظ النسخة محليًا",
                          "Choose Google Drive from the list of places, or save the backup on the"
                              + " phone");
                      exportFile(file.getName(), "application/octet-stream", encoded);
                    }
                  });
            } catch (Exception ex) {
              toast("تعذر تجهيز النسخة المشفرة", "The encrypted backup could not be prepared");
            }
          });
    }

    @JavascriptInterface
    public boolean hasCamera() {
      return new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE)
              .resolveActivity(getPackageManager())
          != null;
    }

    @JavascriptInterface
    public void omr() {
      runOnUiThread(MainActivity.this::captureSheet);
    }

    @JavascriptInterface
    public void visits(String list, boolean ask) {
      Runnable plan =
          () ->
              worker.execute(
                  () -> {
                    try {
                      VisitReminder.schedule(MainActivity.this, list);
                    } catch (Exception e) {
                      toast(
                          "تعذر ضبط تذكير التحرك. راجع الجدول.",
                          "The reminder could not be set. Check the schedule.");
                    }
                  });
      if (ask && Build.VERSION.SDK_INT >= 33)
        runOnUiThread(() -> permission(android.Manifest.permission.POST_NOTIFICATIONS, plan));
      else plan.run();
    }

    @JavascriptInterface
    public int attachmentLimit() {
      return Runtime.getRuntime().maxMemory() < 48L * 1024 * 1024 ? 180000 : 2000000;
    }

    @JavascriptInterface
    public boolean offlineVoice() {
      return Build.VERSION.SDK_INT >= 31
          && android.speech.SpeechRecognizer.isOnDeviceRecognitionAvailable(MainActivity.this);
    }

    @JavascriptInterface
    public void voice() {
      runOnUiThread(
          () -> permission(android.Manifest.permission.RECORD_AUDIO, MainActivity.this::recognize));
    }

    @JavascriptInterface
    public boolean supportsBio() {
      return Build.VERSION.SDK_INT >= 30
          && getSystemService(android.hardware.biometrics.BiometricManager.class)
                  .canAuthenticate(
                      android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG)
              == android.hardware.biometrics.BiometricManager.BIOMETRIC_SUCCESS;
    }

    @JavascriptInterface
    public void bio() {
      runOnUiThread(MainActivity.this::biometric);
    }

    @JavascriptInterface
    public boolean bluetooth() {
      return getPackageManager()
          .hasSystemFeature(android.content.pm.PackageManager.FEATURE_BLUETOOTH);
    }

    @JavascriptInterface
    public void thermal(String image) {
      runOnUiThread(
          () -> {
            Runnable connect = () -> new Printer(MainActivity.this, worker).choose(image);
            if (Build.VERSION.SDK_INT >= 31)
              permission(android.Manifest.permission.BLUETOOTH_CONNECT, connect);
            else connect.run();
          });
    }

    @JavascriptInterface
    public String read(String space) {
      try {
        return vault.read(space);
      } catch (Exception e) {
        return "null";
      }
    }

    @JavascriptInterface
    public boolean save(String space, String rows, boolean replace) {
      try {
        vault.store(space, rows, replace);
        return true;
      } catch (Exception e) {
        return false;
      }
    }

    @JavascriptInterface
    public void reports(String data) {
      runOnUiThread(
          () -> {
            pendingReports = data;
            startActivityForResult(
                new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/zip")
                    .putExtra(Intent.EXTRA_TITLE, "reports.zip"),
                13);
          });
    }

    /** Receipts, reports and lists flow over the paper inside its margins. */
    @JavascriptInterface
    public void print(String name) {
      print(name, PrintAttributes.MediaSize.ISO_A4, false);
    }

    /** Exams, cards and certificates are whole pages, standing or lying on their side. */
    @JavascriptInterface
    public void printPages(String name, boolean wide) {
      PrintAttributes.MediaSize a4 = PrintAttributes.MediaSize.ISO_A4;
      print(name, wide ? a4.asLandscape() : a4, true);
    }

    private void print(String name, PrintAttributes.MediaSize size, boolean whole) {
      runOnUiThread(
          () -> {
            PrintDocumentAdapter pages = web.createPrintDocumentAdapter(name);
            ((PrintManager) getSystemService(PRINT_SERVICE))
                .print(
                    name,
                    whole ? new WholePages(pages) : pages,
                    new PrintAttributes.Builder().setMediaSize(size).build());
          });
    }

    @JavascriptInterface
    public void exportFile(String name, String type, String data) {
      runOnUiThread(
          () -> {
            download = android.util.Base64.decode(data, android.util.Base64.DEFAULT);
            startActivityForResult(
                new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(type)
                    .putExtra(Intent.EXTRA_TITLE, name),
                11);
          });
    }

    @JavascriptInterface
    public void pdfFile(String encoded, boolean share) {
      worker.execute(
          () -> {
            try {
              byte[] data = android.util.Base64.decode(encoded, android.util.Base64.DEFAULT);
              if (data.length > attachmentLimit()
                  || data.length < 5
                  || !new String(data, 0, 5, java.nio.charset.StandardCharsets.US_ASCII)
                      .equals("%PDF-")) throw new IOException("PDF");
              File dir = new File(getCacheDir(), "exams");
              if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException("directory");
              File[] old = dir.listFiles();
              if (old != null)
                for (File file : old)
                  if (file.lastModified() < System.currentTimeMillis() - 3600000) file.delete();
              File copy = File.createTempFile("exam-", ".pdf", dir);
              try (FileOutputStream output = new FileOutputStream(copy)) {
                output.write(data);
              }
              Uri uri =
                  androidx.core.content.FileProvider.getUriForFile(
                      MainActivity.this, getPackageName() + ".sheets", copy);
              Intent intent =
                  share
                      ? new Intent(Intent.ACTION_SEND)
                          .setType("application/pdf")
                          .putExtra(Intent.EXTRA_STREAM, uri)
                      : new Intent(Intent.ACTION_VIEW).setDataAndType(uri, "application/pdf");
              intent.setClipData(ClipData.newRawUri("PDF", uri));
              intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
              runOnUiThread(
                  () -> {
                    try {
                      startActivity(
                          share
                              ? Intent.createChooser(
                                  intent, say("مشاركة الامتحان", "Share the exam"))
                              : intent);
                    } catch (ActivityNotFoundException | SecurityException ex) {
                      toast(
                          "لا يوجد قارئ مناسب، استخدم حفظ الملف",
                          "No app can open this file. Save it instead.");
                    }
                  });
            } catch (Exception ex) {
              toast("تعذر فتح الملف", "The file could not be opened");
            }
          });
    }

    @JavascriptInterface
    public void send(String body, String uri) {
      runOnUiThread(
          () -> {
            try {
              // WhatsApp, a lesson's online link or a map opens in its own app, after a tap.
              if (uri.startsWith("https://") || uri.startsWith("geo:"))
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(uri)));
              else if (uri.matches("tel:\\+?[0-9]{3,15}"))
                // Opens the dialler with the number ready. The teacher places the call.
                startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse(uri)));
              else
                startActivity(
                    Intent.createChooser(
                        new Intent(Intent.ACTION_SEND)
                            .setType("text/plain")
                            .putExtra(Intent.EXTRA_TEXT, body),
                        say("مشاركة", "Share")));
            } catch (ActivityNotFoundException e) {
              toast("لا يوجد تطبيق مناسب", "No app can do this");
            }
          });
    }

    @JavascriptInterface
    public void exit() {
      runOnUiThread(MainActivity.this::finish);
    }
  }

  @Override
  public void onActivityResult(int request, int status, Intent data) {
    super.onActivityResult(request, status, data);
    Uri uri = status == RESULT_OK && data != null ? data.getData() : null;
    if (uri != null && !"content".equals(uri.getScheme())) uri = null;
    if (request == 12) sheetImage(status == RESULT_OK);
    if (request == 10 && picker != null) {
      picker.onReceiveValue(uri == null ? null : new Uri[] {uri});
      picker = null;
    }
    if (request == 13) {
      final String json = pendingReports;
      pendingReports = null;
      final Uri dest = uri;
      if (json != null && dest != null)
        worker.execute(
            () -> {
              try (OutputStream out = getContentResolver().openOutputStream(dest, "wt")) {
                new Reports(this, new JSONObject(json)).archive(out);
                toast("تم حفظ التقارير الفردية", "The reports were saved");
              } catch (Exception e) {
                toast(
                    "تعذر إكمال التقارير، أعد التصدير",
                    "The reports are not complete. Export them again.");
              }
            });
    }
    if (request == 11) {
      byte[] bytes = download;
      download = null;
      final Uri dest = uri;
      if (dest != null && bytes != null)
        worker.execute(
            () -> {
              try (OutputStream out = getContentResolver().openOutputStream(dest, "wt")) {
                out.write(bytes);
                toast("تم حفظ الملف", "The file was saved");
              } catch (Exception e) {
                toast("فشل الحفظ • جرّب مكانًا آخر", "Not saved • Try another place");
              }
            });
    }
  }

  @android.annotation.SuppressLint("GestureBackNavigation")
  @Override
  public void onBackPressed() {
    navigateBack();
  }

  private void navigateBack() {
    if (web == null) {
      finish();
      return;
    }
    web.evaluateJavascript("window.backApp && window.backApp()", null);
  }

  @Override
  public void onPause() {
    if (web != null) web.evaluateJavascript("window.pauseApp && window.pauseApp()", null);
    super.onPause();
  }

  @Override
  public void onResume() {
    super.onResume();
    if (web != null) web.evaluateJavascript("window.resumeApp && window.resumeApp()", null);
  }

  @Override
  public void onDestroy() {
    if (recognizer != null) recognizer.destroy();
    worker.shutdown();
    if (web != null) web.destroy();
    if (vault != null) vault.close();
    super.onDestroy();
  }
}
