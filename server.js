import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DUBBING_DIR = path.join(__dirname, 'public/assets/suara/dubbing');
const INDEX_PATH = path.join(__dirname, 'index.html');
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.ogg', '.m4a']);

function scanDubbingFiles(dir, prefix = '', result = {}) {
  if (!fs.existsSync(dir)) return result;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      scanDubbingFiles(full, rel, result);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (AUDIO_EXTS.has(ext)) {
        const key = rel.slice(0, -ext.length).replace(/\\/g, '/');
        if (!result[key]) {
          result[key] = `/assets/suara/dubbing/${rel.replace(/\\/g, '/')}`;
        }
      }
    }
  }
  return result;
}

app.get('/assets/suara/dubbing/available.json', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.json({ files: scanDubbingFiles(DUBBING_DIR) });
});

app.use('/assets', express.static(path.join(__dirname, 'public/assets'), { maxAge: '1d', etag: true }));

function resolveOrigin(req) {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const host = req.get('x-forwarded-host') || req.get('host');
  if (!host) return '';
  const proto = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
  return `${proto}://${host}`;
}

function sendIndexWithOg(req, res) {
  const origin = resolveOrigin(req);
  if (!origin) {
    res.sendFile(INDEX_PATH);
    return;
  }
  fs.readFile(INDEX_PATH, 'utf8', (err, html) => {
    if (err) {
      res.sendFile(INDEX_PATH);
      return;
    }
    const pageUrl = `${origin}/`;
    const rendered = html
      .replace('<link rel="canonical" href="/" />', `<link rel="canonical" href="${pageUrl}" />`)
      .replace('<meta property="og:url" content="/" />', `<meta property="og:url" content="${pageUrl}" />`)
      .replace(/content="\/assets\/preview\.jpg"/g, `content="${origin}/assets/preview.jpg"`)
      .replace(/content="\/assets\/ikon\.png"/g, `content="${origin}/assets/ikon.png"`)
      .replace(/"url": "\/"/, `"url": "${pageUrl}"`)
      .replace(/"image": "\/assets\/preview\.jpg"/, `"image": "${origin}/assets/preview.jpg"`)
      .replace(/"thumbnailUrl": "\/assets\/ikon\.png"/, `"thumbnailUrl": "${origin}/assets/ikon.png"`);
    res.type('html').send(rendered);
  });
}

app.get('/', sendIndexWithOg);

app.use(sendIndexWithOg);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
