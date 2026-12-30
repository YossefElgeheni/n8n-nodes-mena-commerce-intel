import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('nodes/MenaCommerceIntel/menaCommerce.svg');
const destDir = path.resolve('dist/nodes/MenaCommerceIntel');
fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, path.join(destDir, 'menaCommerce.svg'));
console.log('Copied icon to dist/nodes/MenaCommerceIntel/menaCommerce.svg');
