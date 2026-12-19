export const githubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true';
const basePath = githubPages ? '/ltb' : '';

// Next Link and router already apply basePath; use this for public assets and raw links.
export function sitePath(path: string): string {
  if (!basePath || !path.startsWith('/') || path.startsWith('//') || path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
