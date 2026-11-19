import gsap from 'gsap';
import { $ } from './env';

const LABELS: [string, string][] = [
  ['.project', 'Explore'],
  ['.photo-stack', 'Shuffle'],
  ['.big-btn', 'Email'],
];

export function customCursor() {
  const cursor = $('.cursor');
  const label = $('.cursor-label');
  if (!cursor || !label) return;
  document.documentElement.classList.add('has-cursor');
  const x = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
  window.addEventListener('pointermove', (e) => (x(e.clientX), y(e.clientY)), { passive: true });

  document.addEventListener('pointerover', (e) => {
    const target = e.target as Element;
    const labelled = LABELS.find(([selector]) => target.closest(selector));
    cursor.classList.toggle('is-label', !!labelled);
    label.textContent = labelled?.[1] ?? '';
    const big = !labelled && !!target.closest('a, button, input, .hero-title, .contact-title, .section-title');
    cursor.classList.toggle('is-big', big);
  });
  document.addEventListener('pointerleave', () => gsap.to(cursor, { opacity: 0, duration: 0.2 }));
  document.addEventListener('pointerenter', () => gsap.to(cursor, { opacity: 1, duration: 0.2 }));
}

export function magnetic() {
  for (const el of document.querySelectorAll<HTMLElement>('.magnetic')) {
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.35);
      y((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => (x(0), y(0)));
  }
}
