(() => {
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('ribbon-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  document.addEventListener('click', (e) => {
    document.querySelectorAll('.contact-popover[open]').forEach((pop) => {
      if (!pop.contains(e.target)) {
        pop.removeAttribute('open');
      }
    });
  });
})();
