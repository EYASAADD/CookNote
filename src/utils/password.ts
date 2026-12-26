import { pbkdf2, randomBytes } from 'react-native-quick-crypto';

const ITERATIONS = 210_000;
const KEY_LENGTH = 32;
const DIGEST = 'sha512';

/** Un sel différent par compte : deux mots de passe égaux ont deux hashs. */
export function createSalt(): string {
  return randomBytes(16).toString('hex');
}

/** PBKDF2 est volontairement lent, pour freiner les essais en masse. */
export function hashPassword(password: string, salt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    pbkdf2(password, salt, ITERATIONS, KEY_LENGTH, DIGEST, (error, key) => {
      if (error || !key) {
        reject(error ?? new Error('Hachage impossible'));
      } else {
        resolve(key.toString('hex'));
      }
    });
  });
}
