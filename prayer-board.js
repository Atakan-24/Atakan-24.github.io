// Hidden prayer board: a click into the opening of the Arch seal (hero-art.js)
// turns the hero into a small copy of arch-linux-prayer-board. The city is
// guessed from the browser's time zone and can be changed by hand (kept in
// localStorage); "My location" asks the browser for the position. Times are
// calculated here with Diyanet angles (Fajr 18°, Isha 17°) and standard Asr.
(function () {
  var hero = document.getElementById('hero');
  if (!hero) return;
  var CITIES = [
    ['Istanbul', 41.01, 28.98, 'Europe/Istanbul'], ['Ankara', 39.93, 32.86, 'Europe/Istanbul'],
    ['Berlin', 52.52, 13.4, 'Europe/Berlin'], ['Hamburg', 53.55, 9.99, 'Europe/Berlin'],
    ['München', 48.14, 11.58, 'Europe/Berlin'], ['Köln', 50.94, 6.96, 'Europe/Berlin'],
    ['Frankfurt', 50.11, 8.68, 'Europe/Berlin'], ['Wien', 48.21, 16.37, 'Europe/Vienna'],
    ['Zürich', 47.37, 8.54, 'Europe/Zurich'], ['Amsterdam', 52.37, 4.9, 'Europe/Amsterdam'],
    ['Brüssel', 50.85, 4.35, 'Europe/Brussels'], ['Paris', 48.86, 2.35, 'Europe/Paris'],
    ['London', 51.51, -0.13, 'Europe/London'], ['Kairo', 30.04, 31.24, 'Africa/Cairo'],
    ['Mekka', 21.42, 39.83, 'Asia/Riyadh'], ['Dubai', 25.2, 55.27, 'Asia/Dubai'],
    ['New York', 40.71, -74.01, 'America/New_York'], ['Chicago', 41.88, -87.63, 'America/Chicago'],
    ['Los Angeles', 34.05, -118.24, 'America/Los_Angeles'], ['Toronto', 43.65, -79.38, 'America/Toronto']
  ];
  var NAMES = [['Fajr', 'الْفَجْر'], ['Sunrise', 'الشُّرُوق'], ['Dhuhr', 'الظُّهْر'], ['Asr', 'الْعَصْر'], ['Maghrib', 'الْمَغْرِب'], ['Isha', 'الْعِشَاء']];
  var rad = Math.PI / 180;
  var visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  var city = JSON.parse(localStorage.getItem('pb-city') || 'null') ||
    CITIES.find(function (c) { return c[3] === visitorZone; }) || CITIES[0];
  var el, timer, painted = '';

  // Hours the zone is ahead of UTC at the given moment.
  function offset(zone, date) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
      .formatToParts(date).forEach(function (part) { p[part.type] = +part.value; });
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(date / 1000) * 1000) / 36e5;
  }

  // Prayer times in local hours of the city for the given date.
  function times(y, m, d, tz) {
    var lat = city[1] * rad, lng = city[2];
    var D = Date.UTC(y, m, d) / 864e5 + 2440587.5 - lng / 360 - 2451545;
    var g = (357.529 + 0.98560028 * D) * rad;
    var q = 280.459 + 0.98564736 * D;
    var L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
    var e = (23.439 - 0.00000036 * D) * rad;
    var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / rad / 15;
    var eqt = q / 15 - ((ra % 24) + 24) % 24;
    eqt -= Math.round(eqt / 24) * 24;
    var decl = Math.asin(Math.sin(e) * Math.sin(L));
    var noon = 12 + tz - lng / 15 - eqt;
    function arc(altitude) {
      return Math.acos((Math.sin(altitude * rad) - Math.sin(decl) * Math.sin(lat)) / (Math.cos(decl) * Math.cos(lat))) / rad / 15;
    }
    var asr = Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl)))) / rad;
    return [noon - arc(-18), noon - arc(-0.833), noon + 2 / 60, noon + arc(asr), noon + arc(-0.833), noon + arc(-17)];
  }

  function two(n) { return String(n).padStart(2, '0'); }
  function clock(h) {
    if (isNaN(h)) return '--:--'; // no true night far north in summer
    var mins = Math.round(h * 60);
    return two(Math.floor(mins / 60) % 24) + ':' + two(mins % 60);
  }
  function arabic(text) { return text.replace(/\d/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[c]; }); }

  // Big numerals made of small code digits, like the board's dimmed times.
  function code(canvas, text) {
    var px = parseFloat(getComputedStyle(canvas).fontSize);
    var dpr = Math.min(devicePixelRatio || 1, 2);
    var ctx = canvas.getContext('2d');
    var font = '700 ' + px + 'px "IBM Plex Mono", monospace';
    ctx.font = font;
    var w = Math.ceil(ctx.measureText(text).width), h = Math.ceil(px * 1.05);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = font;
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = px * 0.05; // thicker strokes so the numeral stays readable as a grid of digits
    ctx.fillText(text, 0, h);
    ctx.strokeText(text, 0, h);
    var mask = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var cell = 4.5; // fixed size: smaller digits blur, bigger ones break up large numerals
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.globalAlpha = 0.45; // a faint solid numeral underneath keeps it readable on any screen
    ctx.fillText(text, 0, h);
    ctx.globalAlpha = 1;
    ctx.font = '500 ' + cell * 1.25 + 'px "IBM Plex Mono", monospace';
    for (var y = cell; y < h; y += cell * 1.2) {
      for (var x = 0; x < w; x += cell * 0.8) {
        if (mask[(Math.round((y - cell / 2) * dpr) * canvas.width + Math.round((x + cell / 3) * dpr)) * 4 + 3] > 128) ctx.fillText((x * 7 + y * 3) % 10 | 0, x, y);
      }
    }
  }

  function tick() {
    var zone = city[3];
    var tz = offset(zone, new Date());
    var now = new Date(Date.now() + tz * 36e5); // the city's wall clock in UTC fields
    var y = now.getUTCFullYear(), m = now.getUTCMonth(), d = now.getUTCDate();
    var hours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
    var today = times(y, m, d, tz);
    var next = today.findIndex(function (t, i) { return i !== 1 && t > hours; });
    var target = next >= 0 ? today[next] : times(y, m, d + 1, tz)[0] + 24;
    var left = Math.max(0, Math.round((target - hours) * 3600));
    var countdown = two(Math.floor(left / 3600)) + ':' + two(Math.floor(left / 60) % 60) + ':' + two(left % 60);
    el.querySelector('.pb-left-ar').textContent = arabic(countdown);
    el.querySelector('.pb-left').textContent = countdown;
    var minute = city[0] + now.toISOString().slice(0, 16);
    if (minute === painted) return; // the rest only changes once a minute
    painted = minute;
    el.querySelector('.pb-date').textContent = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(now);
    el.querySelector('.pb-hijri').textContent = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(now).replace(' AH', '');
    code(el.querySelector('.pb-now'), two(now.getUTCHours()) + ':' + two(now.getUTCMinutes()));
    var list = el.querySelector('.pb-times');
    list.innerHTML = today.map(function (t, i) {
      var on = i === (next >= 0 ? next : 0);
      return '<li' + (on ? ' class="is-next"' : '') + '><span>' + (on ? NAMES[i][0] : NAMES[i][1]) + '</span>' + (on ? '<b>' + clock(t) + '</b>' : '<canvas></canvas>') + '</li>';
    }).join('');
    list.querySelectorAll('canvas').forEach(function (canvas, k) {
      code(canvas, clock(today.filter(function (t, i) { return i !== (next >= 0 ? next : 0); })[k]));
    });
  }

  function choose(value) {
    if (value === 'here') {
      navigator.geolocation.getCurrentPosition(function (pos) {
        city = [document.documentElement.lang === 'de' ? 'Mein Standort' : 'My location', pos.coords.latitude, pos.coords.longitude, visitorZone];
        save();
      });
      return;
    }
    city = CITIES[value];
    save();
  }
  function save() {
    localStorage.setItem('pb-city', JSON.stringify(city));
    painted = '';
    fillCities();
    tick();
  }
  function fillCities() {
    var known = CITIES.findIndex(function (c) { return c[0] === city[0]; });
    var select = el.querySelector('.pb-city');
    select.innerHTML = (known < 0 ? '<option selected>' + city[0] + '</option>' : '') +
      CITIES.map(function (c, i) { return '<option value="' + i + '"' + (i === known ? ' selected' : '') + '>' + c[0] + '</option>'; }).join('') +
      '<option value="here">' + (document.documentElement.lang === 'de' ? '📍 Mein Standort' : '📍 My location') + '</option>';
  }

  function open() {
    el = document.createElement('div');
    el.className = 'pb';
    el.innerHTML = '<header><select class="pb-city" aria-label="City"></select><span class="pb-date"></span><span class="pb-hijri"></span><button type="button" class="pb-close" aria-label="Close">×</button></header>' +
      '<div class="pb-side"><p>Left <span lang="ar">الْمُتَبَقِّي</span></p><p class="pb-left-ar" lang="ar"></p><p class="pb-left"></p><p>Time <span lang="ar">الْوَقْت</span></p><canvas class="pb-now"></canvas></div>' +
      '<ol class="pb-times"></ol>';
    el.querySelector('.pb-close').addEventListener('click', function () { document.dispatchEvent(new Event('v4:board-close')); });
    el.querySelector('.pb-city').addEventListener('change', function (e) { choose(e.target.value); });
    hero.querySelector('.v4-hero').appendChild(el);
    fillCities();
    painted = '';
    tick();
    timer = setInterval(tick, 1000);
  }

  document.addEventListener('v4:board', function () {
    if (!hero.classList.contains('is-board')) { clearInterval(timer); el.remove(); return; }
    open();
  });
})();
