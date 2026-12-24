// The first version of this site kept itself in a service worker, so returning visitors would
// stay on that old copy. This one takes its place, empties its cache, removes itself and reloads.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil(removeOldCopy());
});

async function removeOldCopy() {
  // Other sites on this address have caches too: only touch the ones named after this folder.
  const names = await caches.keys();
  const ours = names.filter(name => name.endsWith(self.registration.scope));
  await Promise.all(ours.map(name => caches.delete(name)));

  const pages = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  await Promise.all(pages.map(page => page.navigate(page.url)));
}
