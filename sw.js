/* كاتِب اتوقف — بيفكّ تسجيل نفسه ويمسح كاش كاتِب بس (بادئة katib-)، ومابيمسّش كاش أي تطبيق تاني على نفس النطاق. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k.indexOf('katib-') === 0; }).map(function (k) { return caches.delete(k); }));
    try { await self.registration.unregister(); } catch (err) {}
    var clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
  })());
});
