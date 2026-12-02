/* SPDX-License-Identifier: BSD-3-Clause */
/**
 * build-feed.mts — Indexes all blog articles, books, showcases, evidence & kids stories
 * into flat `posts/<uuid>/meta.json` + root `feed.json`.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve('.');

function deterministicUuid(key: string): string {
  const h = createHash('sha256').update(`awesome-os/blog:${key}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

function extractTitle(htmlPath: string, fallback: string): string {
  try {
    const txt = readFileSync(htmlPath, 'utf8');
    const m = /<title>([^<]+)<\/title>/i.exec(txt) ?? /<h1[^>]*>([^<]+)<\/h1>/i.exec(txt);
    if (m) return m[1].trim().replace(/\s+/g, ' ');
  } catch { /* ignore */ }
  return fallback.replace(/\.html$/i, '').replace(/[-_]+/g, ' ');
}

function walkHtml(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === '.github' || name === 'posts' || name === 'legacy-site') continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walkHtml(full, acc);
    else if (name.endsWith('.html') && !(dir === ROOT && name === 'index.html')) acc.push(full);
  }
  return acc;
}

const files = walkHtml(ROOT).sort();
const items: Array<{
  id: string;
  title: string;
  category: string;
  labels: string[];
  url: string;
  metaPath: string;
}> = [];

for (const abs of files) {
  const rel = relative(ROOT, abs).replace(/\\/g, '/');
  if (rel.endsWith('/index.html')) continue;
  const top = rel.includes('/') ? rel.split('/')[0] : 'dev-history';
  const category =
    top === 'book' ? 'Book'
    : top === 'showcase' ? 'Showcase'
    : top === 'evidence' ? 'Evidence'
    : top === 'kids' ? 'Kids & Stories'
    : 'Dev History';

  const labels = [top];
  if (rel.includes('young-frank')) labels.push('young-frank');
  if (rel.includes('history-of-computers')) labels.push('history-of-computers');
  if (rel.includes('abi') || rel.includes('b8g')) labels.push('b8g-abi');
  if (rel.includes('chromium') || rel.includes('browser')) labels.push('browser');

  const id = deterministicUuid(rel);
  const title = extractTitle(abs, rel.split('/').pop() ?? rel);
  const metaDir = join(ROOT, 'posts', id);
  mkdirSync(metaDir, { recursive: true });

  const meta = { id, title, category, labels: [...new Set(labels)], url: `./${rel}`, source: rel };
  writeFileSync(join(metaDir, 'meta.json'), `${JSON.stringify(meta, null, 2)}\n`);
  items.push({ id, title, category, labels: meta.labels, url: meta.url, metaPath: `./posts/${id}/meta.json` });
}

const categories = [...new Set(items.map((i) => i.category))];
writeFileSync(
  join(ROOT, 'feed.json'),
  `${JSON.stringify({ schema: 'awesome-os.blog-feed.v1', total: items.length, categories, items }, null, 2)}\n`,
);
console.log(`[build-feed] Indexed ${items.length} posts into flat posts/<uuid>/meta.json + feed.json (${categories.join(', ')})`);
