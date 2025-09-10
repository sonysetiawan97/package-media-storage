import { IEncryptionProvider } from './domain/interfaces/IEncryptionProvider';
import { EncryptionProviderFactory } from './infrastructure/factories/EncryptionProviderFactory';

// Export the interface for type hinting and dependency injection
export { IEncryptionProvider };

// Export the concrete functions via a default instance for convenience
const encryptionProvider = EncryptionProviderFactory.getProvider();

export const encryptFile = encryptionProvider.encryptFile.bind(encryptionProvider);
export const decryptFile = encryptionProvider.decryptFile.bind(encryptionProvider);
export const encryptBuffer = encryptionProvider.encryptBuffer.bind(encryptionProvider);
export const decryptBuffer = encryptionProvider.decryptBuffer.bind(encryptionProvider);

// Optionally, export the factory if consumers need to create their own instances
export { EncryptionProviderFactory };