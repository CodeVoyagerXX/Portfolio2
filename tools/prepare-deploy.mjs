import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = resolve(import.meta.dirname, '..');
const deployDir = resolve(rootDir, 'deploy');

const staticEntries = [
    'index.html',
    'favicon.svg',
    'ChavishkaSilvaCV.pdf',
    'script.js',
    'features.js',
    'assets',
    'images',
];

rmSync(deployDir, { recursive: true, force: true });
mkdirSync(deployDir, { recursive: true });

for (const entry of staticEntries) {
    cpSync(resolve(rootDir, entry), resolve(deployDir, entry), { recursive: true });
}

const requiredFiles = [
    'index.html',
    'assets/styles.css',
    'assets/core3d.js',
    'assets/core-scene.js',
    'script.js',
    'features.js',
];

for (const relPath of requiredFiles) {
    if (!existsSync(resolve(deployDir, relPath))) {
        throw new Error(`Missing required deploy file: ${relPath}`);
    }
}

console.log(`Prepared clean static site in ${deployDir}`);
