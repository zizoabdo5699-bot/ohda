var C='ohda-v18',A=['./','index.html','manifest.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var nav=e.request.mode==='navigate';
  e.respondWith(fetch(e.request,nav?{cache:'no-store'}:undefined).then(function(r){
    var c=r.clone();caches.open(C).then(function(ca){ca.put(e.request,c)});return r
  }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('index.html')})}));
});
