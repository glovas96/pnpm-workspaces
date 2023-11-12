import { writeFileSync, mkdirSync } from 'fs';
import { badge } from '@lab/ui';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/app.txt', `${badge('workspace link ok')}\n`);
console.log('@lab/web-app build ok');