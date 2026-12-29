import { animateCoast } from './coast';
import { scheduleRefresh } from './motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const motion = '(prefers-reduced-motion: no-preference)';
const media = gsap.matchMedia();
const hero = document.querySelector<HTMLElement>('.hero')!;
const headings =
  '.section-head h2, .journey h2, .faq-head h2, .disciplines h2, .showcase__title-link, .cv-col h3, .archive-strip h3';
const captions = '.showcase__body, .pair-card > div:last-child, .timeline__item';
const rows = '.ledger__row, .hw-note, .cv-row, .faq-item, .archive-strip';
const captionParts = ':scope > :is(p, .link-more, .pair-card__meta), :scope > h3:not(:has(a))';
let firstVisit = matchMedia(motion).matches && !location.hash;

function sunrise() {
  const title = SplitText.create('.hero h1', { type: 'words,chars', mask: 'words', tag: 'span' });
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from(title.chars, {
      yPercent: 108,
      rotation: 3,
      stagger: 0.028,
      duration: 0.68,
      onComplete: () => title.revert(),
    })
    .from('.hero__location', { opacity: 0, x: -16, duration: 0.55, clearProps: 'transform,opacity' }, 0)
    .from(
      '.hero__subhead, .hero__actions',
      { opacity: 0, y: 16, duration: 0.48, stagger: 0.07, clearProps: 'transform,opacity' },
      0.12,
    )
    .from('.scene__perch > svg', { xPercent: 3.5, yPercent: 3.5, rotation: -1.8, duration: 1.2 }, 0)
    .from('.sun', { y: 112, opacity: 0.35, duration: 1.4 }, 0)
    .from('.flock path', { x: -56, y: 32, opacity: 0, stagger: 0.07, duration: 1.5 }, 0.08)
    .from('.cloud', { x: (i) => (i % 2 ? -72 : 60), duration: 2 }, 0);

  for (const [i, wing] of gsap.utils.toArray<SVGPathElement>('.flock path').entries()) {
    gsap.to(wing, {
      morphSVG: 'M-32 16Q-11 -6 0 1Q16 -5 32 16Q12 3 0 8Q-10 2 -32 16Z',
      duration: 0.48 + 0.05 * i,
      repeat: 5,
      yoyo: true,
      delay: i * 0.13,
      ease: 'sine.inOut',
    });
  }
}

media.add(motion, () => {
  if (firstVisit && scrollY < 40) sunrise();
  firstVisit = false;

  // Separate distant sky, water, and foreground using pure GPU transforms.
  gsap
    .timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 },
      defaults: { duration: 1, ease: 'none' },
    })
    .to('.scene__sky', { yPercent: 32 }, 0)
    .to('.flock', { x: 200, y: -120 }, 0)
    .to('.scene__sea', { yPercent: 14 }, 0)
    .to('.scene__perch', { scale: 1.07, transformOrigin: '90% 60%' }, 0)
    .to('.hero__copy', { yPercent: 10 }, 0);

  const stopCoast = animateCoast(hero);

  gsap
    .timeline({
      scrollTrigger: { trigger: '.radio-hills', start: 'top bottom', end: 'bottom 42%', scrub: 0.45 },
      defaults: { ease: 'none' },
    })
    .from('.distant', { y: 80, duration: 0.8 }, 0)
    .from('.foothills', { y: 36, duration: 0.8 }, 0)
    .from(
      '.transmission path',
      { opacity: 0, scale: 0.55, transformOrigin: 'center', stagger: 0.08, duration: 0.25 },
      0.12,
    )
    .from('.waveform', { drawSVG: '0%', duration: 0.72 }, 0.24);

  // Trace the ink line down the timeline as the reader scrolls.
  gsap.from('#timeline-ink-path', {
    drawSVG: '0%',
    ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 67%', end: 'bottom 67%', scrub: 0.25 },
  });
  document.querySelectorAll('.timeline__item').forEach((item) => {
    gsap.to(item.querySelector('.timeline__dot'), {
      backgroundColor: '#b33a26',
      scale: 1.3,
      duration: 0.22,
      scrollTrigger: { trigger: item, start: 'top 67%', toggleActions: 'play none none reverse' },
    });
  });

  const stopAnswers = Array.from(document.querySelectorAll<HTMLDetailsElement>('.faq-item'), animateAnswer);
  return () => {
    stopCoast();
    stopAnswers.forEach((stop) => stop());
  };
});

