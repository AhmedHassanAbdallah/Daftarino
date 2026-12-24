package android.print;

import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.ParcelFileDescriptor;
import java.io.File;
import java.io.IOException;
import java.util.concurrent.CompletableFuture;

/**
 * Prints a document to a file, as Android does for a printer that has margins of its own. It stands
 * in Android's package, because only a class there can take the answers of a document.
 */
public final class Paper {
  private Paper() {}

  /** Runs on the main thread. The answer is empty once the file is ready, or says what failed. */
  public static void write(
      PrintDocumentAdapter document,
      PrintAttributes.MediaSize size,
      File file,
      CompletableFuture<String> answer) {
    PrintAttributes paper =
        new PrintAttributes.Builder()
            .setMediaSize(size)
            .setResolution(new PrintAttributes.Resolution("test", "test", 300, 300))
            .setMinMargins(new PrintAttributes.Margins(200, 200, 200, 200))
            .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
            .build();
    document.onStart();
    document.onLayout(
        null,
        paper,
        new CancellationSignal(),
        new PrintDocumentAdapter.LayoutResultCallback() {
          @Override
          public void onLayoutFinished(PrintDocumentInfo info, boolean changed) {
            try {
              pages(document, file, answer);
            } catch (IOException error) {
              answer.complete("no file: " + error);
            }
          }

          @Override
          public void onLayoutFailed(CharSequence error) {
            answer.complete("no layout: " + error);
          }
        },
        new Bundle());
  }

  private static void pages(
      PrintDocumentAdapter document, File file, CompletableFuture<String> answer)
      throws IOException {
    ParcelFileDescriptor open =
        ParcelFileDescriptor.open(
            file,
            ParcelFileDescriptor.MODE_READ_WRITE
                | ParcelFileDescriptor.MODE_CREATE
                | ParcelFileDescriptor.MODE_TRUNCATE);
    document.onWrite(
        new PageRange[] {PageRange.ALL_PAGES},
        open,
        new CancellationSignal(),
        new PrintDocumentAdapter.WriteResultCallback() {
          private void end(String fault) {
            document.onFinish();
            try {
              open.close();
            } catch (IOException error) {
              fault += " " + error;
            }
            answer.complete(fault);
          }

          @Override
          public void onWriteFinished(PageRange[] written) {
            end("");
          }

          @Override
          public void onWriteFailed(CharSequence error) {
            end("not written: " + error);
          }

          @Override
          public void onWriteCancelled() {
            end("cancelled");
          }
        });
  }
}
