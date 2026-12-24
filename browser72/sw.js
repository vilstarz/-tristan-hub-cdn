importScripts('https://cdn.jsdelivr.net/npm/@mercuryworkshop/scramjet-controller@0.1.0/dist/controller.sw.js');
const base=new URL('.',self.location.href),cacheName='tristan-browser66-shell';
async function shell(){
 const cache=await caches.open(cacheName),url=new URL('app.txt',base);
 let response=await cache.match(url);
 if(!response){const downloaded=await fetch(url,{credentials:'omit'});if(!downloaded.ok)throw Error('The browser interface could not download.');const body=await downloaded.arrayBuffer(),hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',body))].map(n=>n.toString(16).padStart(2,'0')).join('');if(hash!=='8d7ff9336b3a13a8cc21ce58303eeb53e2e2a25c4772be53fc4c33466c7651c0')throw Error('The browser interface failed its integrity check.');response=new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8'}});await cache.put(url,response.clone());}
 return response;
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(url.origin!==base.origin)return;
 if(url.pathname===new URL('app',base).pathname){event.respondWith(shell().catch(error=>new Response('Could not open Tristan Browser: '+error.message,{status:503,headers:{'Content-Type':'text/plain'}})));return;}
 if($scramjetController.shouldRoute(event)){event.respondWith($scramjetController.route(event));return;}
 if(url.pathname.startsWith(base.pathname+'browse/'))event.respondWith(new Response('The browser session has ended. Reload Tristan Browser.',{status:503,headers:{'Content-Type':'text/plain'}}));
});
