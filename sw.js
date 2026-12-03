const C='masarifi-v53';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./badge-96.png','./ask.html','./fonts/Cairo-400.woff','./fonts/Cairo-600.woff','./fonts/Cairo-700.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='masarifi-meta').map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin||e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});

const API='https://masarifi-api.mohamedsabriwork.workers.dev';
self.addEventListener('push',e=>{e.waitUntil((async()=>{let m={t:'فيه جديد',u:'',k:'m'};try{const c=await caches.open('masarifi-meta');const r=await c.match('/_pid');const id=r?await r.text():'';if(id){const x=await fetch(API+'/api/push/pending?id='+encodeURIComponent(id));if(x.ok)m=Object.assign(m,await x.json());}}catch(_){}
await self.registration.showNotification('فيم أنفقت؟',{icon:'./icon-192.png',badge:'./badge-96.png',body:m.t,tag:m.k||'m',renotify:true,lang:'ar',dir:'rtl',vibrate:[200,100,200],data:{u:m.u||''}});})());});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.u)||'';e.waitUntil((async()=>{const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(cl.length){const c=cl[0];try{c.postMessage({go:u});}catch(_){}try{await c.focus();}catch(_){}return;}await self.clients.openWindow('./'+(u==='add'?'?add=1':u==='req'?'?tab=req':''));})());});
