// Guarda só a casca (tela de abertura e ícones) para o app abrir rápido. O sistema em si sempre vem do Google, atualizado.
// Este aplicativo mora no mesmo endereço dos outros da HubD2 (admhubd2.github.io), por isso só mexe no que é dele:
// apaga apenas as próprias versões antigas e nunca o que os outros aplicativos guardaram.
const PREFIXO = 'docepecado-fin-casca-', CACHE = PREFIXO + 'v2';
const ARQS = ['./', 'index.html', 'manifest.webmanifest', 'logo.png', 'docepecado-32.png', 'docepecado-48.png', 'docepecado-64.png', 'docepecado-192.png', 'docepecado-512.png', 'docepecado-maskable-192.png', 'docepecado-maskable-512.png', 'docepecado-apple.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf(PREFIXO) === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return; // o Google (sistema e login) nunca passa por aqui
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { cacheName: CACHE })));
});
