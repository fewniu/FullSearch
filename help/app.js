(function () {
  'use strict';

  var DATA = window.FS_MANUAL || {};
  var CODES = Object.keys(DATA).sort();
  var FALLBACK = 'en-US';

  function t(code) { return DATA[code] || DATA[FALLBACK] || {}; }
  function n(code, idx) {
    var labels = t(code).nav;
    return (labels && labels[idx]) ? labels[idx] : '';
  }

  // Escape user/translated text.
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Render an inline content string supporting **bold** and `code`.
  function inline(value) {
    return esc(value)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  // Render a content block. Blocks have a kind and an array of items.
  function renderBlock(block) {
    if (!block) return '';
    var kind = block.kind || 'text';
    var items = block.items || [];
    var out = '';

    if (kind === 'text') {
      items.forEach(function (p) { out += '<p>' + inline(p) + '</p>'; });
    } else if (kind === 'list') {
      var tag = block.ordered ? 'ol' : 'ul';
      out = '<' + tag + '>';
      items.forEach(function (it) { out += '<li>' + inline(it) + '</li>'; });
      out += '</' + tag + '>';
    } else if (kind === 'steps') {
      out += '<div class="card">';
      items.forEach(function (it, i) {
        var title = it.title ? '<strong>' + inline(it.title) + '</strong> ' : '';
        out += '<div class="step"><span class="n">' + (i + 1) + '</span><p>' + title + inline(it.body) + '</p></div>';
      });
      out += '</div>';
    } else if (kind === 'alert') {
      var level = block.level || 'info';
      var head = block.head ? '<strong>' + inline(block.head) + '</strong>' : '';
      out = '<div class="alert ' + level + '">' + head + items.map(function (p) { return '<p>' + inline(p) + '</p>'; }).join('') + '</div>';
    } else if (kind === 'figure') {
      var src = block.src ? ' images/' + block.src : '';
      out = '<figure><img src="' + src + '" alt="' + esc(block.alt || '') + '">' +
        (block.caption ? '<figcaption>' + inline(block.caption) + '</figcaption>' : '') + '</figure>';
    } else if (kind === 'table') {
      var headers = block.headers || [];
      var rows = block.rows || [];
      out = '<table><thead><tr>' + headers.map(function (h) { return '<th>' + inline(h) + '</th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (row) {
        out += '<tr>' + row.map(function (cell) { return '<td>' + inline(cell) + '</td>'; }).join('') + '</tr>';
      });
      out += '</tbody></table>';
    } else if (kind === 'cards') {
      out = '<div class="grid">';
      items.forEach(function (card) {
        out += '<div class="card"><h4>' + inline(card.title) + '</h4>' +
          (card.items || []).map(function (p) { return '<p>' + inline(p) + '</p>'; }).join('') + '</div>';
      });
      out += '</div>';
    } else if (kind === 'grid') {
      // generic grid of text items
      out = '<div class="grid">';
      items.forEach(function (card) {
        out += '<div class="card"><p>' + inline(card) + '</p></div>';
      });
      out += '</div>';
    } else if (kind === 'toc') {
      out = '<div class="toc"><strong>' + (block.title || '') + '</strong><ul>';
      items.forEach(function (it) { out += '<li>' + inline(it) + '</li>'; });
      out += '</ul></div>';
    }
    return out;
  }

  function renderPage(page) {
    var html = '';
    var pageNavIdx = page.nav;
    var pageMeta = page.meta || {};
    html += '<div class="hero"><h2>' + esc(pageMeta.title || '') + '</h2><p>' + inline(pageMeta.sub || '') + '</p>' +
      (pageMeta.tags ? '<div class="tags">' + pageMeta.tags.map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') + '</div>' : '') + '</div>';
    (page.sections || []).forEach(function (sec) {
      html += '<h3 class="section">' + inline(sec.title) + '</h3>';
      (sec.blocks || []).forEach(function (block) { html += renderBlock(block); });
    });
    return html;
  }

  var ui = {
    langLabel: 'Language',
    footer: '',
    contact: ''
  };

  function applyDirection(code) {
    var rtl = /^(ar|fa|he|ur|pnb)(-|$)/.test(code);
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = code;
  }

  var langMenu = document.getElementById('lang-menu');
  var langGrid = document.getElementById('lang-grid');
  var langToggle = document.getElementById('lang-toggle');
  var nav = document.getElementById('nav');
  var content = document.getElementById('content');
  var contentInner = document.getElementById('content-inner');
  var brandTitle = document.getElementById('brand-title');
  var brandSub = document.getElementById('brand-sub');
  var sidebarFooter = document.getElementById('sidebar-footer');
  var langLabel = document.getElementById('lang-label');

  var code = FALLBACK;
  try {
    var stored = localStorage.getItem('fs-manual-lang');
    if (stored && DATA[stored]) code = stored;
  } catch (e) {}
  try {
    var req = new URLSearchParams(location.search).get('lang');
    if (req && DATA[req]) code = req;
  } catch (e) {}

  var pageOrder = (DATA[FALLBACK] && DATA[FALLBACK].pageOrder) ||
                  ['overview', 'quickstart', 'reference', 'safety'];
  var current = pageOrder[0] || 'overview';

  function buildLanguages() {
    langGrid.innerHTML = CODES.map(function (c) {
      var label = DATA[c].name && DATA[c].name !== c ? DATA[c].name + ' (' + c + ')' : c;
      return '<button type="button" data-lang="' + esc(c) + '" class="lang-btn' + (c === code ? ' active' : '') + '" role="menuitem">' + esc(label) + '</button>';
    }).join('');
    langGrid.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.dataset.lang);
        closeLangMenu();
      });
    });
  }

  function setLanguage(newCode) {
    if (!DATA[newCode]) return;
    code = newCode;
    try { localStorage.setItem('fs-manual-lang', code); } catch (e) {}
    buildLanguages();
    buildNav();
    render();
  }

  function closeLangMenu() {
    if (langMenu) langMenu.hidden = true;
    if (langToggle) {
      langToggle.setAttribute('aria-expanded', 'false');
      langToggle.classList.remove('active');
    }
  }

  function toggleLangMenu() {
    if (langMenu.hidden) {
      buildLanguages();
      langMenu.hidden = false;
      if (langToggle) {
        langToggle.setAttribute('aria-expanded', 'true');
        langToggle.classList.add('active');
      }
    } else {
      closeLangMenu();
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', toggleLangMenu);
  }
  document.addEventListener('click', function (e) {
    if (langMenu && !langMenu.hidden && langToggle && !langToggle.contains(e.target) && !langMenu.contains(e.target)) {
      closeLangMenu();
    }
  });

  function buildNav() {
    var data = t(code);
    var labels = data.nav || [];
    nav.innerHTML = '<div class="group">' + esc(data.name || code) + '</div>';
    pageOrder.forEach(function (id, i) {
      nav.innerHTML += '<button type="button" data-page="' + id + '" class="' + (id === current ? 'active' : '') + '">' + esc(labels[i] || id) + '</button>';
    });
    nav.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        current = btn.dataset.page;
        buildNav();
        render();
        content.scrollTop = 0;
        try { history.replaceState(null, '', '#' + current); } catch (e) {}
      });
    });
  }

  function render() {
    var data = t(code);
    var meta = data.meta || {};
    brandTitle.textContent = meta.brand || 'FullSearch';
    brandSub.textContent = meta.subtitle || 'User Manual';
    var ui = data.ui || {};
    var langLabelText = ui.langLabel || 'Language';
    var navLabelText = ui.navLabel || 'Manual navigation';
    langLabel.textContent = langLabelText;
    if (langGrid) langGrid.setAttribute('aria-label', langLabelText);
    if (langToggle) {
      langToggle.textContent = (data.name && data.name !== code) ? data.name + ' (' + code + ')' : code;
      langToggle.setAttribute('aria-label', langLabelText);
    }
    if (nav) nav.setAttribute('aria-label', navLabelText);
    var page = (data.pages && data.pages[current]) || { sections: [] };
    contentInner.innerHTML = renderPage(page);
    document.title = (page.meta && page.meta.title ? page.meta.title + ' · ' : '') + (meta.brand || 'FullSearch');
    if (sidebarFooter) {
      var contact = (data.contact) ? data.contact : '';
      sidebarFooter.innerHTML = contact ? ('<div class="contact">' + esc(contact) + '</div>') : '';
    }
    applyDirection(code);
  }

  window.addEventListener('hashchange', function () {
    var id = location.hash.replace(/^#/, '');
    if (id && id !== current && pageOrder.indexOf(id) !== -1) {
      current = id;
      buildNav();
      render();
      content.scrollTop = 0;
    }
  });

  // Deep-link initial hash
  var init = location.hash.replace(/^#/, '');
  if (init && pageOrder.indexOf(init) !== -1) current = init;

  buildLanguages();
  buildNav();
  render();
})();
