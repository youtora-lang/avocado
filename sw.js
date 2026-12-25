// 問題や画面を変えたら番号を1つ上げる。上げないと端末に反映されない
const CACHE='avocado-v14';
const ASSETS=['./','./index.html','./app.js','./recipes.js','./jigaku.js','./notes.js','./notes2.js','./questions1.js','./questions1b.js','./questions2.js','./manifest.json','./icon-192.png','./icon-512.png','./pic/avo.webp',...[0,1,2,3,4,5,6,7].map(i=>`./pic/t${i}.webp`),...Array.from({length:15},(_,i)=>`./pic/f${i+1}.webp`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
// キャッシュは同じ github.io の別アプリと共用の置き場なので、avocado- だけを消す
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('avocado-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});
