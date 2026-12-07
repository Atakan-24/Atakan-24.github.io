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

// Gentle autoplay for the before/after strips: one strip at a time, only while
// visible, slow eased glide, stops once the visitor swipes a strip sideways.
// Scrolling the page past a strip does not count as touching it.
(function () {
  var strips = Array.prototype.slice.call(document.querySelectorAll('.ba__strip'));
  if (!strips.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var visible = new Set(), stopped = new Set(), hovered = null, busy = false;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
  }, { threshold: 0.5 });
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
  strips.forEach(function (s) {
    var x0, y0;
    io.observe(s);
    s.addEventListener('keydown', function () { stopped.add(s); });
    s.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stopped.add(s); }, { passive: true });
    s.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') stopped.add(s); });
    s.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    s.addEventListener('touchmove', function (e) {
      if (Math.abs(e.touches[0].clientX - x0) > Math.abs(e.touches[0].clientY - y0)) stopped.add(s);
    }, { passive: true });
    s.parentNode.addEventListener('click', function (e) { if (e.target.closest('.ba__nav')) stopped.add(s); });
    s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hovered = s; });
    s.addEventListener('pointerleave', function () { hovered = null; });
  });
  setInterval(function () {
    var s = strips.find(function (x) { return visible.has(x) && !stopped.has(x); });
    if (!s || s === hovered || busy) return;
    var next = Array.prototype.find.call(s.children, function (img) { return img.offsetLeft - s.offsetLeft > s.scrollLeft + 5; });
    if (!next) return stopped.add(s);
    busy = true;
    glide(s, next.offsetLeft - s.offsetLeft, function () {
      busy = false;
      if (s.scrollLeft + s.clientWidth >= s.scrollWidth - 5) stopped.add(s);
    });
  }, 4500);
})();
