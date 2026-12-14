// Minnie Yuan — site scripts (no dependencies)
(function () {
  // ---- Mobile navigation ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ---- "Life beyond career" gallery: arrows + lightbox ----
  var gallery = document.querySelector('.gallery');
  if (gallery) {
    var vp = gallery.querySelector('.gallery-viewport');
    var prev = gallery.querySelector('.gal-prev');
    var next = gallery.querySelector('.gal-next');
    function updateArrows() {
      var max = vp.scrollWidth - vp.clientWidth - 2;
      prev.hidden = vp.scrollLeft <= 2;
      next.hidden = vp.scrollLeft >= max;
    }
    prev.addEventListener('click', function () { vp.scrollBy({ left: -vp.clientWidth * 0.8, behavior: 'smooth' }); });
    next.addEventListener('click', function () { vp.scrollBy({ left: vp.clientWidth * 0.8, behavior: 'smooth' }); });
    vp.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();

    var imgs = Array.prototype.slice.call(gallery.querySelectorAll('img'));
    var lb = document.querySelector('.lightbox');
    var lbImg = lb.querySelector('img');
    var idx = 0;
    function show(i) { idx = (i + imgs.length) % imgs.length; lbImg.src = imgs[idx].src; lbImg.alt = imgs[idx].alt; lb.classList.add('open'); }
    function hide() { lb.classList.remove('open'); }
    imgs.forEach(function (im, i) { im.parentElement.addEventListener('click', function () { show(i); }); });
    lb.querySelector('.lb-close').addEventListener('click', hide);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // ---- Contact form ----
  // GitHub Pages can't receive form submissions, so "Send" opens the
  // visitor's email app with the message filled in, addressed to Minnie.
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var note = document.querySelector('.form-note');
      if (!f.first.value.trim() || !f.last.value.trim() || !f.email.value.trim()) {
        note.textContent = 'Please fill in the required fields.';
        return;
      }
      var subject = f.subject.value.trim() || ('Message from ' + f.first.value + ' ' + f.last.value);
      var body = f.message.value + '\n\n— ' + f.first.value + ' ' + f.last.value + ' (' + f.email.value + ')';
      window.location.href = 'mailto:' + form.getAttribute('data-to') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      note.textContent = 'Thanks for submitting! Your email app should open to send the message.';
    });
  }
})();
