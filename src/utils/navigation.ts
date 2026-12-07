export function resolveTargetSectionId(pathname: string, hash: string): string | null {
  const normalizedHash = hash.replace(/^#/, '').trim();
  if (normalizedHash) {
    return normalizedHash;
  }

  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalizedPath === '/case-studies') {
    return 'case-studies';
  }

  return null;
}
