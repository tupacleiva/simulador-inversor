/*! Simulador de Inversor SurVolt — © 2026 SurVolt Soluciones SpA. Todos los derechos reservados. */
/* Funcionamiento sin conexión del simulador SurVolt.
   La página se busca primero en internet (así siempre llega la última versión)
   y, si no hay conexión, se usa la copia guardada. */
var VERSION = 'survolt-sim-v22';
var ARCHIVOS = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('survolt-sim-') === 0 && k !== VERSION;   /* no tocar lo de otras apps del mismo sitio */ }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    /* no-cache: pregunta siempre si hay versión nueva; sin esto, el navegador puede mostrar la guardada por 10 minutos */
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
      if (r.ok) { var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put('./index.html', copia); }); }
      return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(e.request).then(function (r) {
      if (r.ok) { var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copia); }); }
      return r;
    });
  }));
});
