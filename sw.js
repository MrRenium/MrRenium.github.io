const CACHE = 'nivo-a4c3fe00fe97'
const ASSETS = ["/","/day.webp","/emma.jpg","/icon-192.png","/icon-512.png","/index.html","/james.jpg","/licenses.txt","/manifest.webmanifest","/maskable.png","/night.webp","/nivo.svg","/profile.jpg","/sophia.jpg","/assets/index-Cn-SPee_.css","/assets/index-CrZpQGBw.js","/assets/inter-latin-wght-normal-B-_oQOMI.woff2","/assets/liquid-glass-Dhv1Hh07.js","/assets/react-DLtBxoaI.js","/assets/ui-sdk-C-s34CQU.js"]
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('nivo-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  const path = request.mode === 'navigate' ? '/' : url.pathname
  if (!ASSETS.includes(path)) return
  // Only immutable files from this build are cached. Module and font requests
  // can carry a different Origin header from the service worker's install fetch.
  event.respondWith(
    caches
      .open(CACHE)
      .then(async (cache) => (await cache.match(path, { ignoreVary: true })) || fetch(request)),
  )
})
