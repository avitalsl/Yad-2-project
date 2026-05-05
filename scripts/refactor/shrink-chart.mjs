#!/usr/bin/env node
// Replace the inline x-axis ticks, y-axis ticks, and line layer in
// ad-page.component.html with concise @for-driven SVG. The chart data lives in
// ad-page.component.ts (chartXTicks, chartYTicks, chartLinePath).

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const path = resolve('src/app/pages/ad-page/ad-page.component.html');
const src = readFileSync(path, 'utf8');

// Anchor: from the xAxis opening <g> ... through the closing </g> of the line layer.
// The marker that ends the block is the literal "<g class=\"recharts-layer\"></g>\n            </g>"
// directly before "</svg>".
const startMarker = '<g class="recharts-layer recharts-cartesian-axis recharts-xAxis xAxis">';
const endMarker = '<g class="recharts-layer"></g>\n            </g>';

const startIdx = src.indexOf(startMarker);
const endIdx = src.indexOf(endMarker, startIdx);
if (startIdx === -1 || endIdx === -1) {
  console.error('chart anchors not found');
  process.exit(1);
}
const after = endIdx + endMarker.length;

const replacement = `<g class="recharts-layer recharts-cartesian-axis recharts-xAxis xAxis">
              <g class="recharts-cartesian-axis-ticks">
                @for (tick of chartXTicks; track tick.x) {
                  <g class="recharts-layer recharts-cartesian-axis-tick">
                    <text font-size="12" [attr.x]="tick.x" y="301" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="rgb(54, 54, 54)">
                      <tspan [attr.x]="tick.x" dy="0.71em">{{ tick.label }}</tspan>
                    </text>
                  </g>
                }
              </g>
            </g>
            <g class="recharts-layer recharts-cartesian-axis recharts-yAxis yAxis">
              <g class="recharts-cartesian-axis-ticks">
                @for (tick of chartYTicks; track tick.y) {
                  <g class="recharts-layer recharts-cartesian-axis-tick">
                    <text font-size="12" x="17" [attr.y]="tick.y" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="rgb(54, 54, 54)">
                      <tspan x="17" dy="0.355em">{{ tick.label }}</tspan>
                    </text>
                  </g>
                }
              </g>
            </g>
            <g class="recharts-layer recharts-line">
              <path stroke="#FF7100" fill="none" stroke-width="3" class="recharts-curve recharts-line-curve" [attr.d]="chartLinePath"></path>
              <g class="recharts-layer"></g>
            </g>`;

const out = src.slice(0, startIdx) + replacement + src.slice(after);
writeFileSync(path, out);
const before = src.split('\n').length;
const afterLines = out.split('\n').length;
console.log(`ad-page.component.html: ${before} -> ${afterLines} lines (chart shrunk)`);
