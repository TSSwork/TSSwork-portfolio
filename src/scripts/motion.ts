import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initSiteMotion() {
  // 1. Interactive Mockup View Switcher (works regardless of reduced-motion)
  document.querySelectorAll<HTMLElement>('[data-mockup]').forEach((mockup) => {
    const tabs = mockup.querySelectorAll<HTMLButtonElement>('[data-tab]');
    const panels = mockup.querySelectorAll<HTMLElement>('[data-panel]');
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

  // 2. Scroll progress vermilion hairline
  const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
  const updateProgress = () => {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 3. Respect reduced-motion strictly for Lenis & GSAP movement
  const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motionQuery.matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    anchors: true,
    smoothWheel: true,
  });

  lenis.on('scroll', () => {
    ScrollTrigger.update();
    updateProgress();
  });

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Hero 4-layer Ukiyo-e coastal woodblock parallax
    const hero = document.querySelector<HTMLElement>('.hero');
    if (hero) {
      const heroST = {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      };
      gsap.to('.scene__dawn', { yPercent: 18, ease: 'none', scrollTrigger: heroST });
      gsap.to('.scene__coast', { yPercent: 9, ease: 'none', scrollTrigger: heroST });
      gsap.to('.scene__bough', { yPercent: -6, xPercent: 2, ease: 'none', scrollTrigger: heroST });
      gsap.to('.scene__fisher', { yPercent: -11, xPercent: -2, ease: 'none', scrollTrigger: heroST });

      // Subtle damped spring-like pointer drift on desktop fine pointers only
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const qDawnX = gsap.quickTo('.scene__dawn', 'x', { duration: 0.9, ease: 'power3.out' });
        const qCoastX = gsap.quickTo('.scene__coast', 'x', { duration: 0.8, ease: 'power3.out' });
        const qBoughX = gsap.quickTo('.scene__bough', 'x', { duration: 0.65, ease: 'power3.out' });
        const qFisherX = gsap.quickTo('.scene__fisher', 'x', { duration: 0.55, ease: 'power3.out' });
        const qFisherY = gsap.quickTo('.scene__fisher', 'y', { duration: 0.55, ease: 'power3.out' });

        hero.addEventListener('pointermove', (e) => {
          const rect = hero.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          qDawnX(nx * -8);
          qCoastX(nx * -14);
          qBoughX(nx * 10);
          qFisherX(nx * 16);
          qFisherY(ny * 8);
        });
        hero.addEventListener('pointerleave', () => {
          qDawnX(0);
          qCoastX(0);
          qBoughX(0);
          qFisherX(0);
          qFisherY(0);
        });
      }
    }

    // Editorial ink-curtain & gentle rise reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      const mode = el.dataset.reveal;
      if (mode === 'curtain') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 10% 0)', y: 24, opacity: 0.01 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      } else {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        );
      }
    });

    // Staggered rows in ledgers / grids
    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 18, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        },
      );
    });

    // Scroll-drawn career timeline ink path (Plane-Window inspired)
    const inkPath = document.querySelector<SVGPathElement>('#timeline-ink-path');
    if (inkPath) {
      const len = inkPath.getTotalLength();
      gsap.set(inkPath, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(inkPath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 76%',
          end: 'bottom 68%',
          scrub: 0.5,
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
