import { animateCoast } from './coast';
import { scheduleRefresh } from './motion';
import { isPerfDegraded, markMotionActive, onPerfDegrade } from './perfGuard';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const motion = '(prefers-reduced-motion: no-preference)';
const headings =
  '.section-head h2, .journey h2, .faq-head h2, .disciplines h2, .showcase__title-link, .timeline-col__head h3, .gh-block__intro h3, .archive-strip h3';
const captions = '.showcase__body, .pair-card > div:last-child, .timeline__item';
const rows = '.ledger__row, .hw-note, .gh-card, .faq-item, .archive-strip';
const captionParts = ':scope > :is(p, .link-more), :scope > h3:not(:has(a))';

let homeCleanup: (() => void) | undefined;

// Choreographed hero assembly — GPU-composited WebP layers & SplitText title build together smoothly at 60fps.
function sunrise() {
  markMotionActive(2400);
  const degraded = isPerfDegraded();
  const titleEl = document.querySelector<HTMLElement>('.hero h1');
  const title =
    !degraded && titleEl
      ? SplitText.create(titleEl, { type: 'words,chars', mask: 'words', tag: 'span' })
      : undefined;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from(
    '.sun',
    { y: 120, scale: 0.9, opacity: 0, transformOrigin: 'center', duration: 1.05, clearProps: 'opacity' },
    0,
  )
    .from(
      '.cloud',
      { x: (i) => (i % 2 ? -72 : 64), opacity: 0, duration: 1.2, stagger: 0.05, clearProps: 'opacity' },
      0.04,
    )
    .from('.scene__sea', { y: 36, opacity: 0, duration: 0.85, clearProps: 'transform,opacity' }, 0.08)
    .from(
      '.scene__bough, .scene__fisher-wrap',
      { xPercent: 7, yPercent: 5, rotation: -2.4, opacity: 0, duration: 0.95, stagger: 0.08, clearProps: 'opacity' },
      0.14,
    )
    .from(
      '.flock path',
      { x: -56, y: 28, opacity: 0, stagger: 0.06, duration: 1.15, clearProps: 'opacity' },
      0.2,
    )
    .from('.hero__location', { opacity: 0, x: -18, duration: 0.52, clearProps: 'transform,opacity' }, 0.08);

  if (title) {
    tl.from(
      title.chars,
      {
        yPercent: 108,
        rotation: 3,
        opacity: 0,
        stagger: 0.025,
        duration: 0.62,
        onComplete: () => title.revert(),
      },
      0.14,
    );
  } else if (titleEl) {
    tl.from(titleEl, { opacity: 0, y: 18, duration: 0.5, clearProps: 'transform,opacity' }, 0.14);
  }

  tl.from(
    '.hero__subhead, .hero__actions, .hero__profiles',
    { opacity: 0, y: 16, duration: 0.52, stagger: 0.08, clearProps: 'transform,opacity' },
    0.34,
  );

  if (!degraded) {
    const wings = gsap.utils.toArray<SVGPathElement>('.flock path');
    const wingTweens = wings.map((wing, i) =>
      gsap.to(wing, {
        morphSVG: 'M-32 16Q-11 -6 0 1Q16 -5 32 16Q12 3 0 8Q-10 2 -32 16Z',
        duration: 0.48 + 0.05 * i,
        repeat: 3,
        yoyo: true,
        delay: 0.22 + i * 0.12,
        ease: 'sine.inOut',
      }),
    );
    return onPerfDegrade(() => wingTweens.forEach((tw) => tw.kill()));
  }
}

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
      duration: expanded ? 320 : 230,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
    ink = text.animate(
      [
        { opacity: 0, transform: 'translateY(-10px)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: expanded ? 280 : 150,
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

function revealPrint(frame: HTMLElement) {
  gsap.fromTo(
    frame,
    {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 42%, 0% 23%)',
      y: 24,
    },
    {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      y: 0,
      ease: 'power1.out',
      clearProps: 'clipPath,transform',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'top 64%', scrub: 0.24, once: true },
    },
  );
}

function initHome() {
  homeCleanup?.();
  homeCleanup = undefined;

  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;

  const media = gsap.matchMedia();

  media.add(motion, () => {
    const stopSunrise = !location.hash && scrollY < 120 ? sunrise() : undefined;

    // Pure GPU-composited hero scroll parallax (no SVG re-rasterization; WebP textures + sky layer).
    const heroScroll = gsap
      .timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.25 },
        defaults: { duration: 1, ease: 'none' },
      })
      .to('.scene__sky', { yPercent: 28 }, 0)
      .to('.scene__sea', { yPercent: 12 }, 0)
      .to('.hero__copy', { yPercent: 8 }, 0);

    const stopCoast = animateCoast(hero);

    gsap
      .timeline({
        scrollTrigger: { trigger: '.radio-hills', start: 'top bottom', end: 'bottom 45%', scrub: 0.3 },
        defaults: { ease: 'none' },
      })
      .from('.distant', { y: 64, duration: 0.8 }, 0)
      .from('.foothills', { y: 28, duration: 0.8 }, 0)
      .from(
        '.transmission path',
        { opacity: 0, scale: 0.65, transformOrigin: 'center', stagger: 0.08, duration: 0.25 },
        0.12,
      )
      .from('.waveform', { drawSVG: '0%', duration: 0.72 }, 0.24);

    gsap.from('#timeline-ink-path', {
      drawSVG: '0%',
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 67%', end: 'bottom 67%', scrub: 0.2 },
    });
    document.querySelectorAll('.timeline__item').forEach((item) => {
      gsap.to(item.querySelector('.timeline__dot'), {
        backgroundColor: 'var(--signal)',
        scale: 1.3,
        duration: 0.22,
        scrollTrigger: { trigger: item, start: 'top 67%', toggleActions: 'play none none reverse' },
      });
    });

    const stopOnDegrade = onPerfDegrade(() => {
      heroScroll.scrollTrigger?.kill();
      heroScroll.kill();
    });

    const stopAnswers = Array.from(document.querySelectorAll<HTMLDetailsElement>('.faq-item'), animateAnswer);
    return () => {
      stopSunrise?.();
      stopOnDegrade();
      stopCoast();
      stopAnswers.forEach((stop) => stop());
    };
  });

  // Observe the actual on-screen geometry on small layouts. Play once per
  // element, without rewinding text on inertial scroll or hiding it before JS.
  media.add(motion + ' and (max-width: 980px)', (context) => {
    const reveal = context.add('reveal', (element: Element) => {
      if (element.matches(headings)) {
        const split = SplitText.create(element, { type: 'words', mask: 'words', tag: 'span' });
        gsap.from(split.words, {
          yPercent: 106,
          duration: 0.55,
          stagger: 0.065,
          ease: 'power3.out',
          onComplete: () => split.revert(),
        });
      } else if (element.matches(captions)) {
        gsap.from(element.querySelectorAll(captionParts), {
          opacity: 0.15,
          y: 14,
          duration: 0.45,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      } else {
        const print = element.matches('.frame');
        gsap.from(element, {
          y: print ? 34 : 16,
          scale: print ? 0.96 : 1,
          opacity: print ? 0.5 : 0.25,
          duration: print ? 0.65 : 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!entry.target.matches(':focus-within')) reveal(entry.target);
      }
    });
    document
      .querySelectorAll([headings, captions, rows, '.frame'].join(','))
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  media.add(motion + ' and (min-width: 981px)', () => {
    document.querySelectorAll<HTMLElement>('.showcase__media .frame').forEach(revealPrint);

    // Open each pair from the spine, then let the reader scroll past the captions.
    document.querySelectorAll<HTMLElement>('.pair-grid').forEach((pair) => {
      pair.querySelectorAll<HTMLElement>('.pair-card').forEach((card, i) => {
        const side = i === 0 ? -1 : 1;
        gsap.from(card, {
          xPercent: side * 5,
          y: 66,
          rotation: side * 3,
          scale: 0.93,
          transformOrigin: i ? 'left bottom' : 'right bottom',
          ease: 'power1.out',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 55%', scrub: 0.32 },
        });
      });
    });

    document.querySelectorAll<HTMLElement>(headings).forEach((heading) => {
      const split = SplitText.create(heading, { type: 'words,chars', tag: 'span', mask: 'words' });
      gsap.from(split.chars, {
        immediateRender: false,
        yPercent: 112,
        rotation: 6,
        duration: 0.62,
        ease: 'power3.out',
        stagger: { amount: Math.min(0.48, split.chars.length * 0.025) },
        scrollTrigger: { trigger: heading, start: 'top 97%', toggleActions: 'play none none reset' },
      });
    });

    document.querySelectorAll<HTMLElement>(captions).forEach((body) => {
      const copy = body.querySelectorAll(captionParts);
      if (!copy.length) return;
      gsap.from(copy, {
        immediateRender: false,
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        scrollTrigger: { trigger: body, start: 'top 98%', toggleActions: 'play none none reset' },
      });
    });

    // Separate triggers keep the order natural when the grids become a single column.
    document.querySelectorAll<HTMLElement>(rows).forEach((row) => {
      gsap.from(row, {
        immediateRender: false,
        x: row.matches('.ledger__row') ? -32 : 0,
        y: row.matches('.ledger__row') ? 0 : 28,
        opacity: 0.15,
        duration: 0.58,
        ease: 'power3.out',
        delay: row.matches('.hw-note') ? Array.from(row.parentElement!.children).indexOf(row) * 0.1 : 0,
        scrollTrigger: { trigger: row, start: 'clamp(top 92%)', toggleActions: 'play none none reset' },
      });
    });
  });

  media.add(motion + ' and (min-width: 981px) and (min-height: 660px)', () => {
    document.querySelectorAll('.editions').forEach((stack) => {
      const sheets = stack.querySelectorAll<HTMLElement>('.showcase');
      sheets.forEach((next, i) => {
        if (i === 0) return;
        // Animate the outgoing contents so the sticky layout stays in normal flow.
        gsap.to(sheets[i - 1].children, {
          scale: 0.93,
          rotation: i % 2 ? -1.5 : 1.5,
          opacity: 0,
          transformOrigin: '50% 0%',
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: () => 'top ' + Math.min(innerHeight * 0.66, 730) + 'px',
            end: 'top 100px',
            scrub: true,
          },
        });
      });
    });
  });

  homeCleanup = () => media.revert();
}

document.addEventListener('astro:before-swap', () => {
  homeCleanup?.();
  homeCleanup = undefined;
});

document.addEventListener('astro:page-load', initHome);
