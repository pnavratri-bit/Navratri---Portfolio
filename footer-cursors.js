/* ==========================================================================
   Footer Multiplayer Cursors + Live "You" Pointer Tracker
   ========================================================================== */

const CURSOR_SVG = (fill) => `
  <svg class="mp-cursor__pointer" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 2l13 7.5-5.6 1.7L8.7 17 3 2z" fill="${fill}" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
  </svg>
`;

const TEAMMATES = [];

export function initFooterCursors(footer) {
  if (!footer) return;
  const layer = footer.querySelector('.footer-cursors');
  if (!layer) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = TEAMMATES.map((mate) => {
    const el = document.createElement('div');
    el.className = `mp-cursor ${mate.cls}`;
    el.innerHTML = `${CURSOR_SVG(mate.color)}<span class="mp-cursor__tag">${mate.label}</span>`;
    layer.appendChild(el);
    return { el, mate };
  });

  const youEl = document.createElement('div');
  youEl.className = 'mp-cursor mp-cursor--blue mp-cursor--you';
  youEl.innerHTML = `${CURSOR_SVG('#2f80ed')}<span class="mp-cursor__tag">You</span>`;
  layer.appendChild(youEl);

  const placeStatic = () => {
    const rect = footer.getBoundingClientRect();
    nodes.forEach(({ el, mate }) => {
      el.style.transform = `translate3d(${rect.width * mate.rx}px, ${rect.height * mate.ry}px, 0)`;
    });
  };

  if (prefersReduced) {
    placeStatic();
    return;
  }

  let rafId = null;
  if (nodes.length > 0) {
    const animate = (now) => {
      const rect = footer.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        nodes.forEach(({ el, mate }) => {
          const rawX = (mate.rx + Math.sin(now * mate.speed + mate.phase) * mate.ax) * rect.width;
          const rawY = (mate.ry + Math.cos(now * mate.speed * 0.8 + mate.phase) * mate.ay) * rect.height;
          const x = Math.max(12, Math.min(rect.width - 115, rawX));
          const y = Math.max(12, Math.min(rect.height - 48, rawY));
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        });
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
  }

  footer.addEventListener('pointermove', (e) => {
    const rect = footer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    footer.classList.add('has-you');
    youEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  footer.addEventListener('pointerleave', () => {
    footer.classList.remove('has-you');
  });

  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
}
