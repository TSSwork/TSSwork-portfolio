import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const preference = matchMedia('(prefers-reduced-motion: no-preference)');

function initTabs(list: HTMLElement) {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')!)!);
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
      caption.textContent = panel.querySelector('img')?.alt ||
        panel.querySelector('video')?.getAttribute('aria-label') || '';
    }
    if (preference.matches) {
      const end = tabs[index].getBoundingClientRect();
      tabs[index].animate([
        { transform: `translate(${start.x - end.x}px,${start.bottom - end.bottom}px) scaleX(${start.width/end.width})` },
        { transform: 'none' },
      ], { pseudoElement: '::after', duration: 235, easing: 'ease-out' });
      const parts = panel.matches('.track-panel') ? panel.children : [panel];
      Array.from(parts).forEach((part, i) => {
        part.animate([
          { opacity: .35, transform: `translateX(${direction * 24}px)` },
          { opacity: 1, transform: 'none' },
        ], { duration: 280, delay: 35 * i, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.25,1)' });
      });
    }
    if (panel.matches('.track-panel')) ScrollTrigger.refresh();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      const keys: Record<string, number> = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0, End: tabs.length - 1,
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
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .4;
    sync();
  }, { threshold: .4 });
  observer.observe(video);
  video.addEventListener('pause', () => {
    manuallyPaused = visible && preference.matches && !!video.closest('.is-active');
  });
  video.addEventListener('play', () => { manuallyPaused = false; });
  preference.addEventListener('change', sync);
}

export function initSiteMotion() {
  document.querySelectorAll<HTMLElement>('[role=tablist]').forEach(initTabs);
  document.querySelectorAll<HTMLVideoElement>('.frame video').forEach(initVideo);

  gsap.matchMedia().add(preference.media, () => {
    const lenis = new Lenis({ lerp: .115, smoothWheel: true });
    const tick = (t: number) => lenis.raf(t * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey ||
          event.button !== 0 || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!link || link.target || link.origin !== location.origin ||
          link.pathname !== location.pathname || link.search !== location.search) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      // A sticky header click or browser restoration can move the window between frames.
      lenis.resize();
      lenis.scrollTo(target, { duration: .95, immediate: !event.detail, easing: gsap.parseEase('power2.inOut') });
    }
    document.addEventListener('click', navigate);
    return () => {
      document.removeEventListener('click', navigate);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });
}
