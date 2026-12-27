/* ==========================================================================
   Interactive Indian Snacks (Kulhad Chai Steam & Samosa Bite Pop)
   ========================================================================== */

export function initSnacks() {
  const chaiBtn = document.querySelector('.snack__chai');
  const samosaBtn = document.querySelector('.snack__samosa');

  if (chaiBtn) {
    let steamTimer = null;
    chaiBtn.addEventListener('click', () => {
      chaiBtn.classList.remove('is-steaming', 'is-popping');
      void chaiBtn.offsetWidth;
      chaiBtn.classList.add('is-steaming', 'is-popping');
      clearTimeout(steamTimer);
      steamTimer = setTimeout(() => {
        chaiBtn.classList.remove('is-steaming', 'is-popping');
      }, 2400);
    });
  }

  if (samosaBtn) {
    samosaBtn.addEventListener('click', () => {
      samosaBtn.classList.remove('is-popping');
      void samosaBtn.offsetWidth;
      samosaBtn.classList.add('is-popping');
    });
  }
}
