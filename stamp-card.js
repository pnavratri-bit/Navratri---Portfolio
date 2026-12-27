/* ==========================================================================
   Reusable Project Stamp Card Renderer
   ========================================================================== */

export function createStampCard(project, { index = 0 } = {}) {
  const wrap = document.createElement('a');
  wrap.href = project.href;
  wrap.className = `stamp-shadow-wrap project-stamp${project.featured ? ' project-stamp--featured' : ''}`;
  wrap.style.setProperty('--stamp-tilt', project.tilt || '0deg');
  wrap.style.animationDelay = `${index * 90}ms`;
  wrap.setAttribute('aria-label', `${project.title} — ${project.metric}, ${project.meta}`);

  const frame = document.createElement('div');
  frame.className = 'stamp-frame';

  const inner = document.createElement('div');
  inner.className = `project-stamp__inner project-stamp__inner--${project.theme}`;

  const visualContent = project.id === 'motion'
    ? `<svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true" style="animation: star-float 3.2s ease-in-out infinite; filter: drop-shadow(0 8px 12px rgba(0,0,0,0.25));">
         <path d="M60 12l13.2 28.4 31.2 3.8-23 21.4 6.2 30.8L60 80.8 32.4 96.4l6.2-30.8-23-21.4 31.2-3.8z" fill="#ffb627" stroke="#ffd970" stroke-width="3" stroke-linejoin="round"/>
         <path d="M46 58c3-4 7-4 10 0M64 58c3-4 7-4 10 0" stroke="#7a2c0e" stroke-width="3.5" stroke-linecap="round" fill="none"/>
         <path d="M52 68c4 5 12 5 16 0" stroke="#7a2c0e" stroke-width="3.5" stroke-linecap="round" fill="none"/>
         <path d="M96 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffc60b"/>
       </svg>`
    : `<div class="project-stamp__art" style="background:${project.fallbackGradient}; display:flex; align-items:center; justify-content:center; padding:12px; position:relative; overflow:hidden;">
         <img src="${project.image}" alt="" loading="lazy" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:1;" onerror="this.style.display='none'" />
       </div>`;

  inner.innerHTML = `
    <h3 class="project-stamp__title">${project.title}</h3>
    <div class="project-stamp__visual">${visualContent}</div>
    <div class="project-stamp__metric">${project.metric}</div>
    <div class="project-stamp__meta">${project.meta}</div>
    <span class="project-stamp__cta">View project</span>
  `;

  frame.appendChild(inner);
  wrap.appendChild(frame);
  return wrap;
}
