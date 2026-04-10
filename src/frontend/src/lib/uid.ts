/** Generate a unique short ID using crypto.randomUUID */
export function nanoid(_size?: number): string {
  return crypto
    .randomUUID()
    .replace(/-/g, "")
    .slice(0, _size ?? 21);
}
