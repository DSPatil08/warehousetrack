function nanoid(_size) {
  return crypto.randomUUID().replace(/-/g, "").slice(0, _size ?? 21);
}
export {
  nanoid as n
};
