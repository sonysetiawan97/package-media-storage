export interface EncryptFileResult {
  iv: string;
  filepath: string;
}

export interface EncryptBufferResult {
  iv: string;
  encryptedBuffer: Buffer;
}
