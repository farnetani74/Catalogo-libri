// Conserva l'app sul telefono: si apre anche senza connessione. Se modifichi i file, cambia il numero.
const V='libri-3',F=['./','index.html','manifest.webmanifest','icon.png','xlsx.js','zxing.js','zxing_reader.wasm','tesseract.min.js','worker.min.js','tesseract-core-simd-lstm.wasm.js','ita.traineddata.gz'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('libri-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
