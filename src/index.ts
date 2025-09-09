import crypto from 'crypto';
import fs from 'fs';
import { pipeline } from 'stream';
import { promisify } from 'util';

const pipe = promisify(pipeline);

export interface EncryptFileResult {
  iv: string;
  filepath: string;
}

export interface EncryptBufferResult {
  iv: string;
  encryptedBuffer: Buffer;
}

// Hash the key to ensure it's 32 bytes (256 bits)
const getHashedKey = (key: string): Buffer => {
  return crypto.createHash('sha256').update(key).digest();
};

export const encryptFile = async (inputPath: string, outputPath: string, key: string): Promise<EncryptFileResult> => {
  const iv = crypto.randomBytes(16);
  const hashedKey = getHashedKey(key);
  const cipher = crypto.createCipheriv('aes-256-cbc', hashedKey, iv);

  const input = fs.createReadStream(inputPath);
  const output = fs.createWriteStream(outputPath);

  await pipe(input, cipher, output);

  return { iv: iv.toString('hex'), filepath: outputPath };
};

export const decryptFile = async (inputPath: string, outputPath: string, key: string, ivHex: string): Promise<void> => {
  const iv = Buffer.from(ivHex, 'hex');
  const hashedKey = getHashedKey(key);
  const decipher = crypto.createDecipheriv('aes-256-cbc', hashedKey, iv);

  const input = fs.createReadStream(inputPath);
  const output = fs.createWriteStream(outputPath);

  await pipe(input, decipher, output);
};

export const encryptBuffer = (buffer: Buffer, key: string): EncryptBufferResult => {
  const iv = crypto.randomBytes(16);
  const hashedKey = getHashedKey(key);
  const cipher = crypto.createCipheriv('aes-256-cbc', hashedKey, iv);

  const encryptedBuffer = Buffer.concat([cipher.update(buffer), cipher.final()]);

  return { iv: iv.toString('hex'), encryptedBuffer };
};

export const decryptBuffer = (encryptedBuffer: Buffer, key: string, ivHex: string): Buffer => {
  const iv = Buffer.from(ivHex, 'hex');
  const hashedKey = getHashedKey(key);
  const decipher = crypto.createDecipheriv('aes-256-cbc', hashedKey, iv);

  const decryptedBuffer = Buffer.concat([decipher.update(encryptedBuffer), decipher.final()]);

  return decryptedBuffer;
};
