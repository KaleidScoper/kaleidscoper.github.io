'use strict';

/**
 * Whether the current post should render and initialize a TOC.
 *
 * article.ejs (container) and after-footer.ejs (tocbot script + init) both call
 * this helper, so the two places cannot drift apart. `no_toc` and `toc: false`
 * are both supported, and posts without any heading get neither a container
 * nor a tocbot.init() call.
 */
hexo.extend.helper.register('has_toc', function () {
  const page = this.page || {};
  if (!this.theme.toc || !page.__post) return false;
  if (page.toc === false || page.no_toc === true) return false;
  return this.toc(page.content || '').length > 0;
});
