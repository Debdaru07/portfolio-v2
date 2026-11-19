import { categories, earlier, education, marquee, profile, projects, roles, skills, stats, type Project } from './content';

const esc = (value: string) => value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const two = (n: number) => String(n).padStart(2, '0');

const external = (href: string, label: string, cls = '') =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="arrow" aria-hidden="true">↗</span></a>`;

export function heroTitle(): string {
  const lines = [
    [{ t: 'I build' }, { t: 'products', em: false }],
    [{ t: 'people', em: true }, { t: 'actually' }],
    [{ t: 'use', dot: true }],
  ];
  return lines
    .map(
      (words) =>
        `<span class="hero-line">${words
          .map((w) => `<span class="hero-word${'em' in w && w.em ? ' is-serif' : ''}">${esc(w.t)}${'dot' in w && w.dot ? '<span class="hero-dot">.</span>' : ''}</span>`)
          .join(' ')}</span>`,
    )
    .join('');
}

export function marqueeRow(reverse = false): string {
  const items = (reverse ? [...marquee].reverse() : marquee).map((m) => `<span class="mq-item">${esc(m)}</span><span class="mq-star" aria-hidden="true">✳</span>`).join('');
  return `<div class="mq-track${reverse ? ' is-reverse' : ''}" aria-hidden="true"><div class="mq-set">${items}</div><div class="mq-set">${items}</div></div>`;
}

export function statsGrid(): string {
  return stats
    .map(
      (s) => `<div class="stat" data-reveal>
        <span class="stat-num"><span class="count" data-to="${s.value}">${s.value}</span>${esc(s.suffix)}</span>
        <span class="stat-label mono">${esc(s.label)}</span>
      </div>`,
    )
    .join('');
}

export function rolesList(): string {
  return roles
    .map(
      (r, i) => `<article class="role" data-reveal>
        <div class="role-meta mono"><span>${esc(r.dates)}</span><span class="role-place">${esc(r.place)}</span></div>
        <div class="role-body">
          <h3 class="role-title"><span class="role-index mono">${two(i + 1)}</span>${esc(r.title)}</h3>
          <p class="role-org"><strong>${esc(r.org)}</strong>${r.client ? ` <span class="serif">for ${esc(r.client)}</span>` : ''}</p>
          <ul class="role-points">${r.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      </article>`,
    )
    .join('');
}

function projectCard(p: Project, i: number): string {
  return `<article class="project" data-cats="${p.categories.join(' ')}" data-stack="${esc(p.stack.join('|'))}" style="--p-bg:${p.colour};--p-ink:${p.ink}" tabindex="0">
    <div class="project-cover">
      <span class="project-no mono">${two(i + 1)}</span>
      <span class="project-status mono">${esc(p.status)}</span>
      <span class="project-glyph" aria-hidden="true">${esc(p.glyph)}</span>
    </div>
    <div class="project-body">
      <h3 class="project-name">${esc(p.name)}</h3>
      <p class="project-tagline serif">${esc(p.tagline)}</p>
      <ul class="project-points">${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <ul class="project-stack mono" aria-label="Built with">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      ${p.link ? external(p.link.href, p.link.label, 'project-link mono') : `<span class="project-link mono is-muted">${p.status === 'Private' || p.status === 'In QA' ? 'Private repo · demo on request' : 'Client work'}</span>`}
    </div>
  </article>`;
}

export function projectFilters(): string {
  return categories
    .map((c, i) => `<button type="button" class="chip mono${i === 0 ? ' is-on' : ''}" data-filter="${c.id}" aria-pressed="${i === 0}">${esc(c.label)}</button>`)
    .join('');
}

export function projectCards(): string {
  return projects.map(projectCard).join('');
}

export function earlierList(): string {
  return earlier
    .map((e) => `<li>${e.href ? external(e.href, e.name) : `<span>${esc(e.name)}</span>`}<span class="serif"> — ${esc(e.note)}</span></li>`)
    .join('');
}

export function skillGroups(): string {
  return skills
    .map(
      (g) => `<div class="skill-group" data-reveal>
        <h3 class="mono skill-head">${esc(g.group)}</h3>
        <div class="skill-chips">${g.items.map((s) => `<button type="button" class="skill" data-skill="${esc(s)}">${esc(s)}</button>`).join('')}</div>
      </div>`,
    )
    .join('');
}

export function educationList(): string {
  return education
    .map(
      (e) => `<article class="edu" data-reveal>
        <p class="mono edu-org">${esc(e.org)}</p>
        <h3 class="edu-title">${esc(e.title)}</h3>
        <p class="serif edu-note">${esc(e.note)}</p>
      </article>`,
    )
    .join('');
}

export function photoStack(): string {
  const photos: [string, string][] = [
    ['trip-2', 'Debdaru adjusting sunglasses in front of snow-capped Himalayan peaks'],
    ['trip-5', 'Debdaru eating noodles at a mountain food truck'],
    ['trip-3', 'Debdaru looking away from the camera, mountains in the background'],
    ['trip-7', 'Debdaru on a mountain trip'],
    ['trip-1', 'Debdaru on a mountain trip'],
  ];
  return photos
    .map(([file, alt], i) => `<figure class="photo" style="--i:${i}"><img src="/photos/${file}.webp" alt="${esc(alt)}" width="750" height="1000" loading="lazy" decoding="async" draggable="false"></figure>`)
    .join('');
}

export const replacements: Record<string, () => string> = {
  'hero-title': heroTitle,
  'marquee-a': () => marqueeRow(false),
  'marquee-b': () => marqueeRow(true),
  stats: statsGrid,
  roles: rolesList,
  filters: projectFilters,
  projects: projectCards,
  earlier: earlierList,
  skills: skillGroups,
  education: educationList,
  photos: photoStack,
  intro: () => esc(profile.intro),
  email: () => esc(profile.email),
  linkedin: () => esc(profile.linkedin),
  github: () => esc(profile.github),
  resume: () => esc(profile.resume),
  year: () => String(new Date().getFullYear()),
};
