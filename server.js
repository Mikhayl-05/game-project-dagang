import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const SUARA_DIR = path.join(__dirname, 'public/assets/suara');
const DUBBING_DIR = path.join(SUARA_DIR, 'dubbing');
const MUSIC_BG_DIR = path.join(SUARA_DIR, 'music-bg');
const INDEX_PATH = path.join(__dirname, 'index.html');
const SW_PATH = path.join(__dirname, 'public/sw.js');
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.ogg', '.m4a']);

function scanAudioFiles(dir, baseUrl, prefix = '', result = {}) {
  if (!fs.existsSync(dir)) return result;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      scanAudioFiles(full, baseUrl, rel, result);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (AUDIO_EXTS.has(ext)) {
        const key = rel.slice(0, -ext.length).replace(/\\/g, '/');
        if (!result[key]) {
          result[key] = `${baseUrl}/${rel.replace(/\\/g, '/')}`;
        }
      }
    }
  }
  return result;
}

app.get('/sw.js', (_req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Service-Worker-Allowed', '/');
  res.sendFile(SW_PATH);
});

app.get('/assets/suara/dubbing/available.json', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.json({ files: scanAudioFiles(DUBBING_DIR, '/assets/suara/dubbing') });
});

app.get('/assets/suara/music-bg/available.json', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  const files = scanAudioFiles(MUSIC_BG_DIR, '/assets/suara/music-bg');
  for (const ext of ['.mp3', '.ogg', '.wav', '.m4a']) {
    const directFile = path.join(SUARA_DIR, `music-bg${ext}`);
    if (fs.existsSync(directFile) && !files['music-bg']) {
      files['music-bg'] = `/assets/suara/music-bg${ext}`;
    }
  }
  res.json({ files, list: Object.values(files) });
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
