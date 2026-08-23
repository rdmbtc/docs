#!/usr/bin/env node
/**
 * MDX build-guard for the Puls docs site.
 *
 * Compiles every *.mdx page with the same MDX parser family Mintlify uses and
 * fails loudly on acorn-level errors (e.g. "<3 days" parsed as a JSX tag, raw
 * "<500ms" in prose). Run manually or via the pre-push hook:
 *
 *   node scripts/check-mdx.mjs            # whole site
 *   node scripts/check-mdx.mdx path.mdx   # single file
 */
import { compile } from '@mdx-js/mdx';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import remarkMath from 'remark-math';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      walk(full, out);
    } else if (/\.mdx?$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const targets = process.argv.slice(2).length > 0
  ? process.argv.slice(2)
  : walk(ROOT);

let failed = 0;
for (const file of targets) {
  const rel = path.relative(ROOT, file);
  let src;
  try {
    src = fs.readFileSync(file, 'utf8');
  } catch {
    continue; // deleted between glob and read
  }
  try {
    await compile(src, {
      outputFormat: 'function-body',
      development: false,
      remarkPlugins: [remarkMath], // Mintlify renders $…$ math — parse it the same way
    });
    console.log(`  ok   ${rel}`);
  } catch (e) {
    failed++;
    const place = e.place?.line ? ` (line ${e.place.line}, col ${e.place.column})` : '';
    console.error(`  FAIL ${rel}${place}`);
    console.error('       ' + String(e.message || e).slice(0, 200));
  }
}

if (failed > 0) {
  console.error(`\n✖ ${failed} file(s) failed MDX compilation — fix before pushing.`);
  process.exit(1);
}
console.log(`\n✔ all ${targets.length} MDX files compile`);
