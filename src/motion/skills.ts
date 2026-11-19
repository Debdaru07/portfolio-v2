import { projects, roles } from '../content';
import { $, $$ } from './env';

const ALIASES: Record<string, string[]> = {
  Dart: ['Flutter'],
  'Node.js': ['Fastify', 'Node'],
  'OpenAI GPT': ['GPT'],
  'Assistants API': ['Assistants'],
  'LLM integration': ['GPT', 'Whisper', 'AI'],
  'Claude Code': ['Claude'],
  CSS: ['React'],
  Vite: ['React'],
};

function usedIn(skill: string): string[] {
  const needles = [skill, ...(ALIASES[skill] ?? [])].map((n) => n.toLowerCase());
  const hit = (text: string) => needles.some((n) => text.toLowerCase().includes(n));
  const fromProjects = projects.filter((p) => hit([...p.stack, ...p.points, p.tagline].join(' '))).map((p) => p.name);
  const fromRoles = roles.filter((r) => hit(r.points.join(' '))).map((r) => (r.client ? r.client.split(' · ')[0]! : r.org));
  return [...new Set([...fromRoles, ...fromProjects])];
}

/** Tap a tool: it lights up, the projects that use it light their stack chip, and a line names them. */
export function skillExplorer() {
  const readout = $('.skill-used');
  const chips = $$<HTMLButtonElement>('.skill');
  let current: string | null = null;

  for (const chip of chips) {
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('click', () => {
      const skill = chip.dataset.skill ?? '';
      current = current === skill ? null : skill;
      chips.forEach((c) => {
        const on = c.dataset.skill === current;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      for (const li of $$('.project-stack li')) li.classList.toggle('is-match', !!current && li.textContent === current);
      if (!readout) return;
      if (!current) return void (readout.textContent = '');
      const places = usedIn(current);
      readout.textContent = places.length ? `${current} → ${places.join(' · ')}` : `${current} → part of my day-to-day toolkit`;
    });
  }
}
