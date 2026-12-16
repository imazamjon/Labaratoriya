// Passwords (scrypt), session tokens and generated credentials.
import { createHash, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'node:crypto'

const KEYLEN = 32

export function hashPassword(password: string): string {
  const salt = randomBytes(16)
  const hash = scryptSync(password, salt, KEYLEN)
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltB64, hashB64] = stored.split('$')
  if (scheme !== 'scrypt' || !saltB64 || !hashB64) return false
  const expected = Buffer.from(hashB64, 'base64')
  const actual = scryptSync(password, Buffer.from(saltB64, 'base64'), expected.length)
  return timingSafeEqual(actual, expected)
}

export function newToken(): string {
  return randomBytes(32).toString('base64url')
}

export function tokenHash(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

// No look-alike characters (0/o, 1/l/i) — passwords are read off a printed sheet by children.
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'

export function generatePassword(length = 6): string {
  let out = ''
  for (let i = 0; i < length; i++) out += ALPHABET[randomInt(ALPHABET.length)]
  return out
}

const TRANSLIT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '',
  ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h',
}

/** "Ali Valiyev" → "ali" ; "Ғайрат" → "gayrat". Latin letters and digits only, 3–12 chars. */
export function loginBase(name: string): string {
  const first = name.trim().toLowerCase().split(/\s+/)[0] ?? ''
  const latin = [...first].map(ch => TRANSLIT[ch] ?? ch).join('')
  const clean = latin.normalize('NFKD').replace(/[^a-z0-9]/g, '').slice(0, 12)
  return clean.length >= 3 ? clean : `oquvchi${clean}`
}
