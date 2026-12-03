// Manu service worker: lets Android offer "Install app". It keeps no copy of the app (always the newest version);
// without a connection it shows a short note instead of the browser's error page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
const OFFLINE = `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;height:100vh;display:grid;place-items:center;background:#090e16;color:#e8edf3;font:16px system-ui;text-align:center">
<div><p style="font-size:22px;margin:0 0 8px">Manu</p><p style="opacity:.7;margin:0">No connection. Try again when you are online.</p></div>`;
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
