/**
 * Return a same-origin path for a user-supplied redirect target, or
 * `fallback` when the target could leave the site.
 *
 * Prefix checks such as `startsWith("/") && !startsWith("//")` are not enough:
 * URL parsers treat `\` like `/` and drop tabs/newlines, so `/\evil.com` and
 * `/\t/evil.com` both resolve to another host. Resolving against the real
 * origin and comparing origins handles every such variant.
 */
export function safeRedirectPath(
  target: string | null | undefined,
  origin: string,
  fallback = "/"
): string {
  if (!target || !target.startsWith("/")) return fallback;
  let resolved: URL;
  try {
    resolved = new URL(target, origin);
  } catch {
    return fallback;
  }
  if (resolved.origin !== new URL(origin).origin) return fallback;
  return `${resolved.pathname}${resolved.search}${resolved.hash}`;
}
