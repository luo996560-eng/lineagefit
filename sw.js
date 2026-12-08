const BUILD_ID = 'spire-v2-0.1.0-1';
const CACHE_NAME = `spire-v2-cache-${BUILD_ID}`;
const NETWORK_TIMEOUT_MS = 4000;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const response = await fetch(assetUrl, { cache: 'no-cache' });
            if (response && response.status === 200) {
              await cache.put(assetUrl, response);
            }
          } catch {
            // Optional or not-yet-generated assets must not fail SW install.
          }
        }),
      );
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve(false))),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isViteDevPath(pathname) {
  return /^\/(?:@|src\/|node_modules\/)/.test(pathname);
}

function isNavigationOrHtml(request, url) {
  if (request.mode === 'navigate') return true;
  return url.pathname.endsWith('.html') || url.pathname.endsWith('/');
}

function isVersionManifest(url) {
  return url.pathname.endsWith('/version.json') || url.pathname === '/version.json';
}

function isStaticGameAsset(url) {
  return url.pathname.includes('/assets/') || url.pathname.includes('/icons/');
}

async function fetchWithTimeout(request, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function networkFirst(request, { bypassHttpCache = false, navigationFallback = false } = {}) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetchWithTimeout(
      request,
      bypassHttpCache ? { cache: 'no-store' } : {},
      NETWORK_TIMEOUT_MS,
    );
    if (response && response.status === 200) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (navigationFallback) {
      const indexFallback = (await cache.match('./index.html')) || (await cache.match('./'));
      if (indexFallback) return indexFallback;
    }
    return Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.headers.has('range')) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isViteDevPath(url.pathname)) return;

  if (isVersionManifest(url)) {
    event.respondWith(networkFirst(request, { bypassHttpCache: true }));
    return;
  }

  if (isNavigationOrHtml(request, url)) {
    event.respondWith(networkFirst(request, { bypassHttpCache: true, navigationFallback: true }));
    return;
  }

  if (isStaticGameAsset(url)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(networkFirst(request));
});
