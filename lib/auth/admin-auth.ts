import { scrypt, timingSafeEqual } from "node:crypto";
import type { Session } from "next-auth";

const SALT_BYTES = 16;
const KEY_BYTES = 64;
const SCRYPT_OPTIONS = { N: 16_384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 };

type ParsedPasswordHash = {
  salt: Buffer;
  key: Buffer;
};

function parsePasswordHash(
  encoded: string | undefined,
): ParsedPasswordHash | null {
  if (!encoded) return null;

  const [algorithm, saltHex, keyHex, ...extra] = encoded.split("$");
  if (
    algorithm !== "scrypt" ||
    extra.length > 0 ||
    !saltHex ||
    !keyHex ||
    !new RegExp(`^[a-f0-9]{${SALT_BYTES * 2}}$`, "i").test(saltHex) ||
    !new RegExp(`^[a-f0-9]{${KEY_BYTES * 2}}$`, "i").test(keyHex)
  ) {
    return null;
  }

  return {
    salt: Buffer.from(saltHex, "hex"),
    key: Buffer.from(keyHex, "hex"),
  };
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.NEXTAUTH_SECRET?.trim() &&
    process.env.ADMIN_EMAIL?.trim() &&
    parsePasswordHash(process.env.ADMIN_PASSWORD_HASH),
  );
}

export function isAdminEmail(email: unknown): boolean {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return (
    typeof email === "string" &&
    Boolean(configuredEmail) &&
    email.trim().toLowerCase() === configuredEmail
  );
}

export function isAdminSession(session: Session | null): boolean {
  return isAdminAuthConfigured() && isAdminEmail(session?.user?.email);
}

export async function verifyAdminPassword(
  password: string,
  encodedHash = process.env.ADMIN_PASSWORD_HASH,
): Promise<boolean> {
  const parsed = parsePasswordHash(encodedHash);
  if (!parsed || password.length === 0 || password.length > 1024) return false;

  const derivedKey = await new Promise<Buffer>((resolve, reject) => {
    scrypt(password, parsed.salt, KEY_BYTES, SCRYPT_OPTIONS, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });

  return timingSafeEqual(derivedKey, parsed.key);
}

export async function verifyAdminCredentials(
  email: unknown,
  password: unknown,
): Promise<boolean> {
  if (typeof password !== "string" || !isAdminAuthConfigured()) return false;

  const passwordMatches = await verifyAdminPassword(password);
  return isAdminEmail(email) && passwordMatches;
}
