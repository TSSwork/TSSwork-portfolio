import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isPerfDegraded, onPerfDegrade, startPerfGuard } from './perfGuard';

gsap.registerPlugin(ScrollTrigger);
// Required by Lenis + GSAP so frame-time spikes never jump scroll sync.
gsap.ticker.lagSmoothing(0);
ScrollTrigger.config({ ignoreMobileResize: true });

const preference = matchMedia('(prefers-reduced-motion: no-preference)');

let refreshTimer: number | undefined;
let activeCleanup: (() => void) | undefined;
let globalsBound = false;

export function scheduleRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
}

function initTabs(list: HTMLElement) {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);
  const caption = list.closest('.case-stage')?.querySelector('.case-caption');
  let active = 0;

  function select(index: number) {
    if (active === index) return;
    const direction = Math.sign(index - active);
    const start = tabs[active].getBoundingClientRect();
    active = index;
    const panel = panels[index];

    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      tab.classList.toggle('is-active', selected);
      panels[i].classList.toggle('is-active', selected);
      panels[i].setAttribute('aria-hidden', String(!selected));
      if (!selected) panels[i].querySelector('video')?.pause();
    });

    if (caption) {
      caption.textContent =
        panel.querySelector('img')?.alt ||
        panel.querySelector('video')?.getAttribute('aria-label') ||
        '';
    }
    if (preference.matches) {
      const end = tabs[index].getBoundingClientRect();
      try {
        tabs[index].animate(
          [
            {
              transform: `translate(${start.x - end.x}px, ${start.bottom - end.bottom}px) scaleX(${start.width / (end.width || 1)})`,
            },
            { transform: 'none' },
          ],
          { pseudoElement: '::after', duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      } catch {
        // Browsers without pseudoElement WAAPI support fall back cleanly.
      }
      const parts = panel.matches('.track-panel') ? Array.from(panel.children) : [panel];
      gsap.fromTo(
        parts,
        { opacity: 0.25, x: direction * 18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        },
      );
    }
    if (panel.matches('.track-panel')) scheduleRefresh();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      const keys: Record<string, number> = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const index = keys[event.key];
      tabs[index].focus();
      select(index);
    });
  });
}

function initVideo(video: HTMLVideoElement) {
  let visible = false;
  let manuallyPaused = false;
  const sync = () => {
    if (!visible || !preference.matches) video.pause();
    else if (!manuallyPaused) video.play().catch(() => {});
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.4;
      sync();
    },
    { threshold: 0.4 },
  );
  observer.observe(video);
  video.addEventListener('pause', () => {
    manuallyPaused = visible && preference.matches && !!video.closest('.is-active');
  });
  video.addEventListener('play', () => {
    manuallyPaused = false;
  });
  preference.addEventListener('change', sync);
  return () => {
    observer.disconnect();
    preference.removeEventListener('change', sync);
  };
}

// Cross-browser scroll progress & below-the-fold batched reveals (Chrome + Firefox + Safari).
function initScrollChoreography() {
  const bar = document.querySelector<HTMLElement>('.scroll-progress');
  if (bar) {
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      },
    );
  }

  const foldCutoff = window.innerHeight * 0.95;
  const batchGroups = [
    { selector: '.case-story h2, .case-gallery figure, .case-highlights li', y: 18, stagger: 0.05 },
    { selector: '.site-footer__lead, .footer-col', y: 16, stagger: 0.06 },
  ];

  batchGroups.forEach(({ selector, y, stagger }) => {
    const items = gsap.utils
      .toArray<HTMLElement>(selector)
      .filter((el) => el.getBoundingClientRect().top > foldCutoff);
    if (!items.length) return;
    ScrollTrigger.batch(items, {
      start: 'top 96%',
      once: true,
      onEnter: (batch) => {
        gsap.from(batch, {
          opacity: 0,
          y,
          duration: 0.48,
          stagger,
          ease: 'power3.out',
          overwrite: true,
          clearProps: 'transform,opacity',
        });
      },
    });
  });

  const cards = gsap.utils
    .toArray<HTMLElement>('.work-card')
    .filter((el) => !el.hidden && el.getBoundingClientRect().top > foldCutoff);
  if (cards.length) {
    ScrollTrigger.batch(cards, {
      start: 'top 96%',
      once: true,
      onEnter: (batch) => {
        const shown = (batch as HTMLElement[]).filter((el) => !el.hidden);
        if (!shown.length) return;
        gsap.from(shown, {
          opacity: 0,
          y: 20,
          duration: 0.46,
          stagger: 0.045,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        });
      },
    });
  }
}

export function teardownSiteMotion() {
  activeCleanup?.();
  activeCleanup = undefined;
  window.clearTimeout(refreshTimer);
}

export function initSiteMotion() {
  // Home may already have registered triggers during this same astro:page-load.
  // Only revert the site context, never the global ScrollTrigger registry.
  teardownSiteMotion();

  document.querySelectorAll<HTMLElement>('[role=tablist]').forEach(initTabs);
  const stopVideos = Array.from(document.querySelectorAll<HTMLVideoElement>('.frame video'), initVideo);

  if (!globalsBound) {
    globalsBound = true;
    document.fonts.ready.then(() => scheduleRefresh());
    window.addEventListener('layoutchange', scheduleRefresh);
  }

  const mm = gsap.matchMedia();
  mm.add(preference.media, () => {
    startPerfGuard();

    let lenis: Lenis | undefined;
    let tick: ((t: number) => void) | undefined;

    function destroyLenis() {
      if (tick) {
        gsap.ticker.remove(tick);
        tick = undefined;
      }
      lenis?.destroy();
      lenis = undefined;
    }

    if (!isPerfDegraded()) {
      lenis = new Lenis({
        lerp: 0.12,
        wheelMultiplier: 0.95,
        smoothWheel: true,
      });
      tick = (t: number) => lenis?.raf(t * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
    }

    // If live FPS ever dips toward 30fps, hand scroll straight to the native GPU compositor thread.
    const stopPerf = onPerfDegrade(destroyLenis);

    initScrollChoreography();

    function navigate(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.shiftKey ||
        event.metaKey ||
        event.altKey ||
        event.button !== 0 ||
        !(event.target instanceof Element)
      ) {
        return;
      }
      const link = event.target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (
        !link ||
        link.target ||
        link.origin !== location.origin ||
        link.pathname !== location.pathname ||
        link.search !== location.search
      ) {
        return;
      }
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, {
          duration: 0.85,
          immediate: !event.detail,
          easing: gsap.parseEase('power2.inOut'),
        });
      } else {
        target.scrollIntoView({ behavior: event.detail ? 'smooth' : 'auto' });
      }
    }
    document.addEventListener('click', navigate);
    return () => {
      stopPerf();
      document.removeEventListener('click', navigate);
      destroyLenis();
    };
  });

  scheduleRefresh();

  activeCleanup = () => {
    stopVideos.forEach((stop) => stop());
    mm.revert();
  };
}
