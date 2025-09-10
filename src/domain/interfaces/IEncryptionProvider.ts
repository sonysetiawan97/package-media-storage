export interface IEncryptionProvider {
  encryptFile(inputPath: string, outputPath: string, key: string): Promise<{ iv: string; filepath: string }>;
  decryptFile(inputPath: string, outputPath: string, key: string, ivHex: string): Promise<void>;
  encryptBuffer(buffer: Buffer, key: string): { iv: string; encryptedBuffer: Buffer };
  decryptBuffer(encryptedBuffer: Buffer, key: string, ivHex: string): Buffer;
}
