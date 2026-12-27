/* ==========================================================================
   Private Case Study Password Gate Component
   ========================================================================== */

export function initLockGate() {
  const form = document.querySelector('.lock-form');
  const input = document.querySelector('.lock-form__input');
  const toggleBtn = document.querySelector('.lock-form__toggle');
  const status = document.querySelector('.lock-form__status');

  if (!form || !input || !toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggleBtn.textContent = isPassword ? 'Hide' : 'Show';
    toggleBtn.setAttribute('aria-pressed', String(isPassword));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) {
      status.textContent = 'Please enter the password shared with you.';
      input.focus();
      return;
    }
    status.textContent = 'That password does not match this private case study. Request access by email below.';
    input.select();
  });
}
