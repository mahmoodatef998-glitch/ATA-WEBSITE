/** IndexNow key from env (8–128 letters, digits or dashes), or null when unset/invalid. Edge-safe. */
export function indexNowKey(): string | null {
  const k = process.env.INDEXNOW_KEY?.trim();
  return k && /^[A-Za-z0-9-]{8,128}$/.test(k) ? k : null;
}
