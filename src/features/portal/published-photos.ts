import type { Post } from './model';

// Only editorial photos referenced by publicly readable posts may be signed.
// Profile photos and arbitrary client-supplied paths never enter this allow-list.
export function publishedPhotoPaths(posts: Pick<Post, 'image_url' | 'gallery'>[]): Set<string> {
  const paths = new Set<string>();
  for (const post of posts) {
    for (const reference of [post.image_url, ...post.gallery]) {
      if (!reference.startsWith('storage:')) continue;
      const path = reference.slice(8);
      if (/^posts\/[a-zA-Z0-9_-]+\.(?:jpe?g|png|webp)$/i.test(path)) paths.add(path);
    }
  }
  return paths;
}

export const PUBLIC_PHOTO_LINK_SECONDS = 300;