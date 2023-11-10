import { writeFileSync, mkdirSync } from 'fs';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/ui.txt', 'ui package built\n');
console.log('@lab/ui build ok');