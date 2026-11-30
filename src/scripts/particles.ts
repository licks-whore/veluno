/** Projector-dust particle field: a tiny hand-rolled canvas layer.
 *  Runs only when motion is allowed (caller's job), pauses when the tab hides,
 *  caps the device-pixel ratio and the particle count on small screens. */

export function startParticles(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || canvas.dataset.running) return;
  canvas.dataset.running = '1';

  let w = 0;
  let h = 0;
  let raf = 0;
  let particles: { x: number; y: number; r: number; vx: number; vy: number; a: number; warm: boolean }[] = [];

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // the layer is fixed inset:0 — the window is the source of truth (layout may not be ready)
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(64, Math.round((w * h) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(0.05 + Math.random() * 0.22),
      a: 0.12 + Math.random() * 0.3,
      warm: Math.random() < 0.45,
    }));
  };

  const tick = () => {
    ctx!.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -8) {
        p.y = h + 8;
        p.x = Math.random() * w;
      } else if (p.x < -8) p.x = w + 8;
      else if (p.x > w + 8) p.x = -8;
      ctx!.beginPath();
      ctx!.fillStyle = p.warm ? `rgba(255, 149, 64, ${p.a})` : `rgba(203, 213, 225, ${p.a * 0.7})`;
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx!.fill();
    }
    raf = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const play = () => {
    if (!raf && !document.hidden && !reduced()) raf = requestAnimationFrame(tick);
  };

  resize();
  play();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  // if the visitor switches to reduced motion mid-session, stop for good
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    if (e.matches) {
      stop();
      ctx!.clearRect(0, 0, w, h);
    }
  });
}
