package app.lessonbook.local;

import android.os.*;
import android.print.*;

/**
 * Pages that are designed to the edge of the paper. The margins of a printer would shrink them, so
 * cards would lose their size, or move the end of every page to another sheet.
 */
final class WholePages extends PrintDocumentAdapter {
  private final PrintDocumentAdapter pages;

  WholePages(PrintDocumentAdapter pages) {
    this.pages = pages;
  }

  @Override
  public void onStart() {
    pages.onStart();
  }

  @Override
  public void onLayout(
      PrintAttributes before,
      PrintAttributes now,
      CancellationSignal cancel,
      LayoutResultCallback result,
      Bundle extras) {
    PrintAttributes.Builder full =
        new PrintAttributes.Builder().setMinMargins(PrintAttributes.Margins.NO_MARGINS);
    if (now.getMediaSize() != null) full.setMediaSize(now.getMediaSize());
    if (now.getResolution() != null) full.setResolution(now.getResolution());
    if (now.getColorMode() != 0) full.setColorMode(now.getColorMode());
    if (now.getDuplexMode() != 0) full.setDuplexMode(now.getDuplexMode());
    pages.onLayout(before, full.build(), cancel, result, extras);
  }

  @Override
  public void onWrite(
      PageRange[] ranges,
      ParcelFileDescriptor file,
      CancellationSignal cancel,
      WriteResultCallback result) {
    pages.onWrite(ranges, file, cancel, result);
  }

  @Override
  public void onFinish() {
    pages.onFinish();
  }
}
