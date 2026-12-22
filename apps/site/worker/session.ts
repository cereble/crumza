/*
 * The key to /stats: one password, kept as a secret of the Worker, and a cookie that proves it was given. The cookie
 * holds only when it ends and a signature of that, so a changed one is worth nothing and a new password ends them all.
 */

const NAME = 'crumza-stats';
const DAYS = 30;

const encode = (text: string): Uint8Array<ArrayBuffer> => new TextEncoder().encode(text);

/** Compares two texts in a time that tells nothing about where they differ. */
async function same(a: string, b: string): Promise<boolean> {
  const [one, two] = await Promise.all([a, b].map((text) => crypto.subtle.digest('SHA-256', encode(text))));
  const [x, y] = [new Uint8Array(one as ArrayBuffer), new Uint8Array(two as ArrayBuffer)];
  return x.reduce((off, byte, i) => off | (byte ^ (y[i] ?? 0)), 0) === 0;
}

async function sign(password: string, text: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ]);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encode(text)));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** The cookie for a right password, or null for a wrong one or when none is set. A local copy has no https to ask for. */
export async function openSession(
  password: string | undefined,
  given: string,
  now: number,
  secure = true,
): Promise<string | null> {
  if (!password || !(await same(password, given))) return null;
  const until = String(now + DAYS * 86_400_000);
  const rules = `Path=/stats; Max-Age=${DAYS * 86_400}; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`;
  return `${NAME}=${until}.${await sign(password, until)}; ${rules}`;
}

/** Whether a request's cookies hold a session that is ours and has not ended. */
export async function holdsSession(
  password: string | undefined,
  cookies: string | null,
  now: number,
): Promise<boolean> {
  const value = new RegExp(`(?:^|;\\s*)${NAME}=(\\d+)\\.([0-9a-f]+)`).exec(cookies ?? '');
  if (!password || !value) return false;
  const [, until = '', signature = ''] = value;
  return Number(until) > now && (await same(signature, await sign(password, until)));
}
