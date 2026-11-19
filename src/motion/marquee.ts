import gsap from 'gsap';
import type Lenis from 'lenis';
import { $$ } from './env';

/** Two rows drift in opposite directions; scrolling pushes them faster and flips their heading. */
export function marquee(lenis: Lenis | null) {
  const rows = $$('.mq-track').map((track) => ({
    track,
    set: track.querySelector<HTMLElement>('.mq-set')!,
    sign: track.classList.contains('is-reverse') ? 1 : -1,
    x: 0,
  }));
  const stars = $$('.mq-star');
  let heading = 1;
  let boost = 0;
  lenis?.on('scroll', (l: Lenis) => {
    if (l.direction) heading = l.direction;
    boost = Math.min(Math.abs(l.velocity) * 0.6, 14);
  });

  gsap.ticker.add((_t, delta) => {
    const step = (0.9 + boost) * (delta / 16.7) * heading;
    boost *= 0.92;
    for (const row of rows) {
      const width = row.set.offsetWidth;
      if (!width) continue;
      row.x = (row.x + step * row.sign) % width;
      if (row.x > 0) row.x -= width;
      row.track.style.transform = `translate3d(${row.x}px,0,0)`;
    }
    const spin = (performance.now() / 20) % 360;
    stars.forEach((s) => (s.style.transform = `rotate(${spin * heading}deg)`));
  });
}
