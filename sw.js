/*
  csPrompter service worker: lets the app start and run with no connection.
  MIT License (c) 2026 Cameron Stevens / csTechnologies

  Strategy: network first, so you always get the newest version when online;
  if the network fails or is slower than NET_TIMEOUT, use the saved copy.
  Scripts opened with ?file= are saved as they load, so they work offline next time.
  Bump VERSION when the list of app files changes.
*/
const VERSION = 'csprompter-v1';
const NET_TIMEOUT = 4000;
const APP_FILES = [
  './',
  'index.html',
  'favicon.ico',
  'site.webmanifest',
  'assets/icon.svg',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/apple-touch-icon.png',
  'sample.prompt.md',
  'examples/tell-tale-heart.prompt.md'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('csprompter-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromNetwork(request) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), NET_TIMEOUT);
    fetch(request).then(r => { clearTimeout(timer); resolve(r); }, e => { clearTimeout(timer); reject(e); });
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/media/')) return;          // the demo video is too big to keep offline

  // The app page itself: ignore ?file=… when looking for the saved copy.
  const isPage = req.mode === 'navigate';
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fromNetwork(req);
      if (res.ok) cache.put(isPage ? 'index.html' : req, res.clone());
      return res;
    } catch (e) {
      const saved = isPage
        ? (await cache.match('index.html')) || (await cache.match('./'))
        : await cache.match(req, { ignoreSearch: true });
      if (saved) return saved;
      throw e;
    }
  })());
});
