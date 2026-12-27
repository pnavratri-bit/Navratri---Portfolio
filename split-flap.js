/* ==========================================================================
   Split-Flap Departure Board Component
   Characters rapidly cycle through random glyphs when scrolled into view.
   ========================================================================== */

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/-&';

function buildFlapGroup(text, isAmber) {
  const group = document.createElement('div');
  group.className = 'flap-group';
  group.setAttribute('aria-label', text);

  [...text].forEach((char) => {
    const cell = document.createElement('span');
    cell.className = 'flap';
    if (isAmber) cell.classList.add('flap--amber');
    if (char === ' ') {
      cell.classList.add('flap--space');
      cell.textContent = ' ';
    } else {
      cell.textContent = char;
      cell.dataset.target = char;
    }
    cell.setAttribute('aria-hidden', 'true');
    group.appendChild(cell);
  });

  return group;
}

function animateBoard(container) {
  const flaps = container.querySelectorAll('.flap[data-target]');
  flaps.forEach((flap, idx) => {
    const target = flap.dataset.target;
    const totalFlips = 4 + Math.floor(Math.random() * 4);
    let step = 0;

    setTimeout(() => {
      const interval = setInterval(() => {
        step += 1;
        flap.classList.remove('is-flipping');
        void flap.offsetWidth;
        flap.classList.add('is-flipping');

        if (step >= totalFlips) {
          flap.textContent = target;
          clearInterval(interval);
        } else {
          flap.textContent = CHARSET[Math.floor(Math.random() * CHARSET.length)];
        }
      }, 45);
    }, idx * 14);
  });
}

export function initSplitFlapBoard(container, rows) {
  if (!container) return;

  const rowsHost = container.querySelector('.board__rows');
  if (!rowsHost) return;

  rowsHost.innerHTML = '';
  rows.forEach((row) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'board__row';
    rowEl.appendChild(buildFlapGroup(row.when, true));
    rowEl.appendChild(buildFlapGroup(row.where, false));
    rowsHost.appendChild(rowEl);
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let played = false;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !played) {
          played = true;
          animateBoard(container);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(container);
}
