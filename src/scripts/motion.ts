import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initSiteMotion() {
  // Interactive frame view switchers (always available, zero motion-sickness)
  document.querySelectorAll<HTMLElement>('[data-mockup]').forEach((frame) => {
    const tabs = frame.querySelectorAll<HTMLButtonElement>('[data-tab]');
    const panels = frame.querySelectorAll<HTMLElement>('[data-panel]');
    if (tabs.length < 2) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t.dataset.tab === target;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((panel) => {
          const active = panel.dataset.panel === target;
          panel.classList.toggle('is-active', active);
          panel.setAttribute('aria-hidden', String(!active));
          const video = panel.querySelector('video');
          if (video) {
            if (active) video.play().catch(() => {});
            else video.pause();
          }
        });
      });
    });
  });

  // Respect prefers-reduced-motion strictly
  const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motionQuery.matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    anchors: true,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  const onTick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // One subtle, restrained entrance on load for the hero text block
    const heroCopy = document.querySelector<HTMLElement>('.hero__copy');
    if (heroCopy) {
      gsap.from(heroCopy.children, {
        y: 10,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }

    // Quiet, restrained 10px rise for key sections (no floating parallax or sideways fly-ins)
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 10, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      );
    });

    // Subtle ink line progress along the career timeline
    const inkPath = document.querySelector<SVGPathElement>('#timeline-ink-path');
    if (inkPath) {
      const len = inkPath.getTotalLength();
      gsap.set(inkPath, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(inkPath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 78%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      });
    }
  });

  motionQuery.addEventListener(
    'change',
    () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      mm.revert();
    },
    { once: true },
  );
}
