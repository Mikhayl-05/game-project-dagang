const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;
const DUBBING_DIR = path.join(ROOT_DIR, 'assets', 'suara', 'dubbing');
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.webm']);

function collectDubbingFiles(dir, baseDir, result) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectDubbingFiles(fullPath, baseDir, result);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (AUDIO_EXTS.has(ext)) {
        const relFromDubbing = path.relative(baseDir, fullPath).split(path.sep).join('/');
        const key = relFromDubbing.slice(0, -ext.length);
        const relFromRoot = path.relative(ROOT_DIR, fullPath).split(path.sep).join('/');
        result[key] = relFromRoot;
      }
    }
  }
}

app.get('/api/dubbing-manifest', (_req, res) => {
  const files = {};
  try {
    collectDubbingFiles(DUBBING_DIR, DUBBING_DIR, files);
  } catch (err) {
    console.warn('Failed to scan dubbing directory:', err);
  }
  res.setHeader('Cache-Control', 'no-store');
  res.json({ files });
});

app.use('/assets', express.static(path.join(ROOT_DIR, 'assets')));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Ancient Merchant server listening on http://${HOST}:${PORT}`);
});
