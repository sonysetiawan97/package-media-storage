import { EncryptionProviderFactory } from '../infrastructure/factories/EncryptionProviderFactory';

describe('Encryption Utilities', () => {
  const encryptionProvider = EncryptionProviderFactory.getProvider();

  it('should encrypt and then decrypt a buffer back to its original content', () => {
    const originalText = 'This is a super secret message!';
    const originalBuffer = Buffer.from(originalText, 'utf-8');
    const key = 'my-secret-key';

    // Encrypt the buffer
    const { iv, encryptedBuffer } = encryptionProvider.encryptBuffer(originalBuffer, key);

    // Ensure the encrypted buffer is different from the original
    expect(encryptedBuffer).not.toEqual(originalBuffer);

    // Decrypt the buffer
    const decryptedBuffer = encryptionProvider.decryptBuffer(encryptedBuffer, key, iv);

    // Ensure the decrypted buffer matches the original
    expect(decryptedBuffer).toEqual(originalBuffer);
    expect(decryptedBuffer.toString('utf-8')).toBe(originalText);
  });

  it('should throw an error when decrypting with the wrong key', () => {
    const originalText = 'This is a super secret message!';
    const originalBuffer = Buffer.from(originalText, 'utf-8');
    const key = 'my-secret-key';
    const wrongKey = 'this-is-the-wrong-key';

    // Encrypt the buffer
    const { iv, encryptedBuffer } = encryptionProvider.encryptBuffer(
      originalBuffer,
      key,
    );

    // Expect decryption to throw an error with the wrong key
    expect(() =>
      encryptionProvider.decryptBuffer(encryptedBuffer, wrongKey, iv),
    ).toThrow();
  });
});
