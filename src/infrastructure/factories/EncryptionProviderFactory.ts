import { NodeCryptoEncryptionProvider } from '@/infrastructure/providers/NodeCryptoEncryptionProvider';
import { IEncryptionProvider } from '@/domain/interfaces/IEncryptionProvider';

export class EncryptionProviderFactory {
  public static getProvider(): IEncryptionProvider {
    return new NodeCryptoEncryptionProvider();
  }
}
