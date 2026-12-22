'use strict';

/**
 * Whether the current page renders at least one album gallery.
 *
 * On a post/page that is `page.albums`; on the paginated home page it is any
 * post in the current page's list, because the article partial renders each
 * post's gallery there too. Keep the CDN script conditional on this helper so
 * unused pages do not request justifiedGallery.
 */
hexo.extend.helper.register('has_album_gallery', function () {
  const page = this.page || {};
  if (page.albums && page.albums.length) return true;
  if (!this.is_home || !this.is_home()) return false;
  if (!page.posts) return false;
  const posts = typeof page.posts.toArray === 'function' ? page.posts.toArray() : page.posts;
  return Array.isArray(posts) && posts.some(post => post.albums && post.albums.length);
});
