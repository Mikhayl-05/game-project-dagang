import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const INDEX_PATH = path.join(__dirname, 'index.html');
const DUBBING_ROOT = path.join(__dirname, 'assets', 'suara', 'dubbing');
const AUDIO_EXT_RE = /\.(mp3|ogg|wav|m4a|webm)$/i;

app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: '1d', etag: true }));

app.get('/api/dubbing-manifest', (_req, res) => {
  const files = {};
  const categories = ['prolog', 'epilog', 'briefing', 'kaani', 'pedagang', 'narator'];

  function walkCategory(rootDir, cat, relPrefix) {
    if (!fs.existsSync(rootDir)) return;
    const entries = fs.readdirSync(rootDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(rootDir, entry.name);
      const nextRel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walkCategory(fullPath, cat, nextRel);
      } else if (entry.isFile() && AUDIO_EXT_RE.test(entry.name)) {
        const baseRel = nextRel.replace(AUDIO_EXT_RE, '');
        const key = `${cat}/${baseRel}`;
        files[key] = `assets/suara/dubbing/${cat}/${nextRel}`;
      }
    }
  }

  try {
    for (const cat of categories) {
      walkCategory(path.join(DUBBING_ROOT, cat), cat, '');
    }
  } catch (_err) {
    // Graceful empty manifest if folder is unreadable
  }
  res.json({ files });
});

function sendIndex(_req, res) {
  res.sendFile(INDEX_PATH);
}

app.get('/', sendIndex);
app.use(sendIndex);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

