import { gsap } from 'gsap';
import { isPerfDegraded, onPerfDegrade } from './perfGuard';

// GPU-composited hero interaction: moves whole textured layers (sky, bough WebP, kingfisher layer)
// instead of re-tessellating 4,423 inline SVG branch paths on the CPU every frame.
export function animateCoast(hero: HTMLElement) {
  if (isPerfDegraded()) return () => {};

  const sunX = gsap.quickTo('.sun-drift', 'x', { duration: 0.9, ease: 'power3.out' });
  const sunY = gsap.quickTo('.sun-drift', 'y', { duration: 0.9, ease: 'power3.out' });
  const cloudX = gsap.quickTo('.cloudbank', 'x', { duration: 0.8, ease: 'power3.out' });
  const cloudY = gsap.quickTo('.cloudbank', 'y', { duration: 0.8, ease: 'power3.out' });
  const boughRot = gsap.quickTo('.scene__bough', 'rotation', { duration: 0.85, ease: 'power3.out' });
  const boughX = gsap.quickTo('.scene__bough', 'x', { duration: 0.85, ease: 'power3.out' });
  const fisherRot = gsap.quickTo('.scene__fisher-wrap', 'rotation', { duration: 0.55, ease: 'power3.out' });
  const fisherY = gsap.quickTo('.scene__fisher-wrap', 'y', { duration: 0.55, ease: 'power3.out' });

  gsap.set('.scene__bough', { transformOrigin: '94% 38%' });
  gsap.set('.scene__fisher-wrap', { transformOrigin: '60% 62%' });

  const blink = gsap.to('.eye', {
    svgOrigin: '369 190',
    scaleY: 0.08,
    duration: 0.11,
    repeat: 1,
    yoyo: true,
    paused: true,
  });

  // 6 lightweight drifting blossom petals (paused automatically when hero scrolls off-screen).
  const starts = [[769, 90], [806, 370], [253, 590], [817, 218], [809, 77], [161, 660]];
  const wind = gsap.timeline({ paused: true });
  gsap.utils.toArray<SVGUseElement>('.petal').forEach((petal, i) => {
    const [x, y] = starts[i % starts.length];
    const low = x < 400;
    const reach = low ? 255 + 24 * i : -380 - 28 * i;
    const lift = low ? -120 - i * 10 : 68 + i * 6;
    const scale = 0.72 + (i % 3) * 0.16;
    wind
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
        i * 0.16,
      );
  });

  let heroVisible = true;
  let heroRect = hero.getBoundingClientRect();
  const refreshRect = () => {
    heroRect = hero.getBoundingClientRect();
  };

  function applyPose(dx: number, dy: number) {
    sunX(dx * -34);
    sunY(dy * -22);
    cloudX(dx * -52);
    cloudY(dy * -14);
    boughRot(dx * 1.4 + dy * 0.8);
    boughX(dx * 8);
    fisherRot(-dy * 2.2 + dx * 0.9);
    fisherY(dy * 6);
  }

  function settle() {
    applyPose(0, 0);
  }

  // Throttle pointer updates to at most one per animation frame (zero wasted redundant work).
  let rafId = 0;
  let pendingDx = 0;
  let pendingDy = 0;
  const settleTouch = gsap.delayedCall(0.48, settle).pause();

  function move(event: PointerEvent) {
    if (!heroVisible || isPerfDegraded()) return;
    const touch = event.pointerType === 'touch';
    if (touch && (event.type !== 'pointerdown' || (event.target as Element).closest('a,button'))) return;
    if (!heroRect.width || !heroRect.height) refreshRect();
    pendingDx = ((event.clientX - heroRect.left) * 2) / heroRect.width - 1;
    pendingDy = ((event.clientY - heroRect.top) * 2) / heroRect.height - 1;
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        applyPose(pendingDx, pendingDy);
      });
    }
    if (touch) settleTouch.restart(true);
    if (pendingDx > -0.12 || touch) {
      if (touch || !wind.isActive()) blink.restart();
      if (!wind.isActive()) wind.restart();
    }
  }

  function leave(event: PointerEvent) {
    if (event.pointerType !== 'touch') settle();
  }

  // Pause hero animations completely when scrolled off-screen to preserve 60fps everywhere below.
  const visObserver = new IntersectionObserver(
    ([entry]) => {
      heroVisible = entry.isIntersecting;
      if (!heroVisible) {
        wind.pause();
        blink.pause();
      }
    },
    { threshold: 0.05 },
  );
  visObserver.observe(hero);

  const opening = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.35 || isPerfDegraded()) return;
      opening.disconnect();
      if (!wind.isActive()) wind.play(0);
    },
    { threshold: 0.35 },
  );
  if (matchMedia('(pointer: coarse)').matches && !location.hash) {
    opening.observe(hero.querySelector('.scene')!);
  }

  const stopOnDegrade = onPerfDegrade(() => {
    wind.pause(0).kill();
    blink.pause(0).kill();
    settle();
  });

  hero.addEventListener('pointerenter', refreshRect, { passive: true });
  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerdown', move, { passive: true });
  hero.addEventListener('pointerleave', leave, { passive: true });
  window.addEventListener('resize', refreshRect, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    stopOnDegrade();
    hero.removeEventListener('pointerenter', refreshRect);
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerdown', move);
    hero.removeEventListener('pointerleave', leave);
    window.removeEventListener('resize', refreshRect);
    visObserver.disconnect();
    opening.disconnect();
    wind.kill();
    blink.kill();
  };
}
