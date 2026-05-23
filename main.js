/* ============================================================
   LaundryGo — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const navLinks = document.querySelectorAll('.nav-links a');

  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Active nav link on click ── */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  /* ── Active nav link on scroll (highlight whichever section is in view) ── */
  const sections = ['home', 'features', 'how-it-works'].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);

  function onScroll() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.getBoundingClientRect().top;
      if (top <= 95) current = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href').replace('#', '');
      if (href === current) link.classList.add('active');
    });
    // Default to Home when at very top
    if (!current && navLinks[0]) navLinks[0].classList.add('active');
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // run once on load

  /* ── Store icon replacement helper ── */
  window.replaceStoreIcon = function (iconId, imgSrc) {
    const el = document.getElementById(iconId);
    if (!el) return;
    el.innerHTML = '<img src="' + imgSrc + '" alt="Store icon">';
  };

});