import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$ } from './env';

function splitWords(el: HTMLElement) {
  const words: HTMLElement[] = [];
  for (const node of [...el.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      const fragment = document.createDocumentFragment();
      for (const part of (node.textContent ?? '').split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) fragment.append(part);
        else {
          const mask = document.createElement('span');
          mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em';
          const inner = document.createElement('span');
          inner.style.display = 'inline-block';
          inner.textContent = part;
          mask.append(inner);
          fragment.append(mask);
          words.push(inner);
        }
      }
      node.replaceWith(fragment);
    } else if (node instanceof HTMLElement) {
      const mask = document.createElement('span');
      mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em';
      node.replaceWith(mask);
      mask.append(node);
      node.style.display = 'inline-block';
      words.push(node);
    }
  }
  return words;
}

export function reveals() {
  for (const title of $$('.section-title, .contact-title')) {
    const words = splitWords(title);
    gsap.from(words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: title, start: 'top 85%' } });
  }

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.fromTo(batch, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });
  gsap.set('[data-reveal]', { opacity: 0 });

  for (const el of $$('.count')) {
    const to = Number(el.dataset.to ?? 0);
    const state = { n: 0 };
    el.textContent = '0';
    gsap.to(state, {
      n: to,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => void (el.textContent = String(Math.round(state.n))),
    });
  }

  const line = $('.roles-line');
  if (line) {
    gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.roles', start: 'top 70%', end: 'bottom 70%', scrub: true } });
  }

  gsap.to('.hero-title', { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  gsap.from('.big-btn', { scale: 0, rotate: -90, duration: 1.2, ease: 'elastic.out(1, 0.5)', scrollTrigger: { trigger: '.contact-actions', start: 'top 90%' } });
}
