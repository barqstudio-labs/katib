/* كاتِب اتوقف — عامل الخدمة ده بيفكّ تسجيل نفسه ويمسح كل الكاش عند أي زيارة. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    try { await self.registration.unregister(); } catch (err) {}
    var clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
  })());
});
