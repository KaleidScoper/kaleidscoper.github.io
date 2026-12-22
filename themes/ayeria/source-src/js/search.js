// Search dialog: fetches the index lazily on first open, renders results with
// DOM nodes, and owns the dialog's keyboard/focus behavior.
(function () {
  'use strict';

  var DEBOUNCE_MS = 140;
  var wrap = document.querySelector('.search-form-wrap');
  if (!wrap) return;

  var panel = wrap.querySelector('.local-search');
  var input = document.getElementById('local-search-input');
  var results = document.getElementById('local-search-result');
  var closeBtn = document.getElementById('local-search-close');
  var trigger = document.querySelector('.nav-item-search');
  if (!panel || !input || !results) return;

  var indexUrl = panel.getAttribute('data-search-index') || '/search.xml';
  var entries = null;
  var loadState = 'idle'; // idle | loading | ready | error
  var loadPromise = null;
  var debounceTimer = 0;
  var composing = false;
  var isOpen = false;
  var previousFocus = null;

  function currentQuery() {
    return input.value.trim();
  }

  function clearResults() {
    results.textContent = '';
  }

  function renderMessage(text) {
    var box = document.createElement('div');
    box.className = 'search-result-empty';
    var p = document.createElement('p');
    var icon = document.createElement('i');
    icon.className = 'ri-search-line';
    icon.setAttribute('aria-hidden', 'true');
    p.appendChild(icon);
    p.appendChild(document.createTextNode(' ' + text));
    box.appendChild(p);
    results.replaceChildren(box);
  }

  function parseIndex(xmlText) {
    var xml = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (xml.querySelector('parsererror')) throw new Error('Invalid search.xml');
    var htmlParser = new DOMParser();
    return Array.prototype.map.call(xml.querySelectorAll('entry'), function (entry) {
      var titleNode = entry.querySelector('title');
      var urlNode = entry.querySelector('url');
      var contentNode = entry.querySelector('content');
      var title = (titleNode ? titleNode.textContent : '').trim() || 'Untitled';
      var html = contentNode ? contentNode.textContent : '';
      var body = htmlParser.parseFromString(html, 'text/html').body;
      var content = (body ? body.textContent : '').replace(/\s+/g, ' ').trim();
      return {
        title: title,
        url: urlNode ? urlNode.textContent.trim() : '',
        content: content,
        titleLower: title.toLowerCase(),
        contentLower: content.toLowerCase(),
      };
    });
  }

  function loadIndex() {
    if (loadPromise) return loadPromise;
    loadState = 'loading';
    loadPromise = fetch(indexUrl, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      })
      .then(function (xmlText) {
        entries = parseIndex(xmlText);
        loadState = 'ready';
        if (isOpen && currentQuery()) runSearch();
        return entries;
      })
      .catch(function (error) {
        loadState = 'error';
        loadPromise = null;
        console.error('[Ayeria search] 搜索索引加载失败: ' + indexUrl, error);
        results.removeAttribute('aria-busy');
        if (isOpen && currentQuery()) renderMessage('搜索索引加载失败，请稍后重试。');
      });
    return loadPromise;
  }

  function tokenize(query) {
    return query.toLowerCase().split(/\s+/).filter(Boolean);
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlight(parent, text, tokens) {
    if (!tokens.length) {
      parent.textContent = text;
      return;
    }
    var pattern = new RegExp(
      '(' +
        tokens
          .slice()
          .sort(function (a, b) { return b.length - a.length; })
          .map(escapeRegExp)
          .join('|') +
        ')',
      'gi'
    );
    var lastIndex = 0;
    var match;
    while ((match = pattern.exec(text)) !== null) {
      if (!match[0].length) {
        pattern.lastIndex++;
        continue;
      }
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      var em = document.createElement('em');
      em.className = 'search-keyword';
      em.textContent = match[0];
      parent.appendChild(em);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function buildSnippet(content, contentLower, tokens) {
    var first = -1;
    tokens.forEach(function (token) {
      var at = contentLower.indexOf(token);
      if (at !== -1 && (first === -1 || at < first)) first = at;
    });
    if (first === -1) first = 0;
    var start = Math.max(0, first - 24);
    var end = Math.min(content.length, start + 110);
    return { text: content.slice(start, end), leading: start > 0 };
  }

  function runSearch() {
    var query = currentQuery();
    if (!query) {
      clearResults();
      results.removeAttribute('aria-busy');
      return;
    }
    if (loadState === 'error') {
      results.removeAttribute('aria-busy');
      renderMessage('搜索索引加载失败，请稍后重试。');
      return;
    }
    if (loadState !== 'ready') {
      results.setAttribute('aria-busy', 'true');
      renderMessage('正在加载搜索索引…');
      loadIndex();
      return;
    }
    results.setAttribute('aria-busy', 'false');

    var tokens = tokenize(query);
    var matches = entries.filter(function (entry) {
      return tokens.every(function (token) {
        return (
          entry.titleLower.indexOf(token) !== -1 ||
          entry.contentLower.indexOf(token) !== -1
        );
      });
    });

    if (!matches.length) {
      renderMessage('没有找到内容，更换下搜索词试试吧~');
      return;
    }

    var list = document.createElement('ul');
    list.className = 'search-result-list';
    matches.forEach(function (entry) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.className = 'search-result-title';
      link.href = entry.url;
      highlight(link, entry.title, tokens);
      item.appendChild(link);

      if (entry.content) {
        var snippet = document.createElement('p');
        snippet.className = 'search-result';
        var part = buildSnippet(entry.content, entry.contentLower, tokens);
        if (part.leading) snippet.appendChild(document.createTextNode('…'));
        highlight(snippet, part.text, tokens);
        snippet.appendChild(document.createTextNode('…'));
        item.appendChild(snippet);
      }
      list.appendChild(item);
    });
    results.replaceChildren(list);
  }

  function scheduleSearch() {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(runSearch, DEBOUNCE_MS);
  }

  function setExpanded(expanded) {
    if (trigger) trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }

  function openSearch(source) {
    if (isOpen) return;
    isOpen = true;
    previousFocus = source || trigger || document.activeElement;
    wrap.classList.add('on');
    wrap.removeAttribute('inert');
    wrap.setAttribute('aria-hidden', 'false');
    setExpanded(true);
    if (loadState === 'error') {
      loadState = 'idle';
      loadPromise = null;
    }
    loadIndex();
    window.clearTimeout(debounceTimer);
    // The overlay just left `inert`; focus on the next frame after the style
    // recalc so the input is focusable in every browser.
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (isOpen) input.focus();
      });
    });
  }

  function closeSearch() {
    if (!isOpen) return;
    isOpen = false;
    window.clearTimeout(debounceTimer);
    debounceTimer = 0;
    composing = false;
    wrap.classList.remove('on');
    wrap.setAttribute('inert', '');
    wrap.setAttribute('aria-hidden', 'true');
    setExpanded(false);
    input.value = '';
    clearResults();
    results.removeAttribute('aria-busy');
    var target = previousFocus;
    previousFocus = null;
    if (target && target.isConnected && typeof target.focus === 'function') {
      window.requestAnimationFrame(function () { target.focus(); });
    }
  }

  function focusable() {
    return Array.prototype.filter.call(
      panel.querySelectorAll('input, button, a[href]'),
      function (el) {
        return !el.disabled && el.tabIndex !== -1 && el.offsetParent !== null;
      }
    );
  }

  if (trigger) trigger.addEventListener('click', function () { openSearch(trigger); });
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);
  wrap.addEventListener('click', function (event) {
    if (event.target === wrap) closeSearch();
  });
  input.addEventListener('input', function () {
    if (composing) return;
    scheduleSearch();
  });
  input.addEventListener('compositionstart', function () { composing = true; });
  input.addEventListener('compositionend', function () {
    composing = false;
    scheduleSearch();
  });

  document.addEventListener('keydown', function (event) {
    if (!isOpen) return;
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      closeSearch();
      return;
    }
    if (event.key !== 'Tab') return;
    var items = focusable();
    if (!items.length) {
      event.preventDefault();
      return;
    }
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!panel.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  });
})();
