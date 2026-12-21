// Lets Chrome install the page as an app. It stores nothing offline,
// so every update you upload to GitHub shows up the next time the app opens.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request));
});
