/* Titles on index.html and de/index.html redraw through the Redaction cuts
   (see the v4-redraft keyframes) when they scroll into view, and again on hover.
   Project titles also scramble into random letters on hover and settle back
   left to right, while the other projects dim (see .is-focus in the page CSS).
   Also used by projects/index.html for the repository list. */
(function () {
  var GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789';

  function redraw(el) {
    el.classList.remove('is-redrawn');
    void el.offsetWidth; // restart the animation
    el.classList.add('is-redrawn');
  }

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      redraw(e.target);
      seen.unobserve(e.target);
    });
  });
  document.querySelectorAll('h1, h2, h3').forEach(function (el) {
    seen.observe(el);
    el.addEventListener('mouseenter', function () { redraw(el); });
  });

  document.querySelectorAll('.project-preview h3, .cat-idx-card h4, .repo strong').forEach(function (title) {
    var card = title.closest('.project-preview, .cat-idx-card, .repo');
    var walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    var node = walker.nextNode();
    while (node && !node.nodeValue.trim()) node = walker.nextNode();
    var text = node.nodeValue;
    var timer;
    title.addEventListener('mouseenter', function () {
      var settled = 0;
      card.parentElement.classList.add('is-focus');
      card.classList.add('is-on');
      clearInterval(timer);
      timer = setInterval(function () {
        settled += text.length / 15;
        node.nodeValue = text.replace(/\S/g, function (ch, i) {
          return i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        if (settled >= text.length) clearInterval(timer);
      }, 35);
    });
    title.addEventListener('mouseleave', function () {
      card.parentElement.classList.remove('is-focus');
      card.classList.remove('is-on');
    });
  });
})();
