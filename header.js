/* ==========================================================================
   Sticky Header & Mobile Drawer Component
   ========================================================================== */

export function initHeader({ alwaysNav = false } = {}) {
  const header = document.querySelector('.topbar');
  const menuBtn = document.querySelector('.topbar__menu-btn');
  const drawer = document.querySelector('.mobile-drawer');

  if (!header) return;

  if (alwaysNav) {
    header.classList.add('is-static-nav');
  } else {
    const updateScrollState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }

  if (menuBtn && drawer) {
    const setOpen = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) setOpen(false);
    });
  }
}
