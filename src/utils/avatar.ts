/**
 * Deterministic, self-contained avatars.
 *
 * The runtime is documented as a leak-free container (see THREAT_MODEL.md), so
 * portraits must not be fetched from third-party CDNs: those requests fail in an
 * air-gapped deployment and disclose the operator's IP and referrer when they do
 * succeed. Each avatar is rendered locally as an SVG data URI instead.
 */

const PALETTE = [
  ['#4a3a22', '#d4af37'],
  ['#1e3a2f', '#6ee7b7'],
  ['#2b1f3d', '#c4b5fd'],
  ['#3d1f26', '#fda4af'],
  ['#1c2b3d', '#7dd3fc'],
  ['#3a2e1d', '#f0e2c8'],
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function initials(seed: string): string {
  const words = seed.trim().split(/[\s._\-#]+/).filter(Boolean);
  if (words.length === 0) return '??';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Builds a monogram avatar as an inline SVG data URI. The same seed always
 * yields the same colours, so an operator keeps a stable portrait across views.
 */
export function localAvatar(seed: string): string {
  const hash = hashSeed(seed || 'anonymous');
  const [background, foreground] = PALETTE[hash % PALETTE.length];
  const label = initials(seed || '??');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="${background}"/><stop offset="100%" stop-color="#120f0a"/>
</linearGradient></defs>
<rect width="96" height="96" fill="url(#g)"/>
<circle cx="48" cy="48" r="40" fill="none" stroke="${foreground}" stroke-opacity="0.35" stroke-width="2"/>
<text x="48" y="49" fill="${foreground}" font-family="Georgia, serif" font-size="34" font-weight="bold"
 text-anchor="middle" dominant-baseline="central">${label}</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
