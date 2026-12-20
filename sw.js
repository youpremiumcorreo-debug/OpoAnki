'use strict';
const CACHE='oposiciones-app-v5';
const HOME=new URL('./index.html',self.location.href).href;
const MANIFEST=new URL('./manifest.json',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([HOME,MANIFEST].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('oposiciones-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request,{cache:'no-cache'}).then(response=>{if(!response.ok)throw Error('offline');return response}).catch(()=>caches.match(HOME)));
 }else if(event.request.url===MANIFEST||event.request.url===HOME){
  event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request)));
 }
});
