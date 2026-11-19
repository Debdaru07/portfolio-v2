import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $$ } from './env';

export function smoothScroll(): Lenis {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  const nav = document.querySelector('.nav');
  lenis.on('scroll', (l: Lenis) => {
    nav?.classList.toggle('is-scrolled', l.scroll > 40);
    if (l.direction) nav?.classList.toggle('is-hidden', l.direction === 1 && l.scroll > 160);
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  for (const link of $$<HTMLAnchorElement>('a[href^="#"]')) {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href')!;
      const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      event.preventDefault();
      lenis.scrollTo(target, { duration: 1.4 });
    });
  }
  return lenis;
}
