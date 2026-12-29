import { gsap } from 'gsap';

// All pivots are in the woodblock's 900 × 720 coordinate system.
export function animateCoast(hero: HTMLElement) {
  const follows = [
    { target: '.sun-drift', x: -42, y: -28, time: 1 },
    { target: '.cloudbank', x: -65, y: -16, time: .85 },
    { target: '.kingfisher', pivot: '463 465', turn: 4, time: .52 },
    { target: '.wing', pivot: '490 270', turn: -6, time: .78 },
    { target: '.tail', pivot: '566 430', turn: -9, time: .68 },
    { target: '.branch-crown', pivot: '822 125', turn: 11, time: 1 },
    { target: '.branch-buds', pivot: '822 235', turn: -14, time: .8 },
    { target: '.branch-edge', pivot: '853 388', turn: 11, time: .84 },
    { target: '.branch-sprig', pivot: '261 568', turn: 9, time: .7 },
    { target: '.branch-flowers', pivot: '161 665', turn: -12, time: 1 },
    { target: '.branch-leaves', pivot: '851 375', turn: -10, time: .74 },
  ].map(({ target, pivot, turn, x = 0, y = 0, time }) => {
    const settings = { duration: time, ease: 'power3.out' };
    if (pivot && turn) {
      gsap.set(target, { svgOrigin: pivot });
      const rotate = gsap.quickTo(target, 'rotation', settings);
      return (dx: number, dy: number) => rotate(turn * (target === '.kingfisher' ? -dy : dx * .78 + dy * .4));
    }
    const moveX = gsap.quickTo(target, 'x', settings);
    const moveY = gsap.quickTo(target, 'y', settings);
    return (dx: number, dy: number) => { moveX(dx * x); moveY(dy * y); };
  });

  const blink = gsap.to('.eye', {
    svgOrigin: '369 190', scaleY: .08, duration: .11, repeat: 1, yoyo: true, paused: true,
  });

  // Each petal starts on a real bloom. Keep the travel in scene coordinates
  // so rotating a petal doesn't rotate its entire flight path.
  const starts = [[769, 90], [806, 370], [253, 590], [817, 218], [809, 77], [161, 660]];
  const wind = gsap.timeline({ paused: true });
  gsap.utils.toArray<SVGUseElement>('.petal').forEach((petal, i) => {
    const [x, y] = starts[i % starts.length];
    const low = x < 400;
    const reach = low ? 255 + 19 * i : -390 - 24 * i;
    const lift = low ? -128 - i * 8 : 70 + i * 5;
    const scale = .7 + (i % 4) * .16;
    wind.set(petal, { x, y, rotation: i * 50, opacity: 0, scale }, 0)
      .to(petal, {
        keyframes: [
          { x: x + reach * .2, y: y + lift * .48, rotation: 140, opacity: 1, duration: .45, ease: 'power1.out' },
          { x: x + reach * .59, y: y + lift, rotation: 335, scaleX: -scale, duration: .85, ease: 'sine.inOut' },
          { x: x + reach, y: y + lift + 198, rotation: 550, scaleX: scale, opacity: 0, duration: 1.16, ease: 'power1.in' },
        ],
      }, (i * 7 % 12) * .085);
  });

  // Cache hero bounds on enter/resize so pointermove never forces synchronous layout reads.
  let heroRect = hero.getBoundingClientRect();
  const refreshRect = () => {
    heroRect = hero.getBoundingClientRect();
  };

  // Touch browsers send pointerleave immediately after a quick tap. Give the
  // pose time to register and keep the blink independent of the opening breeze.
  const settleTouch = gsap.delayedCall(.48, settle).pause();
  function move(event: PointerEvent) {
    const touch = event.pointerType === 'touch';
    if (touch && (event.type !== 'pointerdown' || (event.target as Element).closest('a,button'))) return;
    if (!heroRect.width || !heroRect.height) refreshRect();
    const dx = (event.clientX - heroRect.left) * 2 / heroRect.width - 1;
    const dy = (event.clientY - heroRect.top) * 2 / heroRect.height - 1;
    follows.forEach(follow => follow(dx, dy));
    if (touch) settleTouch.restart(true);
    if (dx > -.12 || touch) {
      if (touch || !wind.isActive()) blink.restart();
      if (!wind.isActive()) wind.restart();
    }
  }

  function settle() { follows.forEach(follow => follow(0, 0)); }
  function leave(event: PointerEvent) {
    if (event.pointerType !== 'touch') settle();
  }
  // On short phones the illustration can start below the fold.
  const opening = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .35) return;
    opening.disconnect();
    if (!wind.isActive()) wind.play(0);
  }, { threshold: .35 });
  if (matchMedia('(pointer: coarse)').matches && !location.hash) {
    opening.observe(hero.querySelector('.scene')!);
  }
  hero.addEventListener('pointerenter', refreshRect, { passive: true });
  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerdown', move, { passive: true });
  hero.addEventListener('pointerleave', leave, { passive: true });
  window.addEventListener('resize', refreshRect, { passive: true });
  return () => {
    hero.removeEventListener('pointerenter', refreshRect);
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerdown', move);
    hero.removeEventListener('pointerleave', leave);
    window.removeEventListener('resize', refreshRect);
    opening.disconnect();
  };
}
