/* ==========================================================================
   3D Flippable Toolkit Stamp Cards
   ========================================================================== */

export function initToolkitFlip(container, cards) {
  if (!container) return;

  container.innerHTML = '';

  cards.forEach((card) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-flip';
    btn.style.setProperty('--tool-tilt', card.tilt);
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `${card.name}. Click to flip for details.`);

    const iconsHtml = card.icons
      .map((src) => `<img src="${src}" alt="" class="tool-flip__icon" loading="lazy" />`)
      .join('');

    btn.innerHTML = `
      <div class="tool-flip__inner">
        <div class="tool-flip__face tool-flip__front stamp-frame">
          <div class="tool-flip__border">
            <div class="tool-flip__icons">${iconsHtml}</div>
            <div>
              <div class="tool-flip__name">${card.name}</div>
              <span class="tool-flip__pill">${card.pill}</span>
            </div>
          </div>
        </div>
        <div class="tool-flip__face tool-flip__back tool-flip__back--${card.backTheme} stamp-frame">
          <div class="tool-flip__back-title">${card.backTitle}</div>
          <p class="tool-flip__back-text">${card.backText}</p>
        </div>
      </div>
    `;

    btn.addEventListener('click', () => {
      const next = !btn.classList.contains('is-flipped');
      btn.classList.toggle('is-flipped', next);
      btn.setAttribute('aria-pressed', String(next));
    });

    container.appendChild(btn);
  });
}
