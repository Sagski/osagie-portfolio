(function () {
  'use strict';
  var holder = document.getElementById('portfolio-single-holder');
  var grid = document.querySelector('.portfolio-wrapper');
  var section = document.getElementById('work-section');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var opener = null;

  function toTop() {
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 50, behavior: reduced.matches ? 'auto' : 'smooth' });
  }
  function fade(el, from, to) {
    if (!reduced.matches) el.animate([from, to], { duration: 400, easing: 'ease-out' });
  }

  function close() {
    if (!holder.firstChild) return;
    holder.replaceChildren();
    grid.hidden = false;
    fade(grid, { opacity: 0 }, { opacity: 1 });
    toTop();
    if (opener) opener.focus({ preventScroll: true });
  }

  function open(card) {
    var tpl = document.getElementById('case-' + card.dataset.case);
    var view = document.createElement('div');
    view.className = 'portfolio-single-inner is-open';
    view.innerHTML = '<button type="button" class="unslate_co--close-portfolio d-flex align-items-center" aria-label="Back to Work">' +
      '<span class="close-portfolio-label" aria-hidden="true">Back to Work</span><span class="icon-close2 wrap-icon-close" aria-hidden="true"></span></button>';
    view.appendChild(tpl.content.cloneNode(true));
    view.querySelector('button').addEventListener('click', close);
    opener = card;
    grid.hidden = true;
    holder.replaceChildren(view);
    fade(view, { opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' });
    toTop();
    view.querySelector('h2').focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-case]').forEach(function (card) {
    card.addEventListener('click', function (e) { e.preventDefault(); open(card); });
    card.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); open(card); } });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });


  // No nav item stays highlighted while the hero is on screen.
  window.addEventListener('scroll', function () {
    if (window.scrollY < window.innerHeight / 2) {
      document.querySelectorAll('.pill .nav-link.active').forEach(function (a) { a.classList.remove('active'); });
    }
  }, { passive: true });
})();
