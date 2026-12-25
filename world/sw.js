/* Battle World service worker: network only (never caches the app, so it's never stale). Its one job besides making the
   app installable is a small offline page when there is no signal. Source: cf-invoices/tools/mmo/sw-template.js */
const OFF = "battle-world-offline-v3"; // v3: Dec 24 painterly island + crow fly mode (v2: chip lists + tappable routes)
const PAGE = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Battle World · offline</title>' +
  '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#05070a;color:#ece4d2;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px">' +
  '<div><div style="font:900 44px/1 system-ui;color:#5fe3f0">⚔</div><h1 style="font-size:22px;margin:12px 0 6px">Battle World needs a signal</h1><p style="color:#8796a8;margin:0 0 18px">You are offline. It reloads the live data as soon as you are back.</p>' +
  '<button onclick="location.reload()" style="min-height:48px;padding:10px 20px;border-radius:12px;border:0;background:#5fe3f0;color:#06121c;font:800 16px system-ui">Try again</button></div>';
self.addEventListener("install", e => { e.waitUntil(caches.open(OFF).then(c => c.put("offline.html", new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8" } })))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== OFF).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { if (e.request.mode !== "navigate") return; e.respondWith(fetch(e.request).catch(() => caches.open(OFF).then(c => c.match("offline.html")))); });
