(function () {
  var data = window.TESWAY_BLOG;
  var feature = document.getElementById('journalFeature');
  var filters = document.getElementById('journalFilters');
  var grid = document.getElementById('journalGrid');
  var count = document.getElementById('journalCount');
  if (!data || !feature || !filters || !grid || !count) return;

  var featured = data.posts[0];
  feature.innerHTML =
    '<article class="journal-feature">' +
      '<div class="journal-feature__image"><img src="' + featured.img + '" alt="" fetchpriority="high">' +
        '<div class="journal-feature__lines" aria-hidden="true"></div>' +
        '<div class="journal-feature__gauge" aria-hidden="true"><span>THE LONG WAY</span><b>GO<br>FAR</b><i>TESWAY / 01</i></div>' +
        '<span class="journal-feature__caption" aria-hidden="true">MADE FOR THE WAY OUT <b>↗</b></span>' +
      '</div>' +
      '<div class="journal-feature__copy">' +
        '<div class="journal-feature__label"><span>Featured story</span><span>01 / ' + String(data.posts.length).padStart(2, '0') + '</span></div>' +
        '<p class="journal-meta"><b>' + featured.cat + '</b><span></span>' + featured.date + '<span></span>' + featured.read + ' min read</p>' +
        '<h2>' + featured.title + '</h2><p class="journal-feature__text">' + featured.text + '</p>' +
        '<div class="journal-feature__bottom"><span>Words by <b>' + data.authors[featured.cat].name + '</b></span>' +
        '<a href="#stories" class="journal-feature__link">Explore all stories <span aria-hidden="true">↗</span></a></div>' +
      '</div>' +
    '</article>';

  filters.innerHTML = data.cats.map(function (cat) {
    return '<button type="button" class="journal-filter" data-cat="' + cat + '" aria-pressed="' + (cat === 'All') + '">' + cat + '</button>';
  }).join('');

  function render(cat) {
    var posts = data.posts.map(function (post, index) { return { post: post, index: index }; })
      .filter(function (item) { return cat === 'All' || item.post.cat === cat; });
    grid.innerHTML = posts.map(function (item) {
      var post = item.post;
      return '<article class="journal-card" id="story-' + (item.index + 1) + '">' +
        '<div class="journal-card__image"><img src="' + post.img + '" alt="" loading="lazy" decoding="async"></div>' +
        '<div class="journal-card__body"><p class="journal-meta"><b>' + post.cat + '</b><span></span>' + post.date + '<span></span>' + post.read + ' min read</p>' +
        '<h3>' + post.title + '</h3><p class="journal-card__text">' + post.text + '</p>' +
        '<p class="journal-card__author">By ' + data.authors[post.cat].name + '</p></div></article>';
    }).join('');
    count.textContent = posts.length + (posts.length === 1 ? ' story' : ' stories');
    filters.querySelectorAll('button').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.cat === cat));
    });
  }

  filters.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-cat]');
    if (button) render(button.dataset.cat);
  });
  render('All');
  if (/^#story-\d+$/.test(location.hash)) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
