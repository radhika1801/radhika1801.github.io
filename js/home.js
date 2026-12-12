/* =============================================================================
   home.js — Project grid rendering (index.html)

   Reads the PROJECTS array from data.js and renders cards into #projectGrid.
   Card caption: TITLE: card line (uses `cardLine`, falls back to `tagline`).
   ============================================================================= */

(function () {
  var grid = document.getElementById('projectGrid');
  if (!grid || typeof PROJECTS === 'undefined') return;

  function esc (str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  grid.innerHTML = PROJECTS.map(function (p, i) {
    var line = (p.cardLine || p.tagline || '').replace(/\.$/, '');
    return [
      '<a class="project-card" href="project.html?id=' + p.id + '">',
      '  <div class="project-card-image">',
      '    <img src="' + p.coverImage + '" alt="' + esc(p.title) + '" loading="lazy" />',
      '  </div>',
      '  <div class="project-card-info">',
      '    <span class="project-card-title">' + esc(p.title) + ':</span>',
      '    <span class="project-card-line">' + esc(line) + '</span>',
      '  </div>',
      '</a>'
    ].join('\n');
  }).join('\n');
})();
