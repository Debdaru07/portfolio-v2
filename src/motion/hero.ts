import gsap from 'gsap';
import { $, $$ } from './env';

function splitChars(word: HTMLElement): HTMLElement[] {
  const chars: HTMLElement[] = [];
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        for (const letter of child.textContent ?? '') {
          const span = document.createElement('span');
          span.className = 'char';
          span.textContent = letter === ' ' ? ' ' : letter;
          span.setAttribute('aria-hidden', 'true');
          fragment.append(span);
          chars.push(span);
        }
        child.replaceWith(fragment);
      } else walk(child);
    }
  };
  walk(word);
  return chars;
}

export function prepareHero(): HTMLElement[] {
  const title = $('.hero-title');
  if (!title) return [];
  title.setAttribute('aria-label', title.textContent?.replace(/\s+/g, ' ').trim() ?? '');
  return $$('.hero-word', title).flatMap(splitChars);
}

export function introHero(chars: HTMLElement[]): gsap.core.Timeline {
  return gsap
    .timeline()
    .from(chars, { yPercent: 115, rotate: 8, duration: 1.1, ease: 'expo.out', stagger: 0.022 })
    .from('.hero-eyebrow, .hero-foot', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, '-=0.7');
}

/** Letters near the pointer lose weight and lift, like breath on glass. */
export function weightWave(chars: HTMLElement[]) {
  const sans = chars.filter((c) => !c.closest('.is-serif'));
  const serif = chars.filter((c) => c.closest('.is-serif'));
  const hero = $('.hero');
  if (!hero) return;
  let px = -9999;
  let py = -9999;
  let active = false;
  hero.addEventListener('pointermove', (e) => ((px = e.clientX), (py = e.clientY), (active = true)));
  hero.addEventListener('pointerleave', () => ((px = py = -9999), (active = true)));

  gsap.ticker.add(() => {
    if (!active) return;
    let moving = false;
    const radius = Math.max(160, window.innerWidth * 0.14);
    const apply = (c: HTMLElement, serifChar: boolean) => {
      const r = c.getBoundingClientRect();
      const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / radius);
      const ease = t * t * (3 - 2 * t);
      if (!serifChar) c.style.fontVariationSettings = `'wght' ${Math.round(800 - ease * 560)}`;
      c.style.translate = `0 ${(-ease * 0.08).toFixed(3)}em`;
      c.style.scale = String(1 + ease * (serifChar ? 0.12 : 0.04));
      if (ease > 0.001) moving = true;
    };
    sans.forEach((c) => apply(c, false));
    serif.forEach((c) => apply(c, true));
    if (!moving && px < -1000) active = false;
  });
}
