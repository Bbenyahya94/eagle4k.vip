import { cp, mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const domains = ['eagle4k.tech', 'eagle4k.vip', 'eagle4kiptv.live', 'eagle4kiptv.you', 'eagleiptv.vip', 'eagletv.tv'];
const output = 'outputs/domain-sites';
await mkdir(output, { recursive: true });
for (const domain of domains) {
  const root = join(output, domain);
  await mkdir(root, { recursive: true });
  for (const item of ['src', 'scripts', 'package.json', 'nginx.conf', 'COOLIFY.md']) await cp(item, join(root, item), { recursive: true });
  await cp('Dockerfile.source', join(root, 'Dockerfile'));
  async function rewrite(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = join(dir, entry.name);
      if (entry.isDirectory()) await rewrite(file);
      else if (/\.(html|js|xml|txt|md|json)$/.test(entry.name)) {
        let text = await readFile(file, 'utf8');
        text = text.replaceAll('eagle4k.tv', domain)
          .replace(/<meta name="google-site-verification"[^>]*>/g, '')
          .replace(/\/\/ GA4 is loaded asynchronously;[^\n]*\nwindow\.dataLayer[^\n]*\nfunction gtag[^\n]*\ngtag\('js'[^\n]*\ngtag\('config'[^\n]*\nconst ga=[^\n]*\n/, '');
        await writeFile(file, text);
      }
    }
  }
  await rewrite(root);
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: root, stdio: 'inherit' });
  console.log(`Prepared ${domain}`);
}
