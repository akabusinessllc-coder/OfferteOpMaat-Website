// Service worker van het admin-dashboard: toont pushmeldingen bij nieuwe aanvragen.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Nieuwe aanvraag!', {
    body: d.body || 'Via offertesopmaat.com',
    icon: '/assets/apple-touch-icon.png',
    tag: d.tag || 'aanvraag',
    renotify: true,
    data: { url: d.url || '/admin/' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/admin/', self.location.origin).href;
  e.waitUntil((async () => {
    const tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const t of tabs) {
      if (t.url.includes('/admin/')) { await t.focus(); try { await t.navigate(url); } catch {} return; }
    }
    await self.clients.openWindow(url);
  })());
});
