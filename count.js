// visits, counted without cookies (what happens with it: counter/count.mjs). Open the site once with ?me to leave yourself out on that browser.
(function(){
  var p=new URLSearchParams(location.search),me=0;try{if(p.has('me'))localStorage.me=1;me=localStorage.me}catch(e){}
  window.hit=function(e){if(me||navigator.webdriver||location.hostname!=='roblens-app.github.io')return;try{navigator.sendBeacon('https://roblens-count.roblens-84f28e.workers.dev/',JSON.stringify({e:e,r:document.referrer,f:p.get('from')||''}))}catch(x){}};
  hit('visit');
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a[href*="gumroad.com"],[data-send],#cp');if(t)hit(t.tagName==='A'?'pass':'send')},true);
})();
