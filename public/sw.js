const CACHE_NAME = 'ancient-merchant-pwa-v4';
const CORE_ASSETS = [
  '/',
  '/assets/site.webmanifest',
  '/assets/ikon.png',
  '/assets/preview.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          await cache.add(url);
        } catch (_) {
          // Ignore optional missing assets during install
        }
      }
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

async function handleRangeRequest(req, url) {
  const cleanReq = new Request(url.href, { method: 'GET' });
  const cache = await caches.open(CACHE_NAME);
  let fullRes = await cache.match(cleanReq);

  if (!fullRes) {
    try {
      const netFull = await fetch(cleanReq);
      if (netFull && netFull.ok) {
        await cache.put(cleanReq, netFull.clone());
        fullRes = netFull;
      }
    } catch (_) {
      return fetch(req);
    }
  }

  if (!fullRes) {
    return fetch(req);
  }

  const rangeHeader = req.headers.get('range') || '';
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return fullRes;

  const buf = await fullRes.arrayBuffer();
  const total = buf.byteLength;
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;

  if (start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }

  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': fullRes.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(slice.byteLength)
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Dynamic audio registries: network-first with cache fallback for offline
  if (url.pathname.endsWith('/available.json')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || new Response('{"files":{},"list":[]}', {
          headers: { 'Content-Type': 'application/json' }
        })))
    );
    return;
  }

  // HTML navigation requests: network-first, fallback to cached root
  if (req.mode === 'navigate' || url.pathname === '/') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/', copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  // Audio/media Range requests under /assets/ (ensures smooth <audio loop> offline & online)
  if (url.pathname.startsWith('/assets/') && req.headers.has('range')) {
    event.respondWith(handleRangeRequest(req, url));
    return;
  }

  // Static & audio assets (/assets/*): cache-first with background refresh
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
