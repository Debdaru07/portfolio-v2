import gsap from 'gsap';
import { $ } from './env';

const SEEN = 'dd-loader-seen';

export function playLoader(): Promise<void> {
  const loader = $('.loader');
  const count = $('.loader-count');
  const done = () => document.documentElement.classList.add('is-loaded');
  if (!loader || !count) return Promise.resolve(done());

  let seen = false;
  try {
    seen = sessionStorage.getItem(SEEN) === '1';
    sessionStorage.setItem(SEEN, '1');
  } catch {}

  loader.style.animation = 'none';
  const counter = { n: 0 };
  return new Promise((resolve) => {
    gsap
      .timeline({ onComplete: () => (done(), resolve()) })
      .to(counter, {
        n: 100,
        duration: seen ? 0.35 : 1.1,
        ease: 'power2.inOut',
        onUpdate: () => void (count.textContent = String(Math.round(counter.n)).padStart(2, '0')),
      })
      .to(loader, { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, '+=0.1');
  });
}
