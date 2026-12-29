import { copyFile, mkdir, readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';

// Use the same public files as GitHub Pages. Never copy the source tree.
const { include } = JSON.parse(await readFile('_config.yml', 'utf8'));
await mkdir('dist', { recursive: true });
for (const entry of await readdir('dist', { withFileTypes: true })) {
  if (!entry.isFile() || !include.includes(entry.name)) {
    throw new Error('Unexpected entry in the site output directory');
  }
}
for (const file of include) {
  if (basename(file) !== file || !/\.(html|css|js|txt|xml|jpg|png|webp)$/.test(file)) {
    throw new Error('Invalid public asset name');
  }
  await copyFile(file, 'dist/' + file);
}