// Unified smooth scroll reveals (play once cleanly, revert SplitText after entrance,
// batch repeating rows to avoid dozens of overlapping triggers, and use pure GPU transforms).
media.add(motion + ' and (max-width: 980px)', () => {
  ScrollTrigger.batch(headings, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      batch.forEach((el) => {
        const split = SplitText.create(el, { type: 'words', mask: 'words', tag: 'span' });
        gsap.from(split.words, {
          yPercent: 104,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
          onComplete: () => split.revert(),
        });
      });
    },
  });

  ScrollTrigger.batch('.frame', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        y: 26,
        scale: 0.98,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
  });

  document.querySelectorAll<HTMLElement>(captions).forEach((body) => {
    const copy = body.querySelectorAll(captionParts);
    if (!copy.length) return;
    gsap.from(copy, {
      opacity: 0,
      y: 14,
      duration: 0.45,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: body, start: 'top 92%', once: true },
    });
  });

  ScrollTrigger.batch(rows, {
    start: 'top 94%',
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
  });
});

media.add(motion + ' and (min-width: 981px)', () => {
  // Pure GPU-composited print reveals (no costly per-frame polygon clip-path repaints).
  ScrollTrigger.batch('.showcase__media .frame', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        y: 32,
        scale: 0.98,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
  });

  // Gentle pair-card parallax without jarring skew/rotation snaps.
  document.querySelectorAll<HTMLElement>('.pair-grid').forEach((pair) => {
    pair.querySelectorAll<HTMLElement>('.pair-card').forEach((card, i) => {
      const side = i === 0 ? -1 : 1;
      gsap.from(card, {
        xPercent: side * 3,
        y: 42,
        scale: 0.97,
        transformOrigin: i ? 'left bottom' : 'right bottom',
        ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 62%', scrub: 0.35 },
      });
    });
  });

  // Batched desktop heading entrances that revert SplitText once settled.
  ScrollTrigger.batch(headings, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      batch.forEach((heading) => {
        const split = SplitText.create(heading, { type: 'words,chars', tag: 'span', mask: 'words' });
        gsap.from(split.chars, {
          yPercent: 108,
          rotation: 4,
          duration: 0.56,
          ease: 'power3.out',
          stagger: { amount: Math.min(0.36, split.chars.length * 0.02) },
          onComplete: () => split.revert(),
        });
      });
    },
  });

  document.querySelectorAll<HTMLElement>(captions).forEach((body) => {
    const copy = body.querySelectorAll(captionParts);
    if (!copy.length) return;
    gsap.from(copy, {
      y: 18,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: body, start: 'top 92%', once: true },
    });
  });

  ScrollTrigger.batch(rows, {
    start: 'top 93%',
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
  });
});

media.add(motion + ' and (min-width: 981px) and (min-height: 730px)', () => {
  document.querySelectorAll('.editions').forEach((stack) => {
    const sheets = stack.querySelectorAll<HTMLElement>('.showcase');
    sheets.forEach((next, i) => {
      if (i === 0) return;
      // Smooth damped scrub (0.35s) prevents wheel-step jitter on Firefox & stepped mice.
      gsap.to(sheets[i - 1].children, {
        scale: 0.96,
        y: -10,
        opacity: 0.35,
        transformOrigin: '50% 0%',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 68%', end: 'top 100px', scrub: 0.35 },
      });
    });
  });
});

// Keep native details semantics. Hold the answer open only until its closing
// animation finishes, and refresh ScrollTrigger afterward because height changes.
function animateAnswer(item: HTMLDetailsElement) {
  const summary = item.querySelector('summary')!;
  const text = item.querySelector('p')!;
  let expanded = item.open;
  let slide: Animation | undefined;
  let ink: Animation | undefined;

  function finish() {
    item.open = expanded;
    slide?.cancel();
    ink?.cancel();
    item.removeAttribute('data-closing');
    slide = ink = undefined;
    scheduleRefresh();
  }
  function toggle(event: MouseEvent) {
    event.preventDefault();
    const start = item.offsetHeight;
    expanded = !expanded;
    slide?.cancel();
    ink?.cancel();
    item.open = true;
    item.toggleAttribute('data-closing', !expanded);
    const end = expanded
      ? item.offsetHeight
      : summary.offsetHeight + (item.offsetHeight - item.clientHeight);
    slide = item.animate([{ height: start + 'px' }, { height: end + 'px' }], {
      duration: expanded ? 340 : 250,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
    ink = text.animate(
      [
        { opacity: 0, transform: 'translateY(-10px)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: expanded ? 300 : 160,
        direction: expanded ? 'normal' : 'reverse',
        fill: 'both',
      },
    );
    slide.onfinish = finish;
  }
  summary.addEventListener('click', toggle);
  return () => {
    summary.removeEventListener('click', toggle);
    if (slide) finish();
  };
}
