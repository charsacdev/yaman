/* Small inline SVG icon set — keeps the design self-contained (no image assets/network calls). */

const ICONS = {
  child: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="14" r="8" fill="currentColor"/>
    <path d="M8 42c0-9.4 7.6-16 16-16s16 6.6 16 16" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,
  shield: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5l16 6v11c0 10-6.8 17.4-16 21-9.2-3.6-16-11-16-21V11l16-6z" fill="currentColor" opacity="0.15"/>
    <path d="M24 5l16 6v11c0 10-6.8 17.4-16 21-9.2-3.6-16-11-16-21V11l16-6z" stroke="currentColor" stroke-width="3"/>
    <path d="M17 24l5 5 9-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  hands: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 26l8-6 10 4 4 8-10 4-12-4z" fill="currentColor" opacity="0.15"/>
    <path d="M6 26l8-6 10 4 4 8-10 4-12-4z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 26l-8-6-10 4-4 8 10 4 12-4z" fill="currentColor" opacity="0.15"/>
    <path d="M42 26l-8-6-10 4-4 8 10 4 12-4z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,
  drop: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5C24 5 10 22 10 31a14 14 0 0028 0C38 22 24 5 24 5z" fill="currentColor" opacity="0.15"/>
    <path d="M24 5C24 5 10 22 10 31a14 14 0 0028 0C38 22 24 5 24 5z" stroke="currentColor" stroke-width="3"/>
  </svg>`,
  heart: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 41S6 29.5 6 17.5C6 11.7 10.7 7 16.5 7c3.6 0 6.9 1.8 8.9 4.6.9-1.3 2.1-2.4 3.5-3.2A11.6 11.6 0 0142 17.5C42 29.5 24 41 24 41z" fill="currentColor"/>
  </svg>`,
  book: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 10c6-3 13-3 18 1v27c-5-4-12-4-18-1V10z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 10c-6-3-13-3-18 1v27c5-4 12-4 18-1V10z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,
  star: `<svg viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4l5.9 12.5L44 18l-10 10 2.4 14.5L24 36l-12.4 6.5L14 28 4 18l14.1-1.5L24 4z"/>
  </svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  lock: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="21" width="28" height="20" rx="4" stroke="currentColor" stroke-width="3"/>
    <path d="M16 21v-6a8 8 0 0116 0v6" stroke="currentColor" stroke-width="3"/>
    <circle cx="24" cy="31" r="2.6" fill="currentColor"/>
  </svg>`,
};

function icon(name, cls) {
  return `<span class="icon ${cls || ""}">${ICONS[name] || ""}</span>`;
}
