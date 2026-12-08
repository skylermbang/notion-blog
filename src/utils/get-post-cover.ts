const fallbackCovers = [
  '/default-post-cover.webp',
  '/default-post-cover-2.webp',
  '/default-post-cover-3.webp',
  '/default-post-cover-4.webp',
  '/default-post-cover-5.webp',
  '/default-post-cover-6.webp',
];

export function getPostCover(cover: string, slug: string) {
  if (cover) {
    return cover;
  }

  // Use a stable hash so a post gets the same fallback on every page.
  let hash = 2166136261;
  for (let index = 0; index < slug.length; index++) {
    hash = Math.imul(hash ^ slug.charCodeAt(index), 16777619);
  }
  return fallbackCovers[(hash >>> 0) % fallbackCovers.length];
}
