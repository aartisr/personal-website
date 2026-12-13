import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const host = process.env.INDEXNOW_HOST || 'ai-aarti.com';
const keyFileName = process.env.INDEXNOW_KEY_FILE || '2856a5a8c9aded4033f14ce87957609f.txt';
const keyFilePath = path.join(root, 'public', keyFileName);
const key = fs.readFileSync(keyFilePath, 'utf8').trim();
const keyLocation = `https://${host}/${keyFileName}`;
const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());

if (!urlList.length) throw new Error('No canonical URLs found in public/sitemap.xml');
if (urlList.some((url) => new URL(url).hostname !== host)) throw new Error(`Every URL must use the ${host} host.`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

const responseText = await response.text();
console.log(`IndexNow submission: HTTP ${response.status} for ${urlList.length} URLs`);
if (!response.ok && response.status !== 202) {
  console.error(responseText);
  process.exitCode = 1;
}
