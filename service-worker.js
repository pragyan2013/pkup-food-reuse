var CACHE_NAME="pkup-shell-v1";
var SHELL_ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];

self.addEventListener("install",function(event){
  event.waitUntil(caches.open(CACHE_NAME).then(function(cache){return cache.addAll(SHELL_ASSETS);}).then(function(){return self.skipWaiting();}));
});

self.addEventListener("activate",function(event){
  event.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(key){return key!==CACHE_NAME;}).map(function(key){return caches.delete(key);}));}).then(function(){return self.clients.claim();}));
});

self.addEventListener("fetch",function(event){
  var request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(function(response){
      if(!response.ok)return response;
      var copy=response.clone();
      return caches.open(CACHE_NAME).then(function(cache){return cache.put("./index.html",copy);}).then(function(){return response;});
    }).catch(function(){return caches.match("./index.html");}));
    return;
  }
  if(SHELL_ASSETS.some(function(asset){return new URL(asset,self.registration.scope).pathname===url.pathname;})){
    event.respondWith(caches.match(request).then(function(cached){return cached||fetch(request);}));
  }
});
