import {cp, mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {writeSeoPages} from './seo.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const files = ['index.html', 'privacy.html', 'theme.js', 'mark.svg', 'favicon.ico', 'apple-touch-icon.png', 'atlas-share.png',
  'data', 'src', 'styles', 'sync/account.mjs', 'sync/config.mjs', 'sync/service.mjs',
  'sync/supabase-client.mjs', 'sync/supabase-client.LICENSE'];

await mkdir(output, {recursive: true});
for (const file of files) {
  await cp(new URL(file, root), new URL(file, output), {recursive: true});
}
await writeSeoPages(output, {verification: process.env.GOOGLE_SITE_VERIFICATION});
await writeFile(new URL('.nojekyll', output), '');
console.log('Static Atlas built in ' + join('dist', 'index.html'));
