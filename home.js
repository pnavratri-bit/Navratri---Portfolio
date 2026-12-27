/* ==========================================================================
   Navratri Priyadarshini — Redesigned Portfolio v2 Entry Point
   Uses every animation, interaction & responsive pattern from mysticsid.github.io
   with 100% of Navratri's real portfolio v2 content.
   ========================================================================== */

import {
  NAVRATRI_PROJECTS,
  PROCESS_STEPS,
  JOURNEY_ROWS,
  TOOLKIT_CARDS,
  STORY_PANELS,
  STORY_PROPS,
  CORE_UX_SKILLS,
  AI_SKILLS,
  FAQ_ITEMS,
} from '../data/navratri-data.js';
import { initHeader } from '../components/header.js';
import { initSplitFlapBoard } from '../components/split-flap.js';
import { initToolkitFlip } from '../components/toolkit-flip.js';
import { initFaqAccordion } from '../components/faq-accordion.js';
import { initScrollEffects } from '../components/scroll-effects.js';
import { initSnacks } from '../components/snacks.js';
import { initFooterCursors } from '../components/footer-cursors.js';
import { initCopyrightGuard } from '../components/copyright-guard.js';

function createNavratriStamp(project, idx) {
  const wrap = document.createElement('a');
  wrap.href = project.href;
  wrap.dataset.categories = project.categories.join(' ');
  wrap.className = `stamp-shadow-wrap project-stamp${project.featured ? ' project-stamp--featured' : ''}`;
  wrap.style.setProperty('--stamp-tilt', project.tilt || '0deg');
  wrap.style.animationDelay = `${idx * 90}ms`;
  wrap.setAttribute('aria-label', `${project.title} — ${project.headline}`);

  const visual = project.svgBadge
    ? `<div class="project-stamp__art project-stamp__art--uniform" style="background:${project.fallbackGradient};">${project.svgBadge}</div>`
    : `<div class="project-stamp__art project-stamp__art--uniform" style="background:${project.fallbackGradient};">
         <img src="${project.image}" alt="${project.title}" loading="lazy" class="project-stamp__img-contain" />
       </div>`;

  wrap.innerHTML = `
    <div class="stamp-frame project-stamp__frame">
      <div class="project-stamp__inner project-stamp__inner--uniform project-stamp__inner--${project.theme}">
        <h3 class="project-stamp__title project-stamp__title--uniform">${project.title}</h3>
        <div class="project-stamp__visual project-stamp__visual--uniform">${visual}</div>
        <div class="project-stamp__footer-meta">
          <div class="project-stamp__metric project-stamp__metric--uniform">${project.metric}</div>
          <div class="project-stamp__meta project-stamp__meta--uniform">${project.meta}</div>
          <span class="project-stamp__cta">Read full study</span>
        </div>
      </div>
    </div>
  `;
  return wrap;
}

function renderProjects() {
  const container = document.querySelector('.work-band__stamps');
  if (!container) return;
  container.innerHTML = '';
  NAVRATRI_PROJECTS.forEach((p, idx) => container.appendChild(createNavratriStamp(p, idx)));

  document.querySelectorAll('.work-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('.work-filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      container.querySelectorAll('.project-stamp').forEach((card) => {
        const cats = (card.dataset.categories || '').split(' ');
        card.classList.toggle('is-filtered-out', !(filter === 'all' || cats.includes(filter)));
      });
    });
  });
}

function renderSkills() {
  const track = document.querySelector('.skills__cards-track');
  if (!track) return;
  track.innerHTML = '';
  PROCESS_STEPS.forEach((skill) => {
    const card = document.createElement('article');
    card.className = `skill-card skill-card--${skill.color} skill-card--${skill.number}`;
    card.innerHTML = `
      <span class="skill-card__num" aria-hidden="true">${skill.number}</span>
      <h3 class="skill-card__title">${skill.title}</h3>
      <p class="skill-card__desc">${skill.desc}</p>
    `;
    track.appendChild(card);
  });
}

function renderChips() {
  const uxHost = document.getElementById('core-ux-chips');
  const aiHost = document.getElementById('ai-tools-chips');
  if (uxHost) {
    uxHost.innerHTML = CORE_UX_SKILLS.map((s) => `<span class="skill-chip">${s}</span>`).join('');
  }
  if (aiHost) {
    aiHost.innerHTML = AI_SKILLS.map((s) => `<span class="skill-chip">${s}</span>`).join('');
  }
}

function renderStoryReel() {
  const reel = document.getElementById('story-reel');
  if (!reel) return;
  reel.innerHTML = STORY_PANELS.map((p) => `
    <figure class="polaroid-frame" style="--r:${p.tilt};">
      <div class="polaroid-frame__view">
        <img src="assets/story/animated.jpg" alt="${p.cap}" loading="lazy" />
        <svg class="polaroid-frame__props" viewBox="0 0 200 200" aria-hidden="true">${STORY_PROPS[p.scene] || ''}</svg>
      </div>
      <figcaption>${p.cap}</figcaption>
    </figure>
  `).join('');
}

function initClock() {
  const update = () => {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date()).toUpperCase() + ' IST';
    document.querySelectorAll('.ist-clock').forEach((el) => {
      el.textContent = formatted;
    });
  };
  update();
  setInterval(update, 30000);
}

function initCopyEmailAndBackTop() {
  const toast = document.getElementById('toast');
  let timer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  document.getElementById('copy-email-btn')?.addEventListener('click', (e) => {
    const email = e.currentTarget.dataset.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    showToast(`Copied ${email}`);
  });

  document.getElementById('back-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader({ alwaysNav: false });
  renderProjects();
  renderSkills();
  renderChips();
  renderStoryReel();
  initSplitFlapBoard(document.querySelector('.board'), JOURNEY_ROWS);
  initToolkitFlip(document.querySelector('.toolkit__grid'), TOOLKIT_CARDS);
  initFaqAccordion(document.querySelector('.faq__list'), FAQ_ITEMS);
  initSnacks();
  initFooterCursors(document.querySelector('.footer'));
  initScrollEffects();
  initClock();
  initCopyEmailAndBackTop();
  initCopyrightGuard();
});
