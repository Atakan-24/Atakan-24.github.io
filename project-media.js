// All clips play muted and looped while on screen. A clip the visitor pauses stays
// paused until they press play again; unmuting one clip mutes the others.
(function () {
  var videos = document.querySelectorAll('video');
  var onScreen = new Set();
  var pausedByVisitor = new Set();
  videos.forEach(function (video) {
    video.muted = true;
    video.loop = true;
    video.addEventListener('play', function () { pausedByVisitor.delete(video); });
    video.addEventListener('pause', function () { if (onScreen.has(video)) pausedByVisitor.add(video); });
    video.addEventListener('volumechange', function () {
      if (video.muted) return;
      videos.forEach(function (other) { if (other !== video) other.muted = true; });
    });
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var video = e.target;
      if (!e.isIntersecting) {
        onScreen.delete(video);
        video.pause();
      } else {
        onScreen.add(video);
        if (!pausedByVisitor.has(video)) video.play().catch(function () {});
      }
    });
  }, { threshold: 0.5 });
  videos.forEach(function (video) { io.observe(video); });
})();

document.querySelectorAll('.ba__row').forEach(function (row) {
  var strip = row.querySelector('.ba__strip');
  row.querySelectorAll('.ba__nav').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dir = btn.classList.contains('ba__nav--next') ? 1 : -1;
      strip.scrollBy({ left: dir * strip.clientWidth * 0.72, behavior: 'smooth' });
    });
  });
});

// Gentle autoplay for the before/after pairs: the before and the after strip of one
// pair step to their next screenshot together and both start over once either one
// reaches its last screenshot.
// Only one pair at a time, only while visible; a pair stops once the visitor swipes
// one of its strips sideways. Scrolling the page past a strip does not count.
(function () {
  var pairs = Array.prototype.slice.call(document.querySelectorAll('.ba'));
  if (!pairs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var visible = new Set(), stopped = new Set(), hovered = null, busy = false;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
  }, { threshold: 0.3 });
  function glide(s, to, done) {
    var from = s.scrollLeft, start = performance.now(), ms = 1800;
    s.style.scrollSnapType = 'none';
    (function step(now) {
      var t = Math.min((now - start) / ms, 1);
      s.scrollLeft = from + (to - from) * (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) return requestAnimationFrame(step);
      s.style.scrollSnapType = '';
      done();
    })(start);
  }
  // The next screenshot's position, or null after the last one.
  function nextLeft(s) {
    var next = Array.prototype.find.call(s.children, function (img) { return img.offsetLeft - s.offsetLeft > s.scrollLeft + 5; });
    var atEnd = s.scrollLeft + s.clientWidth >= s.scrollWidth - 5;
    return next && !atEnd ? next.offsetLeft - s.offsetLeft : null;
  }
  pairs.forEach(function (pair) {
    io.observe(pair);
    pair.querySelectorAll('.ba__strip').forEach(function (s) {
      var x0, y0;
      s.addEventListener('keydown', function () { stopped.add(pair); });
      s.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stopped.add(pair); }, { passive: true });
      s.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') stopped.add(pair); });
      s.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      s.addEventListener('touchmove', function (e) {
        if (Math.abs(e.touches[0].clientX - x0) > Math.abs(e.touches[0].clientY - y0)) stopped.add(pair);
      }, { passive: true });
      s.parentNode.addEventListener('click', function (e) { if (e.target.closest('.ba__nav')) stopped.add(pair); });
      s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hovered = pair; });
      s.addEventListener('pointerleave', function () { hovered = null; });
    });
  });
  setInterval(function () {
    var pair = pairs.find(function (x) { return visible.has(x) && !stopped.has(x); });
    if (!pair || pair === hovered || busy) return;
    var strips = Array.prototype.slice.call(pair.querySelectorAll('.ba__strip'));
    var targets = strips.map(nextLeft);
    var restart = targets.indexOf(null) >= 0; // both start over when either one is done
    var left = strips.length;
    busy = true;
    strips.forEach(function (s, i) {
      glide(s, restart ? 0 : targets[i], function () { if (--left === 0) busy = false; });
    });
  }, 4500);
})();
