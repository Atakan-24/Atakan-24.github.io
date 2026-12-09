/* Hero art for index.html and de/index.html: an Arch-shaped seal written in the
   names of the project cards. The pointer pushes letters aside and lights up the
   name under it; a click on a lit name scrolls to that project. The digit rain
   behind the whole page is rain.js; letters glow where its drops fall through. */
(function () {
  var canvas = document.getElementById('hero-art');
  if (!canvas) return;
  var hero = document.getElementById('hero');
  var ctx = canvas.getContext('2d');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var projects = [].map.call(document.querySelectorAll('.project-preview'), function (card) {
    return { card: card, name: card.querySelector('h3').textContent.trim().toLowerCase() };
  });
  var letters = [];
  var pointer = { x: -1e4, y: -1e4 };
  var hover = -1;
  var wide = false;
  var running = false;
  var columns = {}; // letters by grid column, to find the ones under a raindrop
  var seal, lit, base, swing, w, h, step, box;

  // Lilac on the dark theme, dark gold on white; strong enough to read the shape.
  function paint() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    seal = dark ? '206,184,246' : '90,64,26';
    lit = dark ? '255,255,255' : '28,23,16';
    base = 0.62;
    swing = 0.38; // the seal pulses clearly in both themes
  }

  // The Arch outline from the ricing board (app/view.py, arch_outline), in 0..1 units:
  // the notch on the left, the archway and both spikes at the bottom.
  var ARCH = new Path2D('M.5 .035C.475 .105 .446 .173 .405 .247L.465 .302L.393 .271C.315 .426 .17 .725 .046 .947C.18 .865 .292 .813 .374 .791C.367 .69 .411 .59 .484 .588C.577 .575 .62 .695 .611 .79C.706 .813 .83 .881 .955 .947L.767 .605L.722 .579L.759 .59C.653 .396 .56 .202 .5 .035Z');
  var probe = document.createElement('canvas').getContext('2d');

  function inSeal(u, v) {
    return probe.isPointInPath(ARCH, u, v);
  }

  function layout() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wide = w >= 900;
    var size = wide ? Math.min(h * 1.04, w * 0.52) : Math.min(w, h);
    var x0 = wide ? w * 0.98 - size : (w - size) / 2;
    var y0 = (h - size) / 2;
    box = [x0, y0, size];
    step = size / 66; // same number of letters on a phone as on a laptop
    var stream = [];
    projects.forEach(function (p, i) {
      for (var k = 0; k < p.name.length; k++) stream.push([p.name[k], i]);
      stream.push([' ', -1]);
    });
    letters = [];
    columns = {};
    for (var y = 0; y < size; y += step * 1.67) {
      for (var x = 0; x < size; x += step) {
        if (!inSeal((x + step / 2) / size, (y - step * 0.55) / size)) continue; // test the middle of the letter
        var s = stream[letters.length % stream.length];
        var letter = { x: x0 + x, y: y0 + y, ch: s[0], p: s[1], ox: 0, oy: 0, glow: 0 };
        var c = Math.round(letter.x / step);
        (columns[c] = columns[c] || []).push(letter);
        letters.push(letter);
      }
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.font = '500 ' + (step * 1.53).toFixed(1) + 'px "IBM Plex Mono", monospace';
    var r = canvas.getBoundingClientRect();
    (window.rainHeads || []).forEach(function (head) {
      var c = Math.round((head[0] - r.left) / step);
      [c, c + 1].forEach(function (i) {
        (columns[i] || []).forEach(function (l) {
          var dy = head[1] - r.top - l.y;
          if (dy > -6 && dy < 12) l.glow = 1;
        });
      });
    });
    letters.forEach(function (l) {
      var dx = l.x - pointer.x;
      var dy = l.y - pointer.y;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var push = d < 80 ? (1 - d / 80) * 22 : 0;
      l.ox += (dx / d * push - l.ox) * 0.18;
      l.oy += (dy / d * push - l.oy) * 0.18;
      var wave = base + swing * Math.sin(t * 0.0018 - (l.x + l.y) * 0.012);
      var on = l.p === hover && hover >= 0;
      var alpha = wave;
      l.glow *= 0.97; // fades into a short trail behind the drop
      if (on) ctx.fillStyle = 'rgba(' + lit + ',1)';
      else ctx.fillStyle = 'rgba(' + seal + ',' + Math.min(1, alpha + l.glow * 0.25) + ')'; // a drop only brightens a little
      ctx.fillText(l.ch, l.x + l.ox, l.y + l.oy);
    });
  }

  function frame(t) {
    draw(t);
    if (running && !still) requestAnimationFrame(frame);
  }

  function nearest(x, y) {
    var best = -1;
    var bestD = 100;
    letters.forEach(function (l) {
      var d = (l.x - x) * (l.x - x) + (l.y - y) * (l.y - y);
      if (d < bestD) { bestD = d; best = l.p; }
    });
    return best;
  }

  hero.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    hover = wide && !e.target.closest('a, button') ? nearest(pointer.x, pointer.y) : -1;
    hero.style.cursor = hover >= 0 ? 'pointer' : '';
    if (still) draw(performance.now());
  });
  hero.addEventListener('pointerleave', function () {
    pointer.x = pointer.y = -1e4;
    hover = -1;
    hero.style.cursor = '';
  });
  // A click on the seal opens the project library, on phones too.
  hero.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) return;
    var r = canvas.getBoundingClientRect();
    if (inSeal((e.clientX - r.left - box[0]) / box[2], (e.clientY - r.top - box[1]) / box[2])) location.href = '/projects/?lang=' + document.documentElement.lang;
  });

  new IntersectionObserver(function (entries) {
    var was = running;
    running = entries[0].isIntersecting;
    if (running && !was) requestAnimationFrame(frame);
  }).observe(canvas);
  addEventListener('resize', function () { layout(); draw(performance.now()); });
  document.addEventListener('v4:theme', function () { paint(); draw(performance.now()); });
  paint();
  layout();
  draw(0);
})();
