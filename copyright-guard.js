/* ==========================================================================
   Copyright Notice & Casual Copy-Deterrence Guard
   Deters right-click saving, image dragging, casual text copying, and
   common save/view-source shortcuts. Keeps the Copy Email button working.
   ========================================================================== */

const NOTICE_TEXT = '© 2026 Navratri Priyadarshini · All rights reserved. Please ask before reusing.';

function ensureToast() {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  return toast;
}

let toastTimer = null;
function showNotice(msg = NOTICE_TEXT) {
  const toast = ensureToast();
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

export function initCopyrightGuard() {
  document.documentElement.classList.add('is-copy-protected');

  // Block drag-saving of images & SVG mockups
  document.addEventListener('dragstart', (e) => {
    if (e.target && (e.target.tagName === 'IMG' || e.target.closest('.case-mock-stage, .project-stamp, .hero-portrait-card, .about-photo-frame, .polaroid-frame'))) {
      e.preventDefault();
      showNotice();
    }
  });

  // Disable right-click context menu on portfolio content
  document.addEventListener('contextmenu', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault();
    showNotice();
  });

  // Intercept casual copy (allow inside inputs/textareas)
  document.addEventListener('copy', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    e.preventDefault();
    showNotice('Content is protected © 2026 Navratri Priyadarshini. Use the Copy Email button to reach out.');
  });

  // Intercept common save / source / print shortcuts
  document.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (!mod) return;
    const key = e.key.toLowerCase();
    const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);

    if (key === 's' || key === 'u' || key === 'p') {
      e.preventDefault();
      showNotice();
      return;
    }

    if (key === 'c' && !isInput) {
      e.preventDefault();
      showNotice('Use the Copy Email button to copy contact info © 2026 Navratri Priyadarshini.');
    }
  });

  // Print warning in DevTools console for respectful attribution
  if (typeof console !== 'undefined' && console.info) {
    console.info(
      '%c© 2026 Navratri Priyadarshini — All Rights Reserved\n%cDesign concepts, UI mockups, photography, and written case studies are protected.\nContact: pnavratri@gmail.com',
      'font-size:14px; font-weight:800; color:#a3194b;',
      'font-size:12px; color:#1d5a2c;'
    );
  }
}
