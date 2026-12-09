import { readFile, writeFile } from 'node:fs/promises';
const file = 'src/index.html';
let html = await readFile(file, 'utf8');
if (!html.includes('2lJXDAAtx1OlzTyfwEE5XdDkVUjpq3Q4kAiUwkc_zbo')) html = html.replace('<head>', '<head><meta name="google-site-verification" content="2lJXDAAtx1OlzTyfwEE5XdDkVUjpq3Q4kAiUwkc_zbo"><script src="/assets/gtm.js"></script>');
await writeFile(file, html);
