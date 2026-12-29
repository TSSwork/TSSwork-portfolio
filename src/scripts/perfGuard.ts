import { gsap } from 'gsap';

const TARGET_MAX_FRAME_MS = 31; // Step down proactively before dropping below 30 fps
const WINDOW_SIZE = 24;
const MAX_VALID_DT_MS = 250; // Ignore background tab wakeups / idle pauses

let degraded = false;
let started = false;
let activeUntil = 0;
let lastTime = 0;
const samples: number[] = [];
const listeners = new Set<() => void>();

export function isPerfDegraded(): boolean {
  return degraded;
}

export function markMotionActive(durationMs = 1800) {
  activeUntil = Math.max(activeUntil, performance.now() + durationMs);
}

export function onPerfDegrade(fn: () => void): () => void {
  if (degraded) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function triggerDegrade() {
  if (degraded) return;
  degraded = true;
  document.documentElement.classList.add('perf-low');
  gsap.ticker.remove(sampleFrame);
  listeners.forEach((fn) => fn());
  listeners.clear();
}

function sampleFrame() {
  const now = performance.now();
  if (document.visibilityState !== 'visible') {
    lastTime = now;
    samples.length = 0;
    return;
  }
  const dt = lastTime ? now - lastTime : 16.67;
  lastTime = now;

  if (now > activeUntil || dt <= 0 || dt > MAX_VALID_DT_MS) {
    samples.length = 0;
    return;
  }

  samples.push(dt);
  if (samples.length > WINDOW_SIZE) samples.shift();

  if (samples.length === WINDOW_SIZE) {
    let sum = 0;
    for (let i = 0; i < samples.length; i++) sum += samples[i];
    if (sum / samples.length > TARGET_MAX_FRAME_MS) {
      triggerDegrade();
    }
  }
}

export function startPerfGuard() {
  if (started || degraded) return;
  started = true;

  // Proactively avoid heavy ambient loops on very low-core devices or data-saver mode.
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) {
    triggerDegrade();
    return;
  }

  const bump = () => markMotionActive(1200);
  window.addEventListener('scroll', bump, { passive: true });
  window.addEventListener('wheel', bump, { passive: true });
  window.addEventListener('pointermove', bump, { passive: true });
  document.addEventListener('astro:page-load', () => markMotionActive(2200));

  markMotionActive(2500);
  lastTime = performance.now();
  gsap.ticker.add(sampleFrame);
}
