import { gsap } from 'gsap';
import { isPerfDegraded, onPerfDegrade } from './perfGuard';

// The entrance owns the bough and bird wrappers. Pointer movement tilts their
// shared perch at the feet, then turns the bird around its own SVG pivots.
export function animateCoast(hero: HTMLElement) {
  const sunX = gsap.quickTo('.sun-drift', 'x', { duration: 0.9, ease: 'power3.out' });
  const sunY = gsap.quickTo('.sun-drift', 'y', { duration: 0.9, ease: 'power3.out' });
  const cloudX = gsap.quickTo('.cloudbank', 'x', { duration: 0.8, ease: 'power3.out' });
  const cloudY = gsap.quickTo('.cloudbank', 'y', { duration: 0.8, ease: 'power3.out' });
  gsap.set('.scene__perch', { transformOrigin: '55% 65%' });
  const sway = gsap.quickTo('.scene__perch', 'rotation', { duration: 0.85, ease: 'power3.out' });
  const drift = gsap.quickTo('.scene__perch', 'x', { duration: 0.85, ease: 'power3.out' });
  const rotate = (selector: string, svgOrigin: string, duration: number) => {
    gsap.set(selector, { svgOrigin });
    return gsap.quickTo(selector, 'rotation', { duration, ease: 'power3.out' });
  };
  const bird = rotate('.kingfisher', '463 465', 0.52);
  const wing = rotate('.wing', '490 270', 0.78);
  const tail = rotate('.tail', '566 430', 0.68);

  const blink = gsap.to('.eye', {
    svgOrigin: '369 190',
    scaleY: 0.08,
    duration: 0.11,
    repeat: 1,
    yoyo: true,
    paused: true,
  });

  // The first six petals cover both ends of the branch. On slower devices
  // skip the second gust while keeping the pointer response intact.
  const starts = [[769, 90], [806, 370], [253, 590], [817, 218], [809, 77], [161, 660]];
  const wind = gsap.timeline({ paused: true });
  const extra = gsap.timeline({ paused: true });
  gsap.utils.toArray<SVGUseElement>('.petal').forEach((petal, i) => {
    const [x, y] = starts[i % starts.length];
    const low = x < 400;
    const reach = low ? 255 + 19 * i : -390 - 24 * i;
    const lift = low ? -120 - i * 10 : 68 + i * 6;
    const scale = 0.7 + (i % 4) * 0.16;
    const gust = i < starts.length ? wind : extra;
    gust
      .set(petal, { x, y, rotation: i * 55, opacity: 0, scale }, 0)
      .to(
        petal,
        {
          keyframes: [
            { x: x + reach * 0.22, y: y + lift * 0.48, rotation: 140, opacity: 1, duration: 0.45, ease: 'power1.out' },
            { x: x + reach * 0.6, y: y + lift, rotation: 330, scaleX: -scale, duration: 0.82, ease: 'sine.inOut' },
            { x: x + reach, y: y + lift + 190, rotation: 530, scaleX: scale, opacity: 0, duration: 1.1, ease: 'power1.in' },
          ],
        },
        ((i * 7) % 12) * 0.085,
      );
  });

  function releasePetals() {
    if (wind.isActive()) return;
    wind.restart();
    if (!isPerfDegraded()) extra.restart();
  }

  let heroVisible = true;
  function applyPose(dx: number, dy: number) {
    sunX(dx * -42);
    sunY(dy * -28);
    cloudX(dx * -65);
    cloudY(dy * -16);
    const breeze = dx * 0.78 + dy * 0.4;
    sway(breeze * 2.2);
    drift(dx * 9);
    bird(-dy * 4 + dx);
    if (!isPerfDegraded()) {
      wing(-6 * breeze);
      tail(-9 * breeze);
    }
  }

  function settle() {
    cancelAnimationFrame(rafId);
    rafId = 0;
    applyPose(0, 0);
  }

  // Throttle pointer updates to at most one per animation frame (zero wasted redundant work).
  let rafId = 0;
  let clientX = 0;
  let clientY = 0;
  const settleTouch = gsap.delayedCall(0.48, settle).pause();

  function move(event: PointerEvent) {
    if (!heroVisible) return;
    const touch = event.pointerType === 'touch';
    if (touch && (event.type !== 'pointerdown' || (event.target as Element).closest('a,button'))) return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dx = ((clientX - rect.left) * 2) / rect.width - 1;
        const dy = ((clientY - rect.top) * 2) / rect.height - 1;
        applyPose(dx, dy);
        if (touch || !wind.isActive()) blink.restart();
        releasePetals();
      });
    }
    if (touch) settleTouch.restart(true);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType !== 'touch') settle();
  }

  // Pause hero animations completely when scrolled off-screen to preserve 60fps everywhere below.
  const visObserver = new IntersectionObserver(
    ([entry]) => {
      heroVisible = entry.isIntersecting;
      if (!heroVisible) {
        settle();
        wind.pause(0);
        extra.pause(0);
        blink.pause(0);
      }
    },
    { threshold: 0.05 },
  );
  visObserver.observe(hero);

  const opening = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.35) return;
      opening.disconnect();
      releasePetals();
    },
    { threshold: 0.35 },
  );
  if (matchMedia('(pointer: coarse)').matches && !location.hash) {
    opening.observe(hero.querySelector('.scene')!);
  }

  const stopOnDegrade = onPerfDegrade(() => {
    extra.pause(0);
    wing(0);
    tail(0);
  });

  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerdown', move, { passive: true });
  hero.addEventListener('pointerleave', leave, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    stopOnDegrade();
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerdown', move);
    hero.removeEventListener('pointerleave', leave);
    visObserver.disconnect();
    opening.disconnect();
    wind.kill();
    extra.kill();
    blink.kill();
  };
}
