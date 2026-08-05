(function () {
  'use strict';

  /* ---------------- Professional / Fun mode toggle ----------------
     Both sides are locked to light — professional stays light on
     purpose, and fun's light-wash denim IS its identity (2006-era
     game-portal sites never had a dark mode). */
  var modeToggle = document.querySelector('[data-mode-toggle]');
  var briefcaseIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>';
  var diaryIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5C5 3.67 5.67 3 6.5 3H18a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 1 5 18.5v-14Z"/><path d="M5 18.5C5 17.67 5.67 17 6.5 17H19"/><path d="M12 7v4l1.5-1 1.5 1V7"/></svg>';

  function currentMode() {
    return document.documentElement.getAttribute('data-mode') || 'fun';
  }

  function applyModeIcon() {
    if (!modeToggle) return;
    var isFun = currentMode() === 'fun';
    // Icon shown = the mode a click will switch TO.
    modeToggle.innerHTML = isFun ? briefcaseIcon : diaryIcon;
    modeToggle.setAttribute('aria-label', isFun ? 'Switch to professional mode' : 'Switch to fun mode');
  }

  function setMode(next) {
    document.documentElement.setAttribute('data-mode', next);
    // Both sides are locked to light — see the head-init script comment.
    document.documentElement.setAttribute('data-theme', 'light');
    applyModeIcon();
    try {
      window.localStorage.setItem('portfolio-mode', next);
    } catch (e) {
      /* sandboxed/private contexts block storage — mode just won't persist */
    }
  }

  if (modeToggle) {
    applyModeIcon();
    modeToggle.addEventListener('click', function () {
      setMode(currentMode() === 'fun' ? 'professional' : 'fun');
    });
  }

  /* ---------------- Mobile menu ---------------- */
  var menu = document.getElementById('mobile-menu');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('menu-close');

  function openMenu() {
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (menu) {
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------------- Sticky header show/hide ---------------- */
  var header = document.getElementById('site-header');
  var lastScrollY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var currentY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', currentY > 8);
      if (currentY > lastScrollY && currentY > 120) {
        header.classList.add('is-hidden');
      } else {
        header.classList.remove('is-hidden');
      }
    }
    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  });

  /* ---------------- Loading screen ----------------
     Shown by default (plain HTML/CSS, no JS needed to display it);
     hidden here once the page has settled. minDelay keeps it from
     just flashing on a fast/cached load — tune to taste. */
  var loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    var loadStart = Date.now();
    var minDelay = 700;
    window.addEventListener('load', function () {
      var wait = Math.max(0, minDelay - (Date.now() - loadStart));
      window.setTimeout(function () {
        loadingScreen.classList.add('is-hidden');
      }, wait);
    });
  }

  /* ---------------- Fun-mode glitter cursor trail ----------------
     Framework only — spawn rate, particle set, and drift are all
     easy knobs to turn once the feel needs tuning. */
  var sparkleLayer = document.getElementById('sparkle-layer');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sparkleLayer && !prefersReducedMotion) {
    var sparkleChars = ['✦', '✧', '⋆', '✨'];
    var sparkleColors = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-gold)'];
    var lastSpawn = 0;
    var spawnGapMs = 60;

    window.addEventListener('pointermove', function (e) {
      if (currentMode() !== 'fun') return;
      var now = Date.now();
      if (now - lastSpawn < spawnGapMs) return;
      lastSpawn = now;

      var particle = document.createElement('span');
      particle.className = 'sparkle-particle';
      particle.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
      particle.style.left = e.clientX + 'px';
      particle.style.top = e.clientY + 'px';
      particle.style.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      sparkleLayer.appendChild(particle);
      particle.addEventListener('animationend', function () {
        particle.remove();
      });
    });
  }
})();
