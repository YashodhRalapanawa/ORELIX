const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const BASE_PATH =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

/**
 * Prefixes a public asset path (e.g. "/logo.svg" or "/hero.mp4") with the
 * configured build-time basePath so assets resolve properly both at "/" in
 * local development and under a repository subpath on GitHub Pages.
 */
export function withBasePath(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && normalizedPath.startsWith(`${BASE_PATH}/`)) {
    return normalizedPath;
  }
  return `${BASE_PATH}${normalizedPath}`;
}
