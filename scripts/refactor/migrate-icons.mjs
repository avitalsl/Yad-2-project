#!/usr/bin/env node
// One-off migration: extract inline <svg> blocks from target HTML files and
// replace them with <app-icon name="..." />. Builds src/assets/icons.svg as a sprite.
//
// Each "recipe" maps a unique substring of a path d= to a sprite symbol id.
// We anchor on d= because it is the most stable way to identify an inline SVG
// across components without relying on classes or comments.

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] ?? '.');

// d-string anchors: any inline <svg> whose innerHTML contains the substring
// becomes <app-icon name="<id>" />. Substrings are unique per icon.
const RECIPES = [
  // ad-page primary
  { id: 'share',          anchor: 'M15 5.734a2 2 0 104 0 2 2 0 00-4 0zm2 3.5' },
  { id: 'door',           anchor: 'M4 20.67a.75.75 0 01.75-.75h14.5' }, // also reused for "doors" feature
  { id: 'floor',          anchor: 'M4.547 20.423h14.846a1 1 0 001-.987' },
  { id: 'sqm',            anchor: 'M5 21.5h13a3 3 0 003-3v-13a3 3 0 00-3-3' },
  { id: 'map-pin',        anchor: 'M9.25 9a2.75 2.75 0 115.5 0 2.75 2.75 0 01-5.5 0' },
  { id: 'info',           anchor: 'M12 21.75c5.523 0 10-4.477 10-10s-4.477-10-10-10' },
  { id: 'chevron-left',   anchor: 'M15.014 17.884a.75.75 0 01-.98 1.13' },
  // feature icons (shared between search-bar and ad-page)
  { id: 'feature-parking',       anchor: 'M4 20.75a.75.75 0 010 1.5h16a.75.75 0 010-1.5H4z' },
  { id: 'feature-elevator',      anchor: 'M8 6.98a2.75 2.75 0 00-2.75 2.75v11' },
  { id: 'feature-saferoom',      anchor: 'M17.265 3.712l-5.012-1.671' },
  { id: 'feature-balcony',       anchor: 'M6.25 6.75A2.75 2.75 0 019 4h6a2.75 2.75 0 012.75 2.75' },
  { id: 'feature-ac',            anchor: 'M7.5 9a.5.5 0 000 1h9a.5.5 0 000-1h-9z' },
  { id: 'feature-storage',       anchor: 'M4.821 8.786a.75.75 0 01.75-.75H18.43' },
  { id: 'feature-renovated',     anchor: 'M4.125 3.658c0-.966.783-1.75 1.75-1.75' },
  { id: 'feature-accessibility', anchor: 'M9.473 5.818a.884.884 0 100-1.769' },
  { id: 'feature-bars',          anchor: 'M3.75 6.643A2.893 2.893 0 016.643 3.75' },
  { id: 'feature-furnished',     anchor: 'M6.898 5.5c-.772 0-1.398.626-1.398 1.398' },
  { id: 'feature-exclusive',     anchor: 'M12.486 1.75h-.472a.77.77 0 00-.027 0H6.98' },
  { id: 'feature-pets',          anchor: 'M8.26 3a2.482 2.482 0 00-2.02 1.034' },
  { id: 'feature-roommates',     anchor: 'M11.334 7.85a4.051 4.051 0 10-5.854 3.627' },
  // ad-page only (extra)
  { id: 'feature-snowflake',     anchor: 'M13.108 3.736a.736.736 0 00-1.472 0v1.023' },
  { id: 'feature-solar',         anchor: 'M9.642 1.981a.75.75 0 01.654.739' },
  // search-bar (extra)
  { id: 'type-apartments',       anchor: 'M4.2 4.31v16.11h2v-3.5a1 1 0 011-1' },
  { id: 'type-houses',           anchor: 'M12.14 3.505l-.168-.005-.163.01' },
  { id: 'type-other',            anchor: 'M19.562 3.504a.75.75 0 00-1.124 0' },
  { id: 'filters-sliders',       anchor: 'M3.72973 7.19595H13.8034' },
  { id: 'alert-bell-plus',       anchor: 'M5.55 15.542c.043-.14.086-.298' },
  // ad-page (extra)
  { id: 'phone',                 anchor: 'M7.593 15.288c2.83 3.255 5.719 5.086' },
  { id: 'message',               anchor: 'M8.81 17.093V19.95a.02.02 0 00.036.012' },
];

const TARGETS = [
  'src/app/pages/ad-page/ad-page.component.html',
  'src/app/components/search-bar/search-bar.component.html',
];

// Match a complete inline <svg ...>...</svg> block (no nesting in our sources).
const SVG_BLOCK = /(^[ \t]*)<svg\b[^>]*>[\s\S]*?<\/svg>/gm;

const collected = new Map(); // id -> raw inner SVG markup (paths only)

for (const rel of TARGETS) {
  const path = resolve(root, rel);
  const original = readFileSync(path, 'utf8');
  let changed = original;

  changed = changed.replace(SVG_BLOCK, (block, indent) => {
    const recipe = RECIPES.find(r => block.includes(r.anchor));
    if (!recipe) return block; // leave unmatched SVGs alone (e.g. the chart)

    if (!collected.has(recipe.id)) {
      // The matched block starts with the captured indent, so we need to find
      // the open tag position in the block (not just its length) before slicing.
      const openMatch = block.match(/<svg\b[^>]*>/);
      const open = openMatch[0];
      const start = block.indexOf(open) + open.length;
      const end = block.lastIndexOf('</svg>');
      const inner = block.slice(start, end).trim();
      // Try to keep a reasonable viewBox; fall back to 0 0 24 24
      const vb = open.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 24 24';
      collected.set(recipe.id, { inner, viewBox: vb });
    }

    return `${indent}<app-icon name="${recipe.id}" />`;
  });

  if (changed !== original) {
    writeFileSync(path, changed);
    const before = original.split('\n').length;
    const after = changed.split('\n').length;
    console.log(`${rel}: ${before} -> ${after} lines`);
  } else {
    console.log(`${rel}: unchanged`);
  }
}

// Build sprite. Preserve order from RECIPES so reading the file makes sense.
const symbols = [];
for (const r of RECIPES) {
  const got = collected.get(r.id);
  if (!got) {
    console.warn(`! sprite: no source SVG matched anchor for "${r.id}" — skipping`);
    continue;
  }
  symbols.push(`  <symbol id="${r.id}" viewBox="${got.viewBox}" fill="none">\n    ${got.inner.replace(/\n/g, '\n    ')}\n  </symbol>`);
}

// Preserve any pre-existing chevron-down / check symbols that were added manually.
const spritePath = resolve(root, 'src/assets/icons.svg');
const existing = readFileSync(spritePath, 'utf8');
const existingSymbols = [...existing.matchAll(/<symbol[\s\S]*?<\/symbol>/g)].map(m => m[0]);
const existingIds = new Set(existingSymbols.map(s => s.match(/id="([^"]+)"/)[1]));
const newIds = new Set(collected.keys());

const merged = [
  ...existingSymbols.map(s => '  ' + s.replace(/\n/g, '\n  ')),
  ...symbols.filter(s => {
    const id = s.match(/id="([^"]+)"/)[1];
    return !existingIds.has(id);
  }),
];

const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
${merged.join('\n')}
</svg>
`;
writeFileSync(spritePath, sprite);
console.log(`sprite: ${merged.length} symbols (added ${[...newIds].filter(id => !existingIds.has(id)).length})`);
