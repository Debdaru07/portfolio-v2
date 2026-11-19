import { $, store } from './env';

const KEY = 'dd-accent';
const DEFAULT = '#ff4a1c';
const SWATCHES: [string, string][] = [
  ['Vermilion', '#ff4a1c'],
  ['Electric', '#2b59ff'],
  ['Grass', '#13a24a'],
  ['Violet', '#7c3aed'],
  ['Magenta', '#e11d74'],
  ['Ink', '#0b0b0b'],
];

const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

function hsl(h: number, s: number, l: number): string {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return `#${[f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('')}`;
}

/** Any hue becomes a readable accent: darken until large text on white passes 3:1. */
export function accentFromHue(hue: number): string {
  for (let l = 0.55; l > 0.2; l -= 0.02) {
    const colour = hsl(hue, 0.92, l);
    if (contrast(colour, '#ffffff') >= 3.2) return colour;
  }
  return hsl(hue, 0.92, 0.25);
}

function apply(colour: string, readout: HTMLElement | null) {
  const root = document.documentElement.style;
  const ink = contrast(colour, '#ffffff') >= 4.5 ? '#ffffff' : '#0b0b0b';
  root.setProperty('--accent', colour);
  root.setProperty('--accent-ink', ink);
  if (readout)
    readout.textContent = `Accent ${colour.toUpperCase()} · ${contrast(colour, '#ffffff').toFixed(1)}:1 on white · text on accent: ${ink === '#ffffff' ? 'white' : 'ink'} (${contrast(colour, ink).toFixed(1)}:1)`;
}

export function themeToy() {
  const group = $('.swatches');
  const range = $<HTMLInputElement>('.hue input');
  const reset = $('.play-reset');
  const readout = $('.play-readout');
  if (!group || !range) return;

  const select = (colour: string) => {
    apply(colour, readout);
    store(KEY, colour);
    for (const b of group.querySelectorAll('button')) b.setAttribute('aria-checked', String(b.dataset.colour === colour));
  };

  for (const [name, colour] of SWATCHES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.dataset.colour = colour;
    b.style.setProperty('--c', colour);
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-label', name);
    b.addEventListener('click', () => select(colour));
    group.append(b);
  }
  range.addEventListener('input', () => select(accentFromHue(Number(range.value))));
  reset?.addEventListener('click', () => select(DEFAULT));

  const saved = store(KEY);
  select(saved && /^#[0-9a-f]{6}$/i.test(saved) ? saved : DEFAULT);
}
