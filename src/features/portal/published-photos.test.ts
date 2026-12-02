import { describe, expect, it } from 'vitest';
import { publishedPhotoPaths, PUBLIC_PHOTO_LINK_SECONDS } from './published-photos';

describe('Published photo access boundary', () => {
  it('allows only editorial photos referenced by public posts', () => {
    const paths = publishedPhotoPaths([{ image_url: 'storage:posts/cover.jpg', gallery: ['storage:posts/gallery.webp'] }]);
    expect([...paths]).toEqual(['posts/cover.jpg', 'posts/gallery.webp']);
    expect(paths.has('posts/unpublished.jpg')).toBe(false);
  });
  it('never publishes profile photos even if referenced in a post', () => {
    expect(publishedPhotoPaths([{ image_url: 'storage:avatars/another-user/photo.png', gallery: [] }]).size).toBe(0);
  });
  it('rejects traversal and nested private paths', () => {
    expect(publishedPhotoPaths([{ image_url: 'storage:posts/../avatars/photo.jpg', gallery: ['storage:posts/%2e%2e/private.jpg', 'storage:posts/private/photo.jpg'] }]).size).toBe(0);
  });
  it('limits public signed photo links to five minutes', () => {
    expect(PUBLIC_PHOTO_LINK_SECONDS).toBe(300);
  });
});