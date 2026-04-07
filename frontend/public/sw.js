const CACHE_NAME = 'weatherpulse-v2'
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/manifest.json',
]

//cache static shell
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  )
  self.skipWaiting()
})

// Activate 
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// Fetch strategy:
// • API calls (/api/*) → Network first, fall back to last cached response
self.addEventListener('fetch', (e) => {
  const { request } = e
  const url = new URL(request.url)

  // API weather calls 
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone))
          return res
        })
        .catch(() => caches.match(request).then((cached) =>
          cached || new Response(
            JSON.stringify({ success:false, error:'No internet connection. Showing last known data.', offline:true }),
            { headers:{ 'Content-Type':'application/json' } }
          )
        ))
    )
    return
  }

  // OpenWeatherMap icons 
  if (url.hostname === 'openweathermap.org') {
    e.respondWith(
      caches.match(request).then((cached) =>
        cached || fetch(request).then((res) => {
          caches.open(CACHE_NAME).then((cache) => cache.put(request, res.clone()))
          return res
        })
      )
    )
    return
  }

  // Google Fonts
  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    e.respondWith(
      caches.match(request).then((cached) =>
        cached || fetch(request).then((res) => {
          caches.open(CACHE_NAME).then((c) => c.put(request, res.clone()))
          return res
        })
      )
    )
    return
  }

  // Static assets
  e.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  )
})