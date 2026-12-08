// Fisk offline cache. Build 20261208143027
const CACHE='fisk-20261208143027';
const FILES=["./", "index.html", "manifest.webmanifest", "fonts/Inter-Regular.woff", "fonts/Inter-Medium.woff", "fonts/Inter-SemiBold.woff", "fonts/Inter-Bold.woff", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Google and other sites go straight to the network
  if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')){
    // newest page when online, saved copy when not
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));
});
