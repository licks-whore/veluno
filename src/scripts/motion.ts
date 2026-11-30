/** Veluno — motion orchestration. One deferred module.
 *
 *  Contract:
 *  - Without JavaScript, or with `prefers-reduced-motion: reduce`, nothing here runs:
 *    every element is visible in document order, the gallery stays a native
 *    swipe/scroll strip, and the particle canvas never starts.
 *  - With motion allowed, `html.motion-ok` unlocks the CSS initial states, a small
 *    rAF loop drives pointer parallax, and GSAP + ScrollTrigger (dynamically imported,
 *    so motion-free visitors never download them) run reveals, the hero intro,
 *    fragment drift and the pinned gallery pan.
 */

import { startParticles } from './particles';

const motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const desktop = () => window.innerWidth >= 900;

/* ---- Nav state: plain scroll listener, runs regardless of motion ---------------- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const navState = () => nav?.classList.toggle('scrolled', window.scrollY > 24);
navState();
window.addEventListener('scroll', navState, { passive: true });

if (motionOK) {
  document.documentElement.classList.add('motion-ok');

  /* ---- Pointer parallax: two lerped custom properties on the hero --------------- */
  if (finePointer) {
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    if (hero) {
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let raf = 0;
      const loop = () => {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        hero.style.setProperty('--mx', cx.toFixed(4));
        hero.style.setProperty('--my', cy.toFixed(4));
        if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(loop);
        else raf = 0;
      };
      window.addEventListener(
        'mousemove',
        (e) => {
          tx = (e.clientX / window.innerWidth) * 2 - 1;
          ty = (e.clientY / window.innerHeight) * 2 - 1;
          if (!raf) raf = requestAnimationFrame(loop);
        },
        { passive: true },
      );
    }
  }

  /* ---- Particles ------------------------------------------------------------------ */
  const canvas = document.querySelector<HTMLCanvasElement>('[data-particles]');
  if (canvas) startParticles(canvas);

  /* ---- GSAP scenes (dynamic import: skipped entirely above) ----------------------- */
  void (async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    gsap.registerPlugin(ScrollTrigger);

    // Hero intro: headline lines rise, then copy and stage settle in.
    const lines = gsap.utils.toArray<HTMLElement>('.hero-copy .display .line');
    const heroRest = [
      '[data-hero] .eyebrow',
      '[data-hero] .lead',
      '[data-hero] .hero-actions',
      '[data-hero] .hero-meta',
      '[data-hero] .scroll-cue',
    ];
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .to(lines, { y: '0%', duration: 1.1, stagger: 0.12 }, 0.15)
      .to('[data-hero] .hero-copy > :not(.display)', { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.5)
      .to('[data-hero] .frame', { opacity: 1, y: 0, rotateY: 0, duration: 1.2, ease: 'power2.out' }, 0.35)
      .to(heroRest, { opacity: 1, duration: 0.6, stagger: 0.06 }, 0.9);

    // Reveals: everything tagged data-reveal except the hero (it has its own timeline).
    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => !el.closest('[data-hero]'));
    ScrollTrigger.batch(reveals, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out', overwrite: true }),
    });
    ScrollTrigger.batch('[data-reveal-media]', {
      start: 'top 86%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out', overwrite: true }),
    });

    // Hero stage: the frame drifts and fades as the visitor scrolls away.
    gsap.to('[data-hero] .stage-inner', {
      y: -60,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom 40%', scrub: true },
    });

    // Feature fragments: gentle counter-drift against scroll (desktop only).
    if (desktop()) {
      gsap.utils.toArray<HTMLElement>('.feature-media').forEach((media) => {
        const frag = media.querySelector<HTMLElement>('.frag');
        if (!frag) return;
        gsap.fromTo(frag, { y: 46 }, {
          y: -46,
          ease: 'none',
          scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }

    // Safety pass: any reveal still hidden when it has already scrolled past the
    // viewport (e.g. after an extremely fast flick) is shown immediately, so content
    // can never remain invisible.
    const showPassed = () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal], [data-reveal-media]').forEach((el) => {
        if (+getComputedStyle(el).opacity < 0.05 && el.getBoundingClientRect().top < window.innerHeight) {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', overwrite: true });
        }
      });
    };
    let safety = 0;
    window.addEventListener(
      'scroll',
      () => {
        window.clearTimeout(safety);
        safety = window.setTimeout(showPassed, 180);
      },
      { passive: true },
    );

    // Gallery: pin and pan on desktop; native horizontal scroll everywhere else.
    const track = document.querySelector<HTMLElement>('[data-gallery-track]');
    if (track && desktop()) {
      const getDistance = () => track.scrollWidth - window.innerWidth + 48;
      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-gallery]',
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }

    if (document.readyState === 'complete') ScrollTrigger.refresh();
    else window.addEventListener('load', () => ScrollTrigger.refresh());
  })();
}
