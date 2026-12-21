package app.lessonbook.local;

import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.*;
import android.security.keystore.*;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.security.SecureRandom;
import java.util.Arrays;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.json.*;

final class Vault extends SQLiteOpenHelper {
  private static final int CHUNK = 256 * 1024;
  private final SecretKey master;
  private SecretKey dataKey;
  private final SecureRandom random = new SecureRandom();

  Vault(Context c) throws Exception {
    super(c, "book.db", null, 3);
    String alias = "lessonbook.local.1";
    KeyStore ks = KeyStore.getInstance("AndroidKeyStore");
    ks.load(null);
    if (!ks.containsAlias(alias)) {
      KeyGenerator generator = KeyGenerator.getInstance("AES", "AndroidKeyStore");
      generator.init(
          new KeyGenParameterSpec.Builder(
                  alias, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
              .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
              .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
              .setKeySize(256)
              .build());
      generator.generateKey();
    }
    master = (SecretKey) ks.getKey(alias, null);
  }

  @Override
  public void onCreate(SQLiteDatabase db) {
    db.execSQL(
        "CREATE TABLE records(space TEXT, kind TEXT, rid TEXT, iv BLOB NOT NULL, body BLOB NOT"
            + " NULL, PRIMARY KEY(space,kind,rid))");
    onUpgrade(db, 1, 3);
  }

  @Override
  public void onUpgrade(SQLiteDatabase db, int old, int version) {
    if (old < 2) db.execSQL("CREATE INDEX IF NOT EXISTS idx_space ON records(space)");
    if (old < 3) {
      db.execSQL("ALTER TABLE records ADD COLUMN format INTEGER NOT NULL DEFAULT 1");
      db.execSQL(
          "CREATE TABLE keyring(slot INTEGER PRIMARY KEY CHECK(slot=1),iv BLOB NOT NULL,wrapped"
              + " BLOB NOT NULL)");
    }
  }

  private Cipher cipher(SecretKey key, String aad, byte[] iv, boolean writing) throws Exception {
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    if (writing && iv == null) cipher.init(Cipher.ENCRYPT_MODE, key);
    else
      cipher.init(
          writing ? Cipher.ENCRYPT_MODE : Cipher.DECRYPT_MODE, key, new GCMParameterSpec(128, iv));
    cipher.updateAAD(aad.getBytes(StandardCharsets.UTF_8));
    return cipher;
  }

  // One non-exportable Android Keystore key wraps a random 256-bit data key.
  // Existing format-1 records remain readable without rewriting the user's data.
  private SecretKey key(SQLiteDatabase db) throws Exception {
    if (dataKey != null) return dataKey;
    String aad = "lessonbook/data-key/v2";
    byte[] raw;
    try (Cursor c = db.rawQuery("SELECT iv,wrapped FROM keyring WHERE slot=1", null)) {
      if (c.moveToFirst()) {
        raw = cipher(master, aad, c.getBlob(0), false).doFinal(c.getBlob(1));
      } else {
        raw = new byte[32];
        random.nextBytes(raw);
        Cipher seal = cipher(master, aad, null, true);
        db.execSQL(
            "INSERT INTO keyring VALUES(1,?,?)", new Object[] {seal.getIV(), seal.doFinal(raw)});
      }
    }
    dataKey = new SecretKeySpec(raw, "AES");
    Arrays.fill(raw, (byte) 0);
    return dataKey;
  }

  // A photo or a scanned attachment may exceed a CursorWindow. Fetch slices separately.
  private byte[] body(SQLiteDatabase db, Cursor row) {
    int size = row.getInt(4);
    if (size <= CHUNK) return row.getBlob(5);
    byte[] buffer = new byte[size];
    for (int offset = 0; offset < size; offset += CHUNK) {
      try (Cursor slice =
          db.rawQuery(
              "SELECT substr(body,?,?) FROM records WHERE rowid=?",
              new String[] {
                Integer.toString(offset + 1), Integer.toString(CHUNK), row.getString(0)
              })) {
        if (!slice.moveToFirst()) throw new SQLiteException("Incomplete record");
        byte[] chunk = slice.getBlob(0);
        System.arraycopy(chunk, 0, buffer, offset, chunk.length);
      }
    }
    return buffer;
  }

  synchronized String read(String space) throws Exception {
    SQLiteDatabase db = getWritableDatabase();
    SecretKey current = key(db);
    StringBuilder result = new StringBuilder("[");
    try (Cursor rows =
        db.rawQuery(
            "SELECT rowid,kind,rid,iv,length(body),CASE WHEN length(body)<=262144 THEN body"
                + " END,format FROM records WHERE space=? ORDER BY rowid",
            new String[] {space})) {
      while (rows.moveToNext()) {
        if (result.length() > 1) result.append(',');
        String aad = rows.getString(1) + "/" + rows.getString(2);
        boolean legacy = rows.getInt(6) == 1;
        Cipher open = cipher(legacy ? master : current, aad, rows.getBlob(3), false);
        result.append(new String(open.doFinal(body(db, rows)), StandardCharsets.UTF_8));
      }
    }
    return result.append(']').toString();
  }

  synchronized void store(String space, String json, boolean replace) throws Exception {
    if (!space.equals("main") && !space.equals("demo")) throw new IllegalArgumentException();
    JSONArray rows = new JSONArray(json);
    SQLiteDatabase db = getWritableDatabase();
    SecretKey current = key(db);
    db.beginTransaction();
    try {
      if (replace) {
        if (space.equals("main")) {
          if (rows.length() == 0) throw new IllegalArgumentException("Empty restore");
          db.execSQL("DELETE FROM records WHERE space='safety'");
          db.execSQL(
              "INSERT INTO records SELECT 'safety',kind,rid,iv,body,format FROM records WHERE"
                  + " space='main'");
        }
        db.delete("records", "space=?", new String[] {space});
      }
      for (int i = 0; i < rows.length(); i++) {
        JSONObject row = rows.getJSONObject(i);
        String k = row.getString("t"), id = row.getString("id");
        if (row.optBoolean("deleted")) {
          if (replace
              || k.equals("entry")
              || k.equals("receipt")
              || k.equals("movement")
              || k.equals("log")) throw new IllegalArgumentException();
          db.delete("records", "space=? AND kind=? AND rid=?", new String[] {space, k, id});
        } else {
          byte[] iv = new byte[12];
          random.nextBytes(iv);
          byte[] data =
              cipher(current, k + "/" + id, iv, true)
                  .doFinal(row.toString().getBytes(StandardCharsets.UTF_8));
          boolean immutable =
              k.equals("entry") || k.equals("receipt") || k.equals("movement") || k.equals("log");
          db.execSQL(
              (immutable ? "INSERT" : "INSERT OR REPLACE") + " INTO records VALUES(?,?,?,?,?,2)",
              new Object[] {space, k, id, iv, data});
        }
      }
      db.setTransactionSuccessful();
    } finally {
      db.endTransaction();
    }
  }
}
