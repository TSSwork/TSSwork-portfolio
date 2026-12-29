import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, SplitText);

const motion = '(prefers-reduced-motion: no-preference)';
const media = gsap.matchMedia();
const hero = document.querySelector<HTMLElement>('.hero')!;
let firstVisit = matchMedia(motion).matches && !location.hash;

function sunrise() {
  const title = SplitText.create('.hero h1', { type: 'words,chars', mask: 'words', tag: 'span' });
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(title.chars, { yPercent: 108, rotation: 4, stagger: .033, duration: .74, onComplete: () => title.revert() })
    .from('.hero__location', { opacity: 0, x: -18, duration: .65 }, 0)
    .from('.hero__subhead, .hero__actions', { opacity: 0, y: 20, duration: .64, stagger: .09 }, .23)
    .from('.sun', { y: 128, opacity: .3, duration: 1.55 }, 0)
    .from('.flock path', { x: -60, y: 36, opacity: 0, stagger: .07, duration: 1.65 }, .1)
    .from('.cloud', { x: (i) => i % 2 ? -78 : 65, duration: 2.2 }, 0);

  for (const [i, wing] of gsap.utils.toArray<SVGPathElement>('.flock path').entries()) {
    gsap.to(wing, {
      morphSVG: 'M-32 16Q-11 -6 0 1Q16 -5 32 16Q12 3 0 8Q-10 2 -32 16Z',
      duration: .48 + .05 * i, repeat: 5, yoyo: true, delay: i * .13, ease: 'sine.inOut',
    });
  }
}

media.add(motion, () => {
  if (firstVisit && scrollY < 40) sunrise();
  firstVisit = false;

  // Separate the distant sky, water and foreground without unseating the kingfisher.
  gsap.timeline({
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .45 },
    defaults: { duration: 1, ease: 'none' },
  })
    .to('.scene__sky', { yPercent: 35 }, 0)
    .to('.flock', { x: 220, y: -130 }, 0)
    .to('.scene__sea', { yPercent: 15 }, 0)
    .to('.scene__perch', { scale: 1.09, transformOrigin: '90% 60%' }, 0)
    .to('.hero__copy', { yPercent: 12 }, 0);

  const petals = gsap.utils.toArray<SVGPathElement>('.petal');
  const wind = gsap.timeline({ paused: true });
  petals.forEach((petal, i) => {
    wind.to(petal, {
      keyframes: [
        { x: -68, y: 45, rotation: 90, duration: .8, opacity: 1, ease: 'power1.out' },
        { x: -185 - 25 * i, y: 102, rotation: 210, duration: 1.3, ease: 'sine.inOut' },
        { x: -275, y: 266, rotation: 365, duration: 1.5, opacity: 0, ease: 'power1.in' },
      ],
      svgOrigin: '0 0',
    }, i * .18);
  });
  const blow = (event: PointerEvent) => {
    if (!wind.isActive() && (event.clientX > innerWidth / 2 || event.pointerType === 'touch')) {
      wind.restart();
    }
  };
  hero.addEventListener('pointermove', blow);
  hero.addEventListener('pointerdown', blow);

  gsap.timeline({
    scrollTrigger: { trigger: '.radio-hills', start: 'top bottom', end: 'bottom 42%', scrub: .45 },
    defaults: { ease: 'none' },
  })
    .from('.distant', { y: 90, duration: .8 }, 0)
    .from('.foothills', { y: 40, duration: .8 }, 0)
    .from('.transmission path', { opacity: 0, scale: .55, transformOrigin: 'center', stagger: .08, duration: .25 }, .12)
    .from('.waveform', { drawSVG: '0%', duration: .72 }, .24);

  // On narrow screens the prints are too tall to stack. Unroll them in place.
  document.querySelectorAll<HTMLElement>('.showcase__media, .pair-card .frame').forEach((frame) => {
    if (frame.closest('.editions')) return;
    revealPrint(frame);
  });

  // Stop the trace at each date as the reader passes it.
  gsap.from('#timeline-ink-path', {
    drawSVG: '0%', ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 67%', end: 'bottom 67%', scrub: true },
  });
  document.querySelectorAll('.timeline__item').forEach((item) => {
    gsap.to(item.querySelector('.timeline__dot'), {
      backgroundColor: '#b33a26', scale: 1.3, duration: .22,
      scrollTrigger: { trigger: item, start: 'top 67%', toggleActions: 'play none none reverse' },
    });
  });

  document.querySelectorAll<HTMLElement>('.section-head h2, .journey h2, .faq-head h2, .disciplines h2').forEach((heading) => {
    const split = SplitText.create(heading, { type: 'words', tag: 'span', mask: 'words' });
    gsap.from(split.words, {
      yPercent: 105, duration: .76, ease: 'power3.out', stagger: .075,
      scrollTrigger: { trigger: heading, start: 'top 93%', once: true },
      onComplete: () => split.revert(),
    });
  });

  return () => {
    hero.removeEventListener('pointermove', blow);
    hero.removeEventListener('pointerdown', blow);
  };
});

function revealPrint(frame: HTMLElement) {
  gsap.fromTo(frame, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 42%, 0% 23%)', y: 24,
  }, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', y: 0,
    ease: 'power1.out', clearProps: 'clipPath,transform',
    scrollTrigger: { trigger: frame, start: 'top bottom', end: 'top 64%', scrub: .24, once: true },
  });
}

media.add(motion + ' and (max-width: 980px)', () => {
  document.querySelectorAll<HTMLElement>('.editions .showcase__media').forEach(revealPrint);
});

media.add(motion + ' and (min-width: 981px) and (min-height: 730px)', () => {
  const sheets = gsap.utils.toArray<HTMLElement>('.editions .showcase');
  sheets.slice(1).forEach((next, i) => {
    // Measure the incoming sheet while it is still in normal flow.
    gsap.to(sheets[i].children, {
      scale: .93, rotation: i ? 1.5 : -1.5, opacity: .25,
      transformOrigin: '50% 0%', ease: 'none',
      scrollTrigger: { trigger: next, start: 'top 66%', end: 'top 100px', scrub: true },
    });
  });
});
