/* =============================================================================
   project.js — Project case-study renderer (project.html)

   Same structure as the reference layout:
     title, subtitle, hero, info box (Role / When / Focus / Tools as pills),
     "Overview:" (serif lead, centered bold-italic question),
     then one heading + text per section, with images placed after the
     section named in their `after` field.
   ============================================================================= */

(function () {
  var article = document.getElementById('projectArticle');
  if (!article || typeof PROJECTS === 'undefined') return;

  function getParam (name) { return new URLSearchParams(window.location.search).get(name); }
  function esc (str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function inline (str) { return esc(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function paras (list) { return (list || []).map(function (t) { return '<p>' + inline(t) + '</p>'; }).join(''); }
  function pad (n) { return (n < 10 ? '0' : '') + n; }

  function media (img, title) {
    var cap = img.caption ? '<figcaption class="cs-caption">' + esc(img.caption) + '</figcaption>' : '';
    var el;
    if (img.type === 'video' || /\.(mp4|webm|mov)$/i.test(img.src)) {
      var poster = img.poster ? ' poster="' + img.poster + '"' : '';
      el = img.controls
        ? '<video src="' + img.src + '"' + poster + ' controls playsinline preload="metadata"></video>'
        : '<video src="' + img.src + '"' + poster + ' autoplay muted loop playsinline preload="metadata"></video>';
    } else {
      el = '<img src="' + img.src + '" alt="' + esc(img.alt || title) + '" loading="lazy" />';
    }
    return '<figure class="cs-media">' + el + cap + '</figure>';
  }

  function mediaGroup (imgs, title) {
    var out = '', row = [];
    function flush () { if (row.length) { out += '<div class="cs-media-row">' + row.join('') + '</div>'; row = []; } }
    imgs.forEach(function (img) {
      if (img.half) { row.push(media(img, title)); if (row.length === 2) flush(); }
      else { flush(); out += media(img, title); }
    });
    flush();
    return out;
  }

  var p = PROJECTS.find(function (x) { return x.id === getParam('id'); });
  if (!p) { article.innerHTML = '<p class="cs-missing">Project not found.</p>'; return; }
  document.title = p.title + ' — Radhika Malpani';

  var imgs = (p.images && p.images.length) ? p.images.slice() : [{ src: p.coverImage }];
  var hero = imgs.shift();
  var placed = {}, tail = [];
  imgs.forEach(function (img) {
    if (img.after) (placed[img.after] = placed[img.after] || []).push(img);
    else tail.push(img);
  });

  // ── Info box ──────────────────────────────────────────────────────────────
  var meta = [['Role', p.role], ['When', p.year], ['Focus', p.focus], ['Tools', p.tools]]
    .filter(function (r) { return r[1]; })
    .map(function (r) {
      var val = r[0] === 'Tools'
        ? '<div class="meta-pills">' + r[1].split(',').map(function (t) {
            return '<span class="meta-pill">' + esc(t.trim()) + '</span>';
          }).join('') + '</div>'
        : '<div class="meta-text">' + esc(r[1]) + '</div>';
      return '<div class="meta-item"><div class="meta-label">' + r[0] + '</div>' + val + '</div>';
    }).join('');

  var links = (p.links || []).map(function (l) {
    return '<a class="cs-link" href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.text) + ' ↗</a>';
  }).join('');

  var html = [
    '<h1 class="cs-title">' + esc(p.title) + '</h1>',
    p.tagline ? '<p class="cs-subtitle">' + esc(p.tagline) + '</p>' : '',
    '<div class="cs-hero">' + media(hero, p.title) + '</div>',
    '<div class="project-meta-card">' + meta + '</div>',
    links ? '<div class="cs-links">' + links + '</div>' : ''
  ];

  function section (heading, inner) {
    var out = '<section class="cs-section"><h2 class="cs-h2">' + esc(heading) + '</h2>' +
              '<div class="cs-body">' + inner + '</div></section>';
    if (placed[heading]) out += mediaGroup(placed[heading], p.title);
    return out;
  }

  // ── Overview ──────────────────────────────────────────────────────────────
  var ov = '<div class="cs-lead">' + paras(p.overview || p.description) + '</div>';
  if (p.question) ov += '<p class="cs-question">' + esc(p.question) + '</p>';
  html.push(section('Overview:', ov));
  if (placed['Overview']) html.push(mediaGroup(placed['Overview'], p.title));

  // ── Sections ──────────────────────────────────────────────────────────────
  (p.sections || []).forEach(function (s) {
    var inner = '';
    if (s.title) inner += '<p class="cs-sub"><strong>' + esc(s.title) + ':</strong></p>';
    inner += paras(s.body);
    if (s.list) inner += '<ul class="cs-list">' + s.list.map(function (li) { return '<li>' + inline(li) + '</li>'; }).join('') + '</ul>';
    if (s.numbered) {
      if (s.intro) inner += '<p class="cs-intro">' + inline(s.intro) + '</p>';
      inner += '<ol class="cs-numbered">' + s.numbered.map(function (li, i) {
        return '<li><span class="n">' + pad(i + 1) + '.</span><span>' + inline(li) + '</span></li>';
      }).join('') + '</ol>';
    }
    if (s.scale) {
      inner += '<div class="cs-scale" style="grid-template-columns:repeat(' + s.scale.zones.length + ',1fr)">' +
        s.scale.zones.map(function (z, i) {
          return '<div class="cs-scale-seg t' + (z.tone != null ? z.tone : i) + '">' +
                 '<div class="meta-label">' + esc(z.range) + '</div>' +
                 '<div class="cs-scale-title">' + esc(z.title) + '</div>' +
                 '<div class="cs-scale-text">' + esc(z.text) + '</div></div>';
        }).join('') + '</div>';
    }
    if (s.facts) {
      inner += '<div class="cs-facts">' + s.facts.map(function (f) {
        return '<div class="cs-fact"><div class="cs-fact-num">' + esc(f.num) + '</div><div class="cs-fact-text">' + esc(f.text) + '</div></div>';
      }).join('') + '</div>';
    }
    if (s.steps) {
      inner += '<ol class="cs-steps">' + s.steps.map(function (st, i) {
        return '<li class="cs-step"><div class="meta-label">' + pad(i + 1) + '</div>' +
               '<div class="cs-step-title">' + esc(st.title) + '</div>' +
               '<div class="cs-step-text">' + esc(st.text) + '</div></li>';
      }).join('') + '</ol>';
    }
    if (s.table) {             // { head: [...], rows: [[...], ...] }  first column = row label
      inner += '<div class="cs-table-wrap"><table class="cs-table"><thead><tr>' +
        s.table.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + s.table.rows.map(function (r) {
          return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<th scope="row">') + inline(c) + (i ? '</td>' : '</th>'); }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    if (s.cards) {             // [{ title, text }]  plain cards, no arrows
      inner += '<div class="cs-cards">' + s.cards.map(function (c) {
        return '<div class="cs-card"><div class="cs-step-title">' + esc(c.title) + '</div>' +
               (c.text ? '<div class="cs-step-text">' + esc(c.text) + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }
    if (s.note) inner += '<p class="cs-note">' + inline(s.note) + '</p>';
    html.push(section(s.heading, inner));
  });

  if (tail.length) html.push(mediaGroup(tail, p.title));
  article.innerHTML = html.join('\n');
})();
