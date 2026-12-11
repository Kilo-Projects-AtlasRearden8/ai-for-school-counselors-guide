import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const siteDir = path.join(root, 'site');

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}
function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

const mdFiles = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort();
const htmlFiles = fs
  .readdirSync(siteDir)
  .filter((f) => f.endsWith('.html'))
  .sort();

function stripMd(text) {
  return text
    .replace(/#{1,6}\s+/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/[*_]{1,2}/g, '')
    .replace(/>{1,2}\s*/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/[-=~]{3,}/g, ' ');
}
function wordCount(text) {
  return stripMd(text).split(/\s+/).filter((w) => w.length > 0).length;
}

test('README.md exists', () => {
  assert.ok(exists('README.md'));
});
test('README.md has a Usage section', () => {
  assert.match(read('README.md'), /^## Usage/m);
});
test('README.md has copy-paste commands', () => {
  const blocks = read('README.md').match(/```[\s\S]*?```/g) || [];
  assert.ok(blocks.length >= 2, `found ${blocks.length} code blocks`);
});
test('README.md credits Asdale Dynamics, LLC', () => {
  assert.ok(read('README.md').includes('Asdale Dynamics, LLC'));
});
test('LICENSE exists with exact copyright line', () => {
  assert.ok(read('LICENSE').includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
});
test('docs contains 3+ markdown guides', () => {
  assert.ok(mdFiles.length >= 3, `found ${mdFiles.length}`);
});
test('docs contain 3000+ words total', () => {
  const total = mdFiles.reduce((sum, f) => sum + wordCount(read(path.join('docs', f))), 0);
  assert.ok(total >= 3000, `total words: ${total}`);
});
test('no stubs, TODOs, or placeholder content', () => {
  const files = [
    'README.md',
    'LICENSE',
    'package.json',
    ...mdFiles.map((f) => path.join('docs', f)),
    ...htmlFiles.map((f) => path.join('site', f)),
    path.join('site', 'css', 'style.css'),
  ];
  for (const rel of files) {
    const text = read(rel);
    assert.ok(
      !/\bTODO\b|\bFIXME\b|\bXXX\b|lorem ipsum|stub/i.test(text),
      `${rel} contains stub/TODO/placeholder marker`
    );
  }
});
test('privacy rule warns against pasting student names and grades', () => {
  const joined = mdFiles.map((f) => read(path.join('docs', f))).join('\n');
  assert.ok(/never paste/i.test(joined));
  assert.ok(/student names/i.test(joined) || /grades/i.test(joined));
});
test('MIT LICENSE is present', () => {
  assert.ok(read('LICENSE').includes('MIT License'));
});
test('HTML site has a page for each guide', () => {
  const expected = [
    'index',
    'recommendation-letters',
    'student-summary-notes',
    'event-flyers',
    'parent-emails',
    'privacy-and-safety',
    'free-ai-tools',
  ];
  for (const name of expected) {
    assert.ok(exists(path.join('site', name + '.html')), `missing site/${name}.html`);
  }
});
test('site CSS exists', () => {
  assert.ok(exists(path.join('site', 'css', 'style.css')));
});

function mdLinks(rel) {
  const text = read(rel);
  const links = [];
  const re = /\[([^\]]*)\]\(([^)#][^)]*)\)/g;
  let m;
  while ((m = re.exec(text))) links.push(m[2]);
  return links;
}

test('docs local links resolve to existing files', () => {
  for (const f of mdFiles) {
    const base = path.dirname(path.join(docsDir, f));
    for (const href of mdLinks(path.join('docs', f))) {
      const target = path.resolve(base, href);
      assert.ok(fs.existsSync(target), `broken link in docs/${f}: ${href}`);
    }
  }
});

function htmlLinks(rel) {
  const text = read(rel);
  const links = [];
  const re = /href="([^"]+)"/g;
  let m;
  while ((m = re.exec(text))) links.push(m[1]);
  return links;
}

test('HTML local links resolve to existing files', () => {
  for (const f of htmlFiles) {
    const base = siteDir;
    for (const href of htmlLinks(path.join('site', f))) {
      if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) continue;
      const target = path.resolve(base, href);
      assert.ok(fs.existsSync(target), `broken link in site/${f}: ${href}`);
    }
  }
});

test('site pages link to one another', () => {
  let linksFound = 0;
  for (const f of htmlFiles) {
    const text = read(path.join('site', f));
    for (const other of htmlFiles) {
      if (other === f) continue;
      if (text.includes(other)) linksFound += 1;
    }
  }
  assert.ok(linksFound > 0, 'no cross-page links found');
});

test('package.json exposes npm test', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.scripts && pkg.scripts.test, 'missing test script');
  assert.ok(String(pkg.scripts.test).includes('node --test'));
});
