// Start the delay on first view so lazy images off screen don't look stalled.
export function watchProjectImages() {
  if (!('IntersectionObserver' in window)) return;

  const pending = new Map<HTMLImageElement, number>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const image = entry.target as HTMLImageElement;
      if (!entry.isIntersecting) continue;
      observer.unobserve(image);
      if (image.complete) continue;

      const timer = window.setTimeout(() => {
        if (!image.complete) image.dataset.skeleton = '';
      }, 350);
      pending.set(image, timer);
      image.addEventListener('load', clear);
      image.addEventListener('error', clear);
    }
  });

  function clear(this: HTMLImageElement) {
    window.clearTimeout(pending.get(this));
    pending.delete(this);
    delete this.dataset.skeleton;
    this.removeEventListener('load', clear);
    this.removeEventListener('error', clear);
  }

  document.querySelectorAll<HTMLImageElement>('.frame__panel img, .work-card__thumb img, .case-gallery img')
    .forEach((image) => {
      if (!image.complete) observer.observe(image);
    });

  document.addEventListener('astro:before-swap', () => {
    observer.disconnect();
    for (const image of pending.keys()) clear.call(image);
  }, { once: true });
}
