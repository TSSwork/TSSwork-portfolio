const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const easing = 'cubic-bezier(.22, .75, .2, 1)';

// Reveal the inverse lettering through the moving highlight. Only the real
// buttons are interactive, and the ordinary active styles take over at rest.
export function slideHighlight(from: HTMLButtonElement, to: HTMLButtonElement) {
  if (!motion.matches || from === to || !Element.prototype.animate) return;
  const list = to.parentElement!;
  const previous = list.querySelector<HTMLElement>(':scope > .tab-sweep');
  const radius = getComputedStyle(to).borderRadius;
  const clip = (button: HTMLElement) => {
    const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = button;
    return `inset(${y}px ${list.clientWidth - x - w}px ${list.clientHeight - y - h}px ${x}px round ${radius})`;
  };
  const start = previous ? getComputedStyle(previous).clipPath : clip(from);
  const end = clip(to);
  previous?.remove();

  const layer = document.createElement('div');
  layer.className = 'tab-sweep';
  layer.setAttribute('aria-hidden', 'true');
  for (const button of list.querySelectorAll(':scope > button')) {
    const label = document.createElement('span');
    for (const child of button.childNodes) label.append(child.cloneNode(true));
    layer.append(label);
  }
  list.append(layer);
  const slide = layer.animate([{ clipPath: start }, { clipPath: end }], {
    duration: 420,
    easing,
    fill: 'both',
  });
  slide.onfinish = slide.oncancel = () => layer.remove();
}

export function revealContent(items: Element[], direction: number) {
  if (!motion.matches || !direction || !Element.prototype.animate) return;
  items.forEach((item, i) => {
    // A new selection can return to a panel before its previous fade finishes.
    item.getAnimations().find((animation) => animation.id === 'tab-entry')?.cancel();
    item.animate(
      [
        { opacity: 0, translate: `${direction * 32}px 0` },
        { opacity: 1, translate: '0 0' },
      ],
      { id: 'tab-entry', duration: 390, delay: Math.min(i, 4) * 35, easing, fill: 'backwards' },
    );
  });
}
