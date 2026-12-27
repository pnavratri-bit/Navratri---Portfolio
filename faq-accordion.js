/* ==========================================================================
   Accessible FAQ Accordion Component
   ========================================================================== */

export function initFaqAccordion(container, items) {
  if (!container) return;

  container.innerHTML = '';

  items.forEach((item, idx) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'faq__item';
    const panelId = `faq-panel-${idx + 1}`;
    const btnId = `faq-btn-${idx + 1}`;

    itemEl.innerHTML = `
      <button type="button" class="faq__trigger" id="${btnId}" aria-expanded="false" aria-controls="${panelId}">
        <span class="faq__index">${idx + 1}</span>
        <span class="faq__question">${item.question}</span>
        <span class="faq__toggle" aria-hidden="true">+</span>
      </button>
      <div class="faq__panel" id="${panelId}" role="region" aria-labelledby="${btnId}">
        <div class="faq__panel-inner">
          <div class="faq__answer">${item.answerHtml || item.answer}</div>
        </div>
      </div>
    `;

    const trigger = itemEl.querySelector('.faq__trigger');
    const toggle = itemEl.querySelector('.faq__toggle');

    trigger.addEventListener('click', () => {
      const isOpen = itemEl.classList.contains('is-open');
      // Close siblings for crisp single-open accordion feel
      container.querySelectorAll('.faq__item.is-open').forEach((other) => {
        if (other !== itemEl) {
          other.classList.remove('is-open');
          other.querySelector('.faq__trigger').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq__toggle').textContent = '+';
        }
      });

      itemEl.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      toggle.textContent = !isOpen ? '−' : '+';
    });

    container.appendChild(itemEl);
  });
}
