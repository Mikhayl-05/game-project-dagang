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

function sendIndex(_req, res) {
  res.sendFile(INDEX_PATH);
}

app.get('/', sendIndex);

app.use(sendIndex);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
