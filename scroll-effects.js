/* ==========================================================================
   Scroll-Driven Animations
   - Stamp sticker-apply reveal in Selected Work
   - Delhi auto-rickshaw entrance in About
   - Sticky horizontal Delhi Metro train & card fan progression in Skills
   - Rolling corrugated shop shutter reveal in Partner CTA
   ========================================================================== */

export function initScrollEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Selected Work Stamps reveal
  const stamps = document.querySelectorAll('.work-band__stamps .project-stamp');
  if (stamps.length) {
    const stampObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stamps.forEach((s) => s.classList.add('is-animated'));
            stampObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    stampObs.observe(stamps[0].parentElement);
  }

  // 2. Partner Rolling Shutter reveal
  const shutter = document.querySelector('.shutter');
  if (shutter && !prefersReduced) {
    const shutterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            shutter.classList.add('is-open');
            shutterObs.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    shutterObs.observe(shutter.parentElement);
  } else if (shutter && prefersReduced) {
    shutter.remove();
  }

  // 3. Auto-rickshaw subtle drive in About section
  const auto = document.querySelector('.about__auto');
  if (auto && !prefersReduced) {
    const autoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          auto.classList.toggle('is-entering', !entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    autoObs.observe(auto.parentElement);
  }

  // 4. Sticky horizontal Delhi Metro glide + card shift
  const skillsSection = document.querySelector('.skills');
  const metro = document.querySelector('.skills__metro');
  const cardsTrack = document.querySelector('.skills__cards-track');

  if (!skillsSection || !metro || prefersReduced) return;

  let ticking = false;
  const updateMetro = () => {
    ticking = false;
    if (window.innerWidth <= 860) return;

    const rect = skillsSection.getBoundingClientRect();
    const scrollable = Math.max(1, skillsSection.offsetHeight - window.innerHeight + 68);
    const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

    // Metro glides smoothly from left side across the rail to right side while keeping baseline pinned
    const metroX = -12 + progress * 34;
    metro.style.transform = `translate3d(${metroX.toFixed(2)}%, 0, 0)`;

    if (cardsTrack) {
      const cardShift = (0.5 - progress) * 90;
      cardsTrack.style.transform = `translate3d(${cardShift.toFixed(1)}px, 0, 0)`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateMetro);
      }
    },
    { passive: true }
  );

  updateMetro();
}
