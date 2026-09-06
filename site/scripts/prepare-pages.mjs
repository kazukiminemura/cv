import { cp, mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const built = join(root, 'dist/client');
const output = join(root, 'out');
await mkdir(output, { recursive: true });
for (const name of ['index.html', 'index.rsc', 'favicon.svg', 'KazukiMinemura_CV.pdf']) {
  await cp(join(built, name), join(output, name));
}
// vinext places prefixed assets under cv/. GitHub already mounts the artifact at /cv/.
await cp(join(built, 'cv/_next'), join(output, '_next'), { recursive: true });
await writeFile(join(output, '.nojekyll'), '');

const html = await readFile(join(output, 'index.html'), 'utf8');
if (!html.includes('Kazuki') || !html.includes('職務経歴')) throw new Error('CV HTML is missing');
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('/cv/')) await access(join(output, url.slice('/cv/'.length)));
  else if (url.startsWith('./')) await access(join(output, url.slice(2)));
  else if (url.startsWith('/')) throw new Error(`Unexpected root URL: ${url}`);
}
console.log('GitHub Pages artifact verified: CV, CSS, scripts, favicon and PDF.');
