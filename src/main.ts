import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { customCursor, magnetic } from './motion/cursor';
import { $, finePointer, reducedMotion } from './motion/env';
import { introHero, prepareHero, weightWave } from './motion/hero';
import { playLoader } from './motion/loader';
import { marquee } from './motion/marquee';
import { photoStack } from './motion/photos';
import { reveals } from './motion/reveals';
import { skillExplorer } from './motion/skills';
import { smoothScroll } from './motion/smooth';
import { themeToy } from './motion/theme';
import { autoplayCovers, horizontalWork, projectFilters } from './motion/work';

gsap.registerPlugin(ScrollTrigger);

function copyEmail() {
  const button = $<HTMLButtonElement>('.copy');
  const hint = $('.copy-hint');
  if (!button || !hint) return;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
      hint.textContent = 'Copied ✓';
    } catch {
      hint.textContent = 'Press Ctrl+C to copy';
    }
    setTimeout(() => (hint.textContent = 'Copy'), 2200);
  });
}

themeToy();
skillExplorer();
copyEmail();
projectFilters(!reducedMotion);
photoStack(!reducedMotion);
if (!reducedMotion) autoplayCovers();

if (reducedMotion) {
  document.documentElement.classList.add('is-loaded');
} else {
  const chars = prepareHero();
  const lenis = smoothScroll();
  lenis.stop();
  gsap.set(chars, { yPercent: 115 });
  horizontalWork();
  reveals();
  marquee(lenis);
  if (finePointer) {
    customCursor();
    magnetic();
    weightWave(chars);
  }
  playLoader().then(() => {
    gsap.set(chars, { clearProps: 'transform' });
    introHero(chars);
    lenis.start();
    ScrollTrigger.refresh();
  });
}
