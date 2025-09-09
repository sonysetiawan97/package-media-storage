# @sony/media-storage

Library untuk enkripsi dan dekripsi file dan data (Buffer) menggunakan AES-256-CBC.

## Instalasi

Jika Anda menggunakan pnpm dalam monorepo:

```bash
pnpm add @sony/media-storage --filter @sony/media-service
```

Jika Anda menginstal secara terpisah:

```bash
pnpm add @sony/media-storage
# atau npm install @sony/media-storage
```

## Penggunaan

### Enkripsi dan Dekripsi File (Stream-based)

Fungsi ini cocok untuk file berukuran besar karena menggunakan stream.

```typescript
import { encryptFile, decryptFile } from '@sony/media-storage';
import * as fs from 'fs';
import * as path from 'path';

const key = 'kunci-rahasia-anda-yang-panjang-32-byte'; // Pastikan kunci 32 byte
const inputFilePath = path.join(__dirname, './contoh.txt');
const encryptedFilePath = path.join(__dirname, './contoh.txt.enc');
const decryptedFilePath = path.join(__dirname, './contoh.txt.dec');

async function processFile() {
  // Buat file contoh
  fs.writeFileSync(inputFilePath, 'Ini adalah data rahasia yang akan dienkripsi.');

  // Enkripsi file
  const { iv } = await encryptFile(inputFilePath, encryptedFilePath, key);
  console.log('File berhasil dienkripsi. IV:', iv);

  // Dekripsi file
  await decryptFile(encryptedFilePath, decryptedFilePath, key, iv);
  console.log('File berhasil didekripsi.');

  // Baca hasil dekripsi
  const decryptedContent = fs.readFileSync(decryptedFilePath, 'utf-8');
  console.log('Konten dekripsi:', decryptedContent);

  // Bersihkan file contoh
  fs.unlinkSync(inputFilePath);
  fs.unlinkSync(encryptedFilePath);
  fs.unlinkSync(decryptedFilePath);
}

processFile();
```

### Enkripsi dan Dekripsi Buffer (In-memory)

Fungsi ini cocok untuk data yang sudah ada di memori (misalnya, dari database atau API).

```typescript
import { encryptBuffer, decryptBuffer } from '@sony/media-storage';

const key = 'kunci-rahasia-anda-yang-panjang-32-byte'; // Pastikan kunci 32 byte
const originalBuffer = Buffer.from('Data rahasia dalam memori.', 'utf-8');

// Enkripsi buffer
const { iv, encryptedBuffer } = encryptBuffer(originalBuffer, key);
console.log('Buffer berhasil dienkripsi. IV:', iv);

// Dekripsi buffer
const decryptedBuffer = decryptBuffer(encryptedBuffer, key, iv);
console.log('Buffer berhasil didekripsi.', decryptedBuffer.toString('utf-8'));

// Verifikasi
console.log('Apakah sama dengan original?', originalBuffer.equals(decryptedBuffer));
```

## API Reference

### `encryptFile(inputPath: string, outputPath: string, key: string): Promise<EncryptFileResult>`

Enkripsi file dari `inputPath` dan simpan hasilnya ke `outputPath`.

-   `inputPath`: Path file yang akan dienkripsi.
-   `outputPath`: Path tempat file terenkripsi akan disimpan.
-   `key`: Kunci enkripsi (akan di-hash menjadi 32 byte).
-   **Returns**: `Promise<EncryptFileResult>` yang berisi `iv` (Initialization Vector) dan `filepath` dari file terenkripsi.

### `decryptFile(inputPath: string, outputPath: string, key: string, ivHex: string): Promise<void>`

Dekripsi file dari `inputPath` dan simpan hasilnya ke `outputPath`.

-   `inputPath`: Path file terenkripsi.
-   `outputPath`: Path tempat file dekripsi akan disimpan.
-   `key`: Kunci dekripsi (akan di-hash menjadi 32 byte).
-   `ivHex`: Initialization Vector dalam format hex string.
-   **Returns**: `Promise<void>`.

### `encryptBuffer(buffer: Buffer, key: string): EncryptBufferResult`

Enkripsi data `Buffer`.

-   `buffer`: Data `Buffer` yang akan dienkripsi.
-   `key`: Kunci enkripsi (akan di-hash menjadi 32 byte).
-   **Returns**: `EncryptBufferResult` yang berisi `iv` (Initialization Vector) dan `encryptedBuffer`.

### `decryptBuffer(encryptedBuffer: Buffer, key: string, ivHex: string): Buffer`

Dekripsi data `Buffer`.

-   `encryptedBuffer`: Data `Buffer` terenkripsi.
-   `key`: Kunci dekripsi (akan di-hash menjadi 32 byte).
-   `ivHex`: Initialization Vector dalam format hex string.
-   **Returns**: `Buffer` yang berisi data yang sudah didekripsi.

## Menjalankan Test

Untuk menjalankan test unit library ini, navigasikan ke direktori `packages/media-storage` dan jalankan:

```bash
pnpm test
```
Atau dari root monorepo:

```bash
pnpm test --filter @sony/media-storage
```
