import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const INDEX_PATH = path.join(__dirname, 'index.html');

app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: '1d', etag: true }));

function sendIndex(_req, res) {
  res.sendFile(INDEX_PATH);
}

app.get('/', sendIndex);
app.use(sendIndex);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

