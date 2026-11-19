import gsap from 'gsap';
import { $, $$ } from './env';

const fan = (i: number) => ({ rotate: (i - 2) * 4, x: (i - 2) * 10, y: i * -4, zIndex: 10 - i });

/** Tap the stack: the top photo is tossed away and slides back in underneath. */
export function photoStack(animate: boolean) {
  const stack = $('.photo-stack');
  if (!stack) return;
  let order = $$('.photo', stack);
  order.forEach((p, i) => gsap.set(p, { clearProps: 'transform', ...fan(i) }));
  let busy = false;

  const next = () => {
    if (busy) return;
    const [top, ...rest] = order;
    if (!top) return;
    order = [...rest, top];
    if (!animate) {
      order.forEach((p, i) => gsap.set(p, fan(i)));
      return;
    }
    busy = true;
    const dir = Math.random() > 0.5 ? 1 : -1;
    gsap
      .timeline({ onComplete: () => void (busy = false) })
      .to(top, { x: dir * 340, y: -60, rotate: dir * 28, duration: 0.45, ease: 'power3.in' })
      .set(top, { zIndex: 0 })
      .to(top, { ...fan(order.length - 1), duration: 0.7, ease: 'expo.out' });
    rest.forEach((p, i) => gsap.to(p, { ...fan(i), duration: 0.6, ease: 'expo.out', delay: 0.15 }));
  };

  stack.addEventListener('click', next);
  stack.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      next();
    }
  });
}
