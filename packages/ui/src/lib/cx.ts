/** Joins class names, leaving out the empty ones. It holds no hook, so components that run on the server can use it. */
export function cx(...names: readonly (string | false | null | undefined)[]): string | undefined {
  const joined = names.filter(Boolean).join(' ');
  return joined === '' ? undefined : joined;
}
