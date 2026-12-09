/* Digit rain behind the whole of index.html and de/index.html, drawn like the
   rain on the Arch ricing board (app/view.py, rainpaint). The board's own
   settings (numerals, columns, fall speed, digit size, opacity, position X/Y,
   coverage, trail length) plus a wind angle pick new values on their own every
   few seconds and glide there slowly, so the rain keeps changing shape
   without jumping. The rain never thins out to almost nothing. The heads of
   the drops are shared as window.rainHeads so hero-art.js can light up the
   Arch letters they fall through. */
(function () {
  var canvas = document.getElementById('rain');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASTERN = '٠١٢٣٤٥٦٧٨٩';
  var cur = {};
  var to = {};
  var numerals = 2; // 0 Western, 1 Arabic, 2 mixed, as on the board
  var phase = 0;
  var last = 0;
  var next = 0;
  var heads = window.rainHeads = []; // [x, y] in viewport pixels
  var color, tip, boost, w, h;

  // Lilac on the dark theme, antique gold on the light one, a bit stronger on white.
  function paint() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    color = dark ? '160,130,215' : '105,76,32';
    tip = dark ? '228,214,252' : '60,42,14';
    boost = dark ? 1 : 1.35;
  }

  function between(a, b) {
    return a + Math.random() * (b - a);
  }

  // Mostly a calm random mix; now and then a storm over the whole page.
  function pick(now) {
    if (Math.random() < 0.2) {
      to = { density: between(5, 6.5), speed: between(5, 7), size: between(12, 15), alpha: 0.55, x: 50, y: 50, cover: 100, trail: between(22, 30), angle: between(-0.3, 0.3) };
    } else {
      to = { density: between(2.5, 5), speed: between(1, 4), size: between(11, 16), alpha: between(0.35, 0.5), x: between(0, 100), y: between(0, 100), cover: between(85, 100), trail: between(10, 26), angle: between(-0.3, 0.3) };
    }
    numerals = Math.floor(Math.random() * 3);
    next = now + between(10000, 18000);
  }

  function layout() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(now) {
    var dt = Math.min(64, now - last);
    last = now;
    if (now > next) pick(now);
    var ease = 1 - Math.pow(0.995, dt / 16); // about four seconds to settle
    for (var key in to) cur[key] += (to[key] - cur[key]) * ease;
    phase += dt / 1000 * (11 + cur.speed * 12);

    var fw = w * cur.cover / 100;
    var fh = h * cur.cover / 100;
    var tan = Math.tan(cur.angle);
    var span = fw + fh * Math.abs(tan); // slanted columns need to start beyond the edges
    var size = cur.size;
    var cols = Math.max(1, Math.round(cur.density * fw / 100));
    var trail = Math.round(cur.trail);
    var alpha = Math.min(0.85, cur.alpha * boost);
    var tx = (w - fw) * cur.x / 100;
    var ty = (h - fh) * cur.y / 100;
    heads.length = 0;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.beginPath();
    ctx.rect(0, 0, fw, fh);
    ctx.clip();
    ctx.font = size.toFixed(1) + 'px "IBM Plex Mono", monospace';
    for (var j = 0; j < cols; j++) {
      var head = (phase * (0.75 + (j * 19 % 37) / 52) + j * 113) % (fh + size * trail);
      var x = (j + 0.3) * span / cols - (span - fw) / 2;
      for (var k = 0; k < trail; k++) {
        var y = head - k * size * 1.15;
        if (y < -size || y > fh + size) continue;
        var digit = (j * 17 + k * 7 + Math.floor(phase / 40)) % 10;
        var arabic = numerals === 1 || (numerals === 2 && (j + k) % 2);
        ctx.fillStyle = 'rgba(' + (k ? color : tip) + ',' + alpha * Math.pow(1 - k / (trail + 1), 1.4) + ')';
        var dx = x + (y - fh / 2) * tan;
        if (!k) heads.push([tx + dx, ty + y]);
        ctx.fillText(arabic ? EASTERN[digit] : String(digit), dx, y);
      }
    }
    ctx.restore();
  }

  function frame(now) {
    draw(now);
    if (!still) requestAnimationFrame(frame);
  }

  addEventListener('resize', function () { layout(); draw(last); });
  document.addEventListener('v4:theme', function () { paint(); draw(last); });
  paint();
  layout();
  pick(0);
  for (var key in to) cur[key] = to[key];
  requestAnimationFrame(frame);
})();
