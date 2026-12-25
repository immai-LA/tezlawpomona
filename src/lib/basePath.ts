/**
 * GitHub Pages project sites serve from a subpath such as /tezlawpomona.
 * NEXT_PUBLIC_BASE_PATH is inlined at build time. Leave it unset or "" for
 * local preview and root custom-domain deploys.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/** Prefix a root-relative path with basePath. External URLs are unchanged. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!basePath) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}

/** Strip basePath from a pathname so locale helpers keep working. */
export function stripBasePath(pathname: string): string {
  if (!basePath) return pathname || "/";
  if (pathname === basePath) return "/";
  if (pathname.startsWith(`${basePath}/`)) {
    const rest = pathname.slice(basePath.length);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}
