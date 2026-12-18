(function () {
  var root = document.getElementById('articleRoot');
  var data = window.TESWAY_BLOG;
  var content = window.TESWAY_STORY_CONTENT;
  if (!root || !data || !content) return;

  var rawId = new URLSearchParams(location.search).get('id');
  var id = rawId === null ? 1 : (/^[1-9]\d*$/.test(rawId) ? Number(rawId) : 0);
  var post = data.posts[id - 1];
  var chapters = content[id - 1];
  if (!post || !chapters || !chapters.length) {
    document.title = 'Story not found | TESWAY';
    root.innerHTML = '<div class="story-error"><h1>Story not found.</h1><p>This story is unavailable or the link may have changed.</p><a href="blog.html">← Back to the journal</a></div>';
    return;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }
  function number(index) { return String(index + 1).padStart(2, '0'); }

  var related = data.posts.map(function (item, index) { return { post: item, id: index + 1 }; })
    .filter(function (item) { return item.id !== id; })
    .sort(function (a, b) { return Number(b.post.cat === post.cat) - Number(a.post.cat === post.cat); })
    .slice(0, 3);
  var shareUrl = new URL(location.href);
  shareUrl.hash = '';
  var encodedShareUrl = encodeURIComponent(shareUrl.href);

  document.title = post.title + ' | TESWAY Journal';
  document.querySelector('meta[name="description"]').setAttribute('content', post.text);
  root.innerHTML =
    '<article class="story">' +
      '<nav class="story-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="blog.html">Journal</a><span aria-hidden="true">/</span><span aria-current="page">' + escapeHtml(post.cat) + '</span></nav>' +
      '<div class="story-hero__image"><img src="' + escapeHtml(post.img) + '" alt="" fetchpriority="high" decoding="async"><span>THE TESWAY JOURNAL / ' + number(id - 1) + '</span></div>' +
      '<div class="story-layout">' +
        '<header class="story-article__header">' +
          '<p class="story-hero__meta"><b>' + escapeHtml(post.cat) + '</b><i></i>' + escapeHtml(post.date) + '<i></i>' + post.read + ' min read</p>' +
          '<h1>' + escapeHtml(post.title) + '</h1>' +
          '<div class="story-share" role="group" aria-label="Share this story"><span class="story-share__label">Share this:</span><div class="story-share__list">' +
            '<a class="story-share__link story-share__facebook" href="https://www.facebook.com/sharer/sharer.php?u=' + encodedShareUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook (opens in a new tab)" title="Share on Facebook">f</a>' +
            '<a class="story-share__link story-share__x" href="https://twitter.com/intent/tweet?url=' + encodedShareUrl + '&amp;text=' + encodeURIComponent(post.title) + '" target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in a new tab)" title="Share on X">X</a>' +
            '<button class="story-share__link story-share__instagram" type="button" aria-label="Copy link to share on Instagram" title="Copy link to share on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></button>' +
          '</div><span class="story-share__status" role="status" aria-live="polite"></span></div>' +
        '</header>' +
        '<div class="story-body">' +
          '<p class="story-preview"><b>Editorial preview.</b> This is sample article content for the journal design; details and announcements should be verified before publication.</p>' +
          '<p class="story-body__intro">' + escapeHtml(post.text) + '</p>' +
          chapters.map(function (chapter, index) {
            return '<section class="story-chapter" id="chapter-' + (index + 1) + '" aria-labelledby="chapter-title-' + (index + 1) + '">' +
              '<span class="story-chapter__number">' + number(index) + ' / ' + number(chapters.length - 1) + '</span>' +
              '<h2 id="chapter-title-' + (index + 1) + '">' + escapeHtml(chapter[0]) + '</h2><p>' + escapeHtml(chapter[1]) + '</p></section>';
          }).join('') +
        '</div>' +
        '<aside class="story-toc" aria-label="Story tools">' +
          '<div class="story-toc__area"><div class="story-toc__sticky">' +
          '<nav class="story-toc__inner" aria-label="Table of contents"><button type="button" class="story-toc__label" id="storyTocToggle" aria-controls="storyTocList" aria-expanded="true"><span>In this story</span><span>' + number(chapters.length - 1) + ' sections <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></button>' +
          '<div class="story-toc__track" id="storyTocList"><div class="story-toc__rail" aria-hidden="true"><span class="story-toc__fill"></span><span class="story-toc__marker"></span></div><ol>' + chapters.map(function (chapter, index) {
            return '<li><a href="#chapter-' + (index + 1) + '"' + (index === 0 ? ' aria-current="location"' : '') + '><span>' + number(index) + '</span>' + escapeHtml(chapter[0]) + '</a></li>';
          }).join('') + '</ol></div></nav>' +
          '<a class="story-newsletter" href="#foot">Get more stories in your inbox <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></a>' +
          '</div></div>' +
          '<div class="story-shop"><p class="story-shop__eyebrow">YOUR NEXT CHAPTER</p><p class="story-shop__title">Find your<br><em>freedom.</em></p><p class="story-shop__text">Explore e-bikes made for the road ahead.</p>' +
            '<div class="story-shop__art" aria-hidden="true"><span></span><div class="story-shop__bike"><img src="Images/hot/bike-trail.webp" alt="" loading="lazy" decoding="async"><canvas class="story-shop__canvas"></canvas></div></div>' +
            '<a class="story-shop__button hbtn" href="collection.html"><span>Shop Now</span><span class="story-shop__arrow" aria-hidden="true"><span class="story-shop__arrow-mask"><span class="story-shop__arrow-track"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span></span></a>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<div class="story-related"><div class="story-related__head"><div class="sec-head"><p class="eyebrow eyebrow--dot">Keep exploring</p><h2>More <em>stories</em></h2></div><a href="blog.html">View all stories ↗</a></div>' +
        '<div class="story-related__grid">' + related.map(function (item) {
          return '<a class="story-related__card" href="article.html?id=' + item.id + '"><div class="story-related__image"><img src="' + escapeHtml(item.post.img) + '" alt="" loading="lazy" decoding="async"></div>' +
            '<p class="story-related__meta"><b>' + escapeHtml(item.post.cat) + '</b> &nbsp; / &nbsp; ' + item.post.read + ' min read</p><h3>' + escapeHtml(item.post.title) + '</h3></a>';
        }).join('') + '</div></div>' +
    '</article>';

  var shareStatus = root.querySelector('.story-share__status');
  var instagramShare = root.querySelector('.story-share__instagram');
  function copyShareLink() {
    var input = document.createElement('textarea');
    input.value = shareUrl.href;
    input.setAttribute('readonly', '');
    input.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(input);
    input.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    input.remove();
    instagramShare.focus();
    return copied;
  }
  instagramShare.addEventListener('click', function () {
    shareStatus.textContent = '';
    function report(copied) {
      shareStatus.textContent = copied ? 'Link copied. Paste it into Instagram.' : 'Could not copy the link. Copy it from your browser address bar.';
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareUrl.href).then(function () { report(true); }, function () { report(copyShareLink()); });
    } else {
      report(copyShareLink());
    }
  });

  var shopButton = root.querySelector('.story-shop__button');
  var bikeStage = root.querySelector('.story-shop__bike');
  var bikeCanvas = root.querySelector('.story-shop__canvas');
  var bikeData = window.TESWAY_HOT && window.TESWAY_HOT.items.filter(function (item) { return item.model === 'Trail'; })[0];
  if (bikeData && window.TESWAY_HOTCV && bikeCanvas.getContext('2d')) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var bikeAngle = 0, bikeFrame = 0, bikeLastTime = 0;
    var hovering = false, keyboardFocus = false, bikeReady = false;
    var bike = window.TESWAY_HOTCV.create(bikeCanvas, bikeData, function () {
      bikeReady = true;
      resizeBike();
    });

    function resizeBike() {
      bike.resize();
      if (bikeReady && bikeCanvas.width && bikeCanvas.height) {
        bike.draw(bikeAngle);
        bikeStage.classList.add('is-ready');
      }
    }
    function animateBike(now) {
      if (bikeLastTime) bikeAngle -= Math.min(now - bikeLastTime, 50) * .006;
      bikeLastTime = now;
      bike.draw(bikeAngle);
      bikeFrame = requestAnimationFrame(animateBike);
    }
    function updateBikeAnimation() {
      var shouldAnimate = (hovering || keyboardFocus) && !reduceMotion.matches && !document.hidden;
      if (shouldAnimate && !bikeFrame) bikeFrame = requestAnimationFrame(animateBike);
      if (!shouldAnimate && bikeFrame) {
        cancelAnimationFrame(bikeFrame);
        bikeFrame = 0;
        bikeLastTime = 0;
      }
    }
    shopButton.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'touch') return;
      hovering = true;
      updateBikeAnimation();
    });
    shopButton.addEventListener('pointerleave', function () { hovering = false; updateBikeAnimation(); });
    shopButton.addEventListener('focus', function () { keyboardFocus = shopButton.matches(':focus-visible'); updateBikeAnimation(); });
    shopButton.addEventListener('blur', function () { keyboardFocus = false; updateBikeAnimation(); });
    document.addEventListener('visibilitychange', updateBikeAnimation);
    reduceMotion.addEventListener('change', updateBikeAnimation);
    if ('ResizeObserver' in window) new ResizeObserver(resizeBike).observe(bikeStage);
    else window.addEventListener('resize', resizeBike);
    resizeBike();
  }

  var sections = root.querySelectorAll('.story-chapter');
  var links = root.querySelectorAll('.story-toc__inner ol a');
  var tocToggle = document.getElementById('storyTocToggle');
  var tocList = document.getElementById('storyTocList');
  if (window.matchMedia('(max-aspect-ratio: 999/1000)').matches) {
    tocList.hidden = true;
    tocToggle.setAttribute('aria-expanded', 'false');
  }
  tocToggle.addEventListener('click', function () {
    var expanded = tocToggle.getAttribute('aria-expanded') === 'true';
    tocList.hidden = expanded;
    tocToggle.setAttribute('aria-expanded', String(!expanded));
    updateActive();
  });
  var ticking = false;
  function updateActive() {
    var active = 0;
    var threshold = window.innerHeight * .3;
    var positions = [];
    sections.forEach(function (section, index) {
      var rect = section.getBoundingClientRect();
      positions.push(rect);
      if (rect.top <= threshold) active = index;
    });
    links.forEach(function (link, index) {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    var start = positions[active].top;
    var end = active + 1 < positions.length ? positions[active + 1].top : positions[active].bottom;
    var fraction = Math.max(0, Math.min(1, (threshold - start) / Math.max(1, end - start)));
    var trackRect = tocList.getBoundingClientRect();
    var itemRect = links[active].parentElement.getBoundingClientRect();
    var progress = trackRect.height
      ? (itemRect.top - trackRect.top + itemRect.height * fraction) / trackRect.height
      : (active + fraction) / sections.length;
    tocList.style.setProperty('--toc-progress', Math.max(0, Math.min(1, progress)) * 100 + '%');
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateActive); }
  }, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();
  if (/^#chapter-\d+$/.test(location.hash)) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
  }
})();