import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const vendor = new URL('../public/vendor/', import.meta.url);
const zip = await readFile(new URL('jszip.min.js', vendor));
const license = await readFile(new URL('JSZip-LICENSE.md', vendor));
if (!license.length || createHash('sha256').update(zip).digest('hex') !== 'acc7e41455a80765b5fd9c7ee1b8078a6d160bbbca455aeae854de65c947d59e') {
  throw new Error('The bundled JSZip distribution or license is missing or modified.');
}
console.log('Static site is ready in public/.');
