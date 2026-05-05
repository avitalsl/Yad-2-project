#!/usr/bin/env node
// Repair src/assets/icons.svg: strip the stray leading ">" inside each symbol body
// (artifact of the migration script's inner-extraction), and normalize whitespace
// so each <path> is indented 4 spaces inside its <symbol>.

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const path = resolve(process.argv[2] ?? 'src/assets/icons.svg');
const original = readFileSync(path, 'utf8');

// Match <symbol id="X" ...>BODY</symbol> and rewrite BODY.
const fixed = original.replace(
  /(<symbol\s[^>]*>)([\s\S]*?)(<\/symbol>)/g,
  (_, open, body, close) => {
    // Drop a leading "  >" line if present, plus any leading blank lines.
    let cleaned = body.replace(/^\s*>\s*\n?/, '');
    // Collect inner shape elements verbatim, then re-indent each line by 4 spaces.
    cleaned = cleaned
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => '    ' + line)
      .join('\n');
    return `${open}\n${cleaned}\n  ${close}`;
  },
);

writeFileSync(path, fixed);
console.log(`fixed ${path}`);
