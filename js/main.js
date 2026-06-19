/* ================================================================
   main.js — Forge Performance
   Two jobs:
     1. Mobile nav hamburger toggle
     2. Scroll-triggered reveal animations via Motion's inView()
   ================================================================ */

/* ----------------------------------------------------------------
   Import Motion's animate and inView functions.
   The "motion" bare specifier is resolved to the CDN URL via the
   <script type="importmap"> in each HTML page's <head>.
   ---------------------------------------------------------------- */
import { animate, inView } from "motion";


/* ================================================================
   1. MOBILE NAV TOGGLE
   ----------------------------------------------------------------
   How it works:
   - We select the <header class="site-header"> wrapper and the
     hamburger <button class="nav-toggle">.
   - Clicking the button toggles the class "nav-open" on the header.
   - CSS rule `.site-header.nav-open .nav-links { display: flex }`
     reveals the dropdown menu when that class is present.
   - We update aria-expanded on the button each time so screen
     readers announce the correct open/closed state to users.
   - Clicking any nav link while the menu is open closes it, so
     the user doesn't need to dismiss it manually on mobile.
   - Clicking anywhere outside the nav also closes it.
   ================================================================ */
(function initMobileNav() {
  const header    = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (!header || !toggleBtn || !navLinks) return; /* bail if elements missing */

  /* Open / close on hamburger click */
  toggleBtn.addEventListener('click', function (e) {
    e.stopPropagation(); /* prevent the document click handler from firing */
    const isOpen = header.classList.toggle('nav-open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Close when any nav link is activated (smooth on mobile SPA-style navigation) */
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      header.classList.remove('nav-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close when user taps/clicks outside the header */
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) {
      header.classList.remove('nav-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* Close on Escape key — required for keyboard accessibility */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      header.classList.remove('nav-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus(); /* return focus to the button */
    }
  });
})();


/* ================================================================
   2. SCROLL-TRIGGERED REVEAL ANIMATIONS
   ----------------------------------------------------------------
   Why inView() instead of a plain CSS animation:

   A CSS animation on `.reveal` would fire the moment the page
   loads, even for elements that are far below the fold and not
   yet visible. The user would never see the animation play.

   Motion's inView() attaches an IntersectionObserver to each
   element and fires the callback only when that element actually
   enters the visible portion of the viewport. The animation plays
   exactly once — at the moment the user reaches the element while
   scrolling — making it feel intentional rather than automatic.

   Initial hidden state (opacity 0, shifted down 24px) is applied
   here in JS rather than in CSS, so the content stays fully
   visible if the Motion CDN fails to load or JS is disabled.
   ================================================================ */
const revealElements = document.querySelectorAll('.reveal');

/* Set the starting invisible state on every .reveal element */
revealElements.forEach(function (el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
});

/* inView(elements, callback) — fires callback when each element
   enters the viewport. Not returning a value from the callback
   means it fires once per element and never re-triggers. */
inView(revealElements, function (entry) {
  animate(
    entry.target,
    {
      opacity: [0, 1],
      transform: ['translateY(24px)', 'translateY(0px)']
    },
    {
      duration: 0.6,
      easing: 'ease-out'
    }
  );
});
