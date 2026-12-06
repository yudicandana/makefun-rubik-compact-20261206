import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const source = brotliDecompressSync(readFileSync(new URL('./solver.js.br', import.meta.url)));
await import('data:text/javascript;base64,' + source.toString('base64'));
