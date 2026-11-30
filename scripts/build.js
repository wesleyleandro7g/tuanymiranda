import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await Promise.all(['package.json', 'public', 'server'].map(path => cp(path, 'dist/' + path, { recursive: true })));
console.log('Build de produção criado em dist/.');
