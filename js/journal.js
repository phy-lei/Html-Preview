(function () {
  var data = window.TESWAY_BLOG;
  var feature = document.getElementById('journalFeature');
  var filters = document.getElementById('journalFilters');
  var grid = document.getElementById('journalGrid');
  var count = document.getElementById('journalCount');
  var more = document.getElementById('journalMore');
  if (!data || !data.posts.length || !feature || !filters || !grid || !count || !more) return;

  var pageSize = 6;
  var visible = pageSize;
  var category = 'All';

  feature.innerHTML = data.posts.slice(0, 2).map(function (post, index) {
    var number = String(index + 1).padStart(2, '0');
    return '<article class="journal-feature">' +
      '<img class="journal-feature__image" src="' + post.img + '" alt="" ' + (index === 0 ? 'fetchpriority="high"' : '') + ' decoding="async">' +
      '<span class="journal-feature__index" aria-hidden="true">' + number + '</span>' +
      '<div class="journal-feature__copy">' +
        '<p class="journal-feature__eyebrow"><span>' + number + ' / FEATURED STORY</span><b>' + post.cat + '</b></p>' +
        '<h2>' + post.title + '</h2>' +
        '<div class="journal-feature__details"><p>' + post.text + '</p><div class="journal-feature__info"><span>' + post.date + ' &nbsp; / &nbsp; ' + post.read + ' MIN READ</span><a href="article.html?id=' + (index + 1) + '" class="journal-feature__link hbtn hbtn--line">Explore story <svg class="journal-button__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>' +
      '</div></article>';
  }).join('');

  var toggle = document.getElementById('journalFeatureToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = feature.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('span').textContent = open ? 'Close previews' : 'Explore stories';
    });
  }

  filters.innerHTML = data.cats.map(function (cat) {
    return '<button type="button" class="journal-filter blog__cat" data-cat="' + cat + '" aria-pressed="' + (cat === 'All') + '">' + cat + '</button>';
  }).join('');

  function render() {
    var posts = data.posts.map(function (post, index) { return { post: post, index: index }; })
      .filter(function (item) { return category === 'All' || item.post.cat === category; });
    grid.innerHTML = posts.slice(0, visible).map(function (item) {
      var post = item.post;
      return '<article class="journal-card" id="story-' + (item.index + 1) + '">' +
        '<a class="journal-card__image" href="article.html?id=' + (item.index + 1) + '" tabindex="-1" aria-hidden="true"><img src="' + post.img + '" alt="" loading="lazy" decoding="async"></a>' +
        '<div class="journal-card__body"><p class="journal-meta"><b>' + post.cat + '</b><span></span>' + post.date + '<span></span>' + post.read + ' min read</p>' +
        '<h3><a href="article.html?id=' + (item.index + 1) + '">' + post.title + '</a></h3><p class="journal-card__text">' + post.text + '</p>' +
        '<p class="journal-card__author">By ' + data.authors[post.cat].name + '</p></div></article>';
    }).join('');
    count.textContent = 'Showing ' + Math.min(visible, posts.length) + ' of ' + posts.length + (posts.length === 1 ? ' story' : ' stories');
    more.hidden = visible >= posts.length;
    filters.querySelectorAll('button').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.cat === category));
    });
  }

  filters.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-cat]');
    if (button) {
      category = button.dataset.cat;
      visible = pageSize;
      render();
    }
  });
  more.addEventListener('click', function () {
    var firstNew = grid.children.length;
    visible += pageSize;
    render();
    if (more.hidden && grid.children[firstNew]) {
      grid.children[firstNew].setAttribute('tabindex', '-1');
      grid.children[firstNew].focus({ preventScroll: true });
    }
  });

  function showLinkedStory() {
    var match = /^#story-(\d+)$/.exec(location.hash);
    if (!match) return;
    var index = Number(match[1]) - 1;
    if (index < 0 || index >= data.posts.length) return;
    category = 'All';
    visible = Math.max(pageSize, Math.ceil((index + 1) / pageSize) * pageSize);
    render();
    document.getElementById('story-' + (index + 1)).scrollIntoView();
  }
  render();
  showLinkedStory();
  window.addEventListener('hashchange', showLinkedStory);
})();
