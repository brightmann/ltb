import { mkdir, readFile, writeFile } from 'node:fs/promises';

const postsDir = new URL('../content/posts/', import.meta.url);
const outputDir = new URL('../src/content/generated/', import.meta.url);
const entries = JSON.parse(await readFile(new URL('index.json', postsDir), 'utf8'));

if (!Array.isArray(entries)) throw new Error('content/posts/index.json must be an array');
const ids = new Set();
const posts = [];

for (const { id, title, description = '', date, file, cover = '', category = '', tags = [] } of entries) {
  if (!Number.isSafeInteger(id) || id < 1 || ids.has(id)) throw new Error(`Invalid or duplicate post ID: ${id}`);
  ids.add(id);
  if (typeof title !== 'string' || !title.trim() ||
      typeof file !== 'string' || !/^[a-z0-9][a-z0-9_-]*\.md$/i.test(file) ||
      typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T.*Z)?$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      [description, cover, category].some(value => typeof value !== 'string') ||
      !Array.isArray(tags) || tags.some(tag => typeof tag !== 'string' || !tag.trim())) {
    throw new Error(`Invalid metadata for post ${id}`);
  }
  if (cover && !/^\/(?!\/)/.test(cover) && !/^https:\/\//.test(cover)) throw new Error(`Invalid cover for post ${id}`);
  const content = await readFile(new URL(file, postsDir), 'utf8');
  if (!content.trim()) throw new Error(`Empty Markdown in post ${id}`);
  posts.push({ id, title, description, createTime: String(Date.parse(date)), cover, category, tags: [...new Set(tags)], content });
}

posts.sort((a, b) => Number(b.createTime) - Number(a.createTime) || b.id - a.id);
await mkdir(outputDir, { recursive: true });
await writeFile(new URL('posts.json', outputDir), `${JSON.stringify(posts)}\n`);
