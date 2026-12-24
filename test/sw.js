// Dzięki temu wersja z przeglądarki otwiera się też bez internetu.
// Strona: najpierw sieć, więc aktualizacje widać od razu. Pliki z /assets/ mają unikalne nazwy, więc wystarczy kopia.
const CACHE = 'app-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

async function fresh(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const copy = await cache.match(request, { ignoreSearch: true });
    if (copy) return copy;
    throw error;
  }
}

async function stored(request) {
  const cache = await caches.open(CACHE);
  return (await cache.match(request)) ?? fresh(request);
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  event.respondWith(url.pathname.includes('/assets/') ? stored(event.request) : fresh(event.request));
});
