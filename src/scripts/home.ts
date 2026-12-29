import { animateCoast } from './coast';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, SplitText);

// Mobile browser chrome changes the viewport height throughout a swipe.
ScrollTrigger.config({ ignoreMobileResize: true });
document.fonts.ready.then(() => ScrollTrigger.refresh(true));

const motion = '(prefers-reduced-motion: no-preference)';
const media = gsap.matchMedia();
const hero = document.querySelector<HTMLElement>('.hero')!;
const headings = '.section-head h2, .journey h2, .faq-head h2, .disciplines h2, .showcase__title-link, .cv-col h3, .archive-strip h3';
const captions = '.showcase__body, .pair-card > div:last-child, .timeline__item';
const rows = '.ledger__row, .hw-note, .cv-row, .faq-item, .archive-strip';
const captionParts = ':scope > :is(p, .link-more, .pair-card__meta), :scope > h3:not(:has(a))';
let firstVisit = matchMedia(motion).matches && !location.hash;

function sunrise() {
  const title = SplitText.create('.hero h1', { type: 'words,chars', mask: 'words', tag: 'span' });
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(title.chars, { yPercent: 108, rotation: 4, stagger: .033, duration: .74, onComplete: () => title.revert() })
    .from('.hero__location', { opacity: 0, x: -18, duration: .65 }, 0)
    .from('.hero__subhead, .hero__actions', { opacity: 0, y: 20, duration: .64, stagger: .09 }, .23)
    .from('.scene__perch > svg', { xPercent: 4, yPercent: 4, rotation: -2, duration: 1.3 }, 0)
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

  const stopCoast = animateCoast(hero);

  gsap.timeline({
    scrollTrigger: { trigger: '.radio-hills', start: 'top bottom', end: 'bottom 42%', scrub: .45 },
    defaults: { ease: 'none' },
  })
    .from('.distant', { y: 90, duration: .8 }, 0)
    .from('.foothills', { y: 40, duration: .8 }, 0)
    .from('.transmission path', { opacity: 0, scale: .55, transformOrigin: 'center', stagger: .08, duration: .25 }, .12)
    .from('.waveform', { drawSVG: '0%', duration: .72 }, .24);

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

  const stopAnswers = Array.from(document.querySelectorAll<HTMLDetailsElement>('.faq-item'), animateAnswer);
  return () => {
    stopCoast();
    stopAnswers.forEach(stop => stop());
  };
});

// Observe the actual on-screen geometry on small layouts. Play once per
// entrance, without rewinding text on inertial scroll or hiding it before JS.
media.add(motion + ' and (max-width: 980px)', (context) => {
  const reveal = context.add('reveal', (element: Element) => {
    if (element.matches(headings)) {
      const split = SplitText.create(element, { type: 'words', mask: 'words', tag: 'span' });
      gsap.from(split.words, {
        yPercent: 106, duration: .55, stagger: .065, ease: 'power3.out',
        onComplete: () => split.revert(),
      });
    } else if (element.matches(captions)) {
      gsap.from(element.querySelectorAll(captionParts), {
        opacity: .15, y: 14, duration: .45, stagger: .055, ease: 'power2.out', clearProps: 'transform,opacity',
      });
    } else {
      const print = element.matches('.frame');
      gsap.from(element, {
        y: print ? 34 : 16, scale: print ? .96 : 1, opacity: print ? .5 : .25,
        duration: print ? .65 : .42, ease: 'power3.out', clearProps: 'transform,opacity',
      });
    }
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!entry.target.matches(':focus-within')) reveal(entry.target);
    }
  });
  document.querySelectorAll([headings, captions, rows, '.frame'].join(',')).forEach(el => observer.observe(el));
  return () => observer.disconnect();
});

media.add(motion + ' and (min-width: 981px)', () => {
  document.querySelectorAll<HTMLElement>('.showcase__media .frame').forEach(revealPrint);

  // Open each pair from the spine, then let the reader scroll past the captions.
  document.querySelectorAll<HTMLElement>('.pair-grid').forEach((pair) => {
    pair.querySelectorAll<HTMLElement>('.pair-card').forEach((card, i) => {
      const side = i === 0 ? -1 : 1;
      gsap.from(card, {
        xPercent: side * 5, y: 66, rotation: side * 3, scale: .93,
        transformOrigin: i ? 'left bottom' : 'right bottom', ease: 'power1.out',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 55%', scrub: .32 },
      });
    });
  });

  document.querySelectorAll<HTMLElement>(headings).forEach((heading) => {
    const split = SplitText.create(heading, { type: 'words,chars', tag: 'span', mask: 'words' });
    gsap.from(split.chars, {
      yPercent: 112, rotation: 6, duration: .62, ease: 'power3.out',
      stagger: { amount: Math.min(.48, split.chars.length * .025) },
      scrollTrigger: { trigger: heading, start: 'top 97%', toggleActions: 'play none none reset' },
    });
  });

  document.querySelectorAll<HTMLElement>(captions).forEach((body) => {
    const copy = body.querySelectorAll(captionParts);
    if (!copy.length) return;
    gsap.from(copy, {
      y: 22, opacity: 0, duration: .55, stagger: .09, ease: 'power2.out',
      scrollTrigger: { trigger: body, start: 'top 98%', toggleActions: 'play none none reset' },
    });
  });

  // Separate triggers keep the order natural when the grids become a single column.
  document.querySelectorAll<HTMLElement>(rows).forEach((row) => {
    gsap.from(row, {
      x: row.matches('.ledger__row') ? -32 : 0,
      y: row.matches('.ledger__row') ? 0 : 28,
      opacity: .15, duration: .58, ease: 'power3.out',
      delay: row.matches('.hw-note') ? Array.from(row.parentElement!.children).indexOf(row) * .1 : 0,
      scrollTrigger: { trigger: row, start: 'clamp(top 92%)', toggleActions: 'play none none reset' },
    });
  });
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

media.add(motion + ' and (min-width: 981px) and (min-height: 730px)', () => {
  document.querySelectorAll('.editions').forEach((stack) => {
    const sheets = stack.querySelectorAll<HTMLElement>('.showcase');
    sheets.forEach((next, i) => {
      if (i === 0) return;
      // The outer sheet stays opaque while the outgoing print recedes.
      gsap.to(sheets[i - 1].children, {
        scale: .93, rotation: i % 2 ? -1.5 : 1.5, opacity: .25,
        transformOrigin: '50% 0%', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 66%', end: 'top 100px', scrub: true },
      });
    });
  });
});

// Keep native details semantics. Hold the answer open only until its closing
// animation finishes, and reverse from the current height on a second click.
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
  }
  function toggle(event: MouseEvent) {
    event.preventDefault();
    const start = item.offsetHeight;
    expanded = !expanded;
    slide?.cancel();
    ink?.cancel();
    item.open = true;
    item.toggleAttribute('data-closing', !expanded);
    const end = expanded ? item.offsetHeight : summary.offsetHeight + (item.offsetHeight - item.clientHeight);
    slide = item.animate([{ height: start + 'px' }, { height: end + 'px' }], {
      duration: expanded ? 390 : 285, easing: 'cubic-bezier(.22,.8,.26,1)',
    });
    ink = text.animate([
      { opacity: 0, transform: 'translateY(-12px)' },
      { opacity: 1, transform: 'none' },
    ], {
      duration: expanded ? 340 : 180, direction: expanded ? 'normal' : 'reverse', fill: 'both',
    });
    slide.onfinish = finish;
  }
  summary.addEventListener('click', toggle);
  return () => {
    summary.removeEventListener('click', toggle);
    if (slide) finish();
  };
}
