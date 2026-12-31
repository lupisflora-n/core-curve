import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

// Use the same public files as GitHub Pages. Never copy the source tree.
const { include } = JSON.parse(await readFile('_config.yml', 'utf8'));
// GitHub Pages serves the untagged source. Netlify uses this script without --vercel.
const analytics = process.argv.includes('--vercel') &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
const googleTag = `    <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XEPVXQ1FEW"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-XEPVXQ1FEW');
</script>`;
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
  if (file === 'index.html' && analytics) {
    const html = await readFile(file, 'utf8');
    if (!html.includes('<head>')) throw new Error('Missing document head');
    await writeFile('dist/index.html', html.replace('<head>', '<head>\n' + googleTag));
  } else {
    await copyFile(file, 'dist/' + file);
  }
}
