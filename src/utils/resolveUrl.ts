export function resolveUrl(url: string, repoUrl?: string): string {
  if (!url || /^https?:\/\//.test(url)) return url;
  if (!repoUrl) return url;
  try {
    const repo = new URL(repoUrl);
    const hostname = repo.hostname;
    // Clone URLs end with ".git" or "/", raw file URLs don't accept either
    const path = repo.pathname.replace(/(\.git)?\/*$/, '');
    if (hostname === 'github.com')
      return `https://raw.githubusercontent.com${path}/HEAD/${url}`;
    if (hostname === 'bitbucket.org')
      return `https://bitbucket.org${path}/raw/HEAD/${url}`;
    return `${repo.protocol}//${hostname}${path}/-/raw/HEAD/${url}`;
  } catch {
    return url;
  }
}
