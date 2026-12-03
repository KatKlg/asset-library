import {copyFile} from 'node:fs/promises';
await copyFile(new URL('../src/app.bundle.js',import.meta.url),new URL('../assets/index-TT6eimsf.js',import.meta.url));
await copyFile(new URL('../src/styles.css',import.meta.url),new URL('../assets/index-CWwLAwd8.css',import.meta.url));
console.log('Editable recovered bundle copied to served assets.');
