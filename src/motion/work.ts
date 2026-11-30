import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$ } from './env';

export function projectFilters(animate: boolean) {
  const cards = $$('.project');
  const chips = $$<HTMLButtonElement>('.filters .chip');
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter ?? 'all';
      chips.forEach((c) => {
        c.classList.toggle('is-on', c === chip);
        c.setAttribute('aria-pressed', String(c === chip));
      });
      const shown = cards.filter((card) => filter === 'all' || (card.dataset.cats ?? '').split(' ').includes(filter));
      cards.forEach((card) => card.classList.toggle('is-hidden', !shown.includes(card)));
      ScrollTrigger.refresh();
      if (animate) gsap.fromTo(shown, { y: 30, opacity: 0, rotate: 1.5 }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05, overwrite: true });
    });
  }
}

/** Touch screens can't hover, so scrolling covers play while mostly in view. */
export function autoplayCovers() {
  if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-playing', e.isIntersecting)),
    { threshold: 0.6 },
  );
  $$('.project').forEach((card) => card.querySelector('.cover-scroll') && io.observe(card));
}

/** Desktop: the work section pins and the cards travel sideways with scroll. */
export function horizontalWork() {
  const pin = $('.work-pin');
  const track = $('.work-track');
  if (!pin || !track) return;
  gsap.matchMedia().add('(min-width: 1024px)', () => {
    document.documentElement.classList.add('is-motion');
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
    const tilt = $$('.project').map((card) =>
      gsap.fromTo(card, { rotate: 0.6 }, { rotate: -0.6, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }),
    );
    return () => {
      tilt.forEach((t) => t.kill());
      document.documentElement.classList.remove('is-motion');
    };
  });
}
