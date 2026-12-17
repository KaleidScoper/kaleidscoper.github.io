'use strict';

/**
 * 脚注 HTML 层修复
 *
 * 在 markdown-it-footnote 输出 HTML 后统一处理主题排版和无障碍标记：
 *
 *   1. 去掉引用号外层的方括号（编号是排版记号，方括号是实现细节）
 *   2. 重复引用的 [1:1] 折叠回 [1]（读者眼里仍是同一条注释）
 *   3. 注释区补 role / aria-label；每条回链补无障碍名，且多回链时标出"第几处"，
 *      这样重复引用既能在正文里看出来（两个 1），也能各自原路返回
 *   4. 保留重复引用产生的全部回链 —— 它们是"这里引用过两次"的提示，
 *      也是每处引用唯一的返回路径
 *
 * 只匹配插件稳定输出的类名与属性顺序，不改动任何其他 HTML。
 */

// [1] → 1，[1:1] → 1
const stripBrackets = html => html.replace(
  /(<sup class="footnote-ref"><a\b[^>]*>)\[(\d+)(?::\d+)?\]/g,
  '$1$2'
);

const escapeAttribute = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const tagEndnotes = (html, translate) => html.replace(
  '<section class="footnotes">',
  () => `<section class="footnotes" role="doc-endnotes" aria-label="${escapeAttribute(translate('footnotes.title'))}">`
);

const BACKREF = /<a href="#fnref(\d+)(?::\d+)?" class="footnote-backref">/g;

/**
 * 给每条回链补 aria-label。
 * 同一条注释被引用多次时，回链会出现多条（href 分别指向 fnref{n} 与 fnref{n}:1 …），
 * 读屏器需要知道这一条返回的是"第几处"，否则几个 "leftwards arrow" 无法区分。
 */
const labelBackrefs = (html, translate) => {
  const totals = new Map();
  html.replace(BACKREF, (match, note) => {
    totals.set(note, (totals.get(note) || 0) + 1);
    return match;
  });

  const seen = new Map();
  return html.replace(BACKREF, (match, note) => {
    const nth = (seen.get(note) || 0) + 1;
    seen.set(note, nth);
    const label = totals.get(note) > 1
      ? translate('footnotes.backref_numbered', nth)
      : translate('footnotes.backref');
    return match.replace(
      'class="footnote-backref">',
      () => `class="footnote-backref" aria-label="${escapeAttribute(label)}">`
    );
  });
};

module.exports = function footnotes(post) {
  if (!post || typeof post.content !== 'string') return post;
  // 绝大多数文章没有脚注，先做一次廉价的短路
  if (post.content.indexOf('footnote') === -1) return post;

  const { i18n } = this.theme;
  const languages = [].concat(post.lang || post.language || i18n.languages, 'default');
  const translate = i18n.__(languages);
  post.content = labelBackrefs(tagEndnotes(stripBrackets(post.content), translate), translate);

  return post;
};
