(function(){
  var d=document,bag=d.getElementById('bag'),boxes=bag.querySelectorAll('.box'),on=d.getElementById('with'),off=d.getElementById('without'),T=[].slice.call(d.querySelectorAll('.tab')),P=d.querySelectorAll('.pane');
  d.documentElement.classList.add('js');
  function set(v){boxes.forEach(function(b,i){b.style.transitionDelay=(v?i*45:0)+'ms'});bag.classList.toggle('off',!v);on.setAttribute('aria-pressed',v);off.setAttribute('aria-pressed',!v)}
  on.onclick=function(){set(true)};off.onclick=function(){set(false)};
  T.forEach(function(t,i){t.onclick=function(){T.forEach(function(u,j){u.setAttribute('aria-pressed',i===j);P[j].classList.toggle('on',i===j)})}});
  var R=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    set(false);setTimeout(function(){set(true)},700);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    R.forEach(function(el){io.observe(el)});
  }else R.forEach(function(el){el.classList.add('in')});
})();
// the video loads from YouTube only when someone presses play
(function(){var p=document.getElementById('play');if(!p)return;p.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+p.dataset.yt+'?autoplay=1&rel=0';f.title='RobLens video';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;var d=document.createElement('div');d.className='shot play';d.appendChild(f);p.replaceWith(d)})})();
// phones: RobLens can't be installed there, so the button sends the download page to the player's PC (share sheet, else the clipboard)
(function(){
  var d=document,U='https://roblens-app.github.io/';
  function share(b,x){var old=b.innerHTML,say=function(t){b.textContent=t;setTimeout(function(){b.innerHTML=old},2500)};
    var copy=function(){(navigator.clipboard?navigator.clipboard.writeText((x.text&&x.url.indexOf('try.html')<0?x.text+' ':'')+x.url):Promise.reject()).then(function(){say('Link copied')},function(){say('roblens-app.github.io')})};
    if(navigator.share&&!/Windows NT/.test(navigator.userAgent))navigator.share(x).catch(function(e){if(e.name!=='AbortError')copy()});else copy()}
  [].forEach.call(d.querySelectorAll('[data-send]'),function(b){b.onclick=function(){share(b,{title:'RobLens for ROB RUN',text:'Open this on your PC to download RobLens',url:U+'try.html?from=phone'})}});
  var bar=d.getElementById('mbar'),cta=d.getElementById('cta');
  if(bar&&cta&&'IntersectionObserver' in window)new IntersectionObserver(function(e){bar.classList.toggle('up',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(cta);else if(bar)bar.classList.add('up');
  // keep or sell?
  var $=function(i){return d.getElementById(i)};if(!$('q'))return;
  var Q=[['soul','DIGITAL SOUL Comic Book','$5.1K','keep','It’s one of three pieces in a set. Packed together, the crate starts at $150K.'],
    ['kairo','KAIRO Comic Book','$6.7K','sell','No set needs this one. Take the $6.7K.'],
    ['gluco','Glucometer','$3.8K','keep','Looks like junk, but it’s one of three pieces in a $150K crate.'],
    ['watch','NURDAN Watch','$5.7K','sell','Sets need other watches, not this one. Sell it.'],
    ['neck','REFIER Necklace','$5.2K','keep','Another set piece. Its crate starts at $150K too.']],n=0,right=0,lost=0,dots=$('qd').children,pic=$('qi').parentNode;
  Q.forEach(function(q,i){if(i)new Image().src='img/q_'+q[0]+'.webp'});
  function show(){var q=Q[n];$('qi').src='img/q_'+q[0]+'.webp';$('qi').alt=q[1];pic.className='qpic';$('qf').textContent='';$('qn').textContent=q[1];$('qt').innerHTML='The Fence pays <b>'+q[2]+'</b> for it.';$('qb').hidden=false;$('qx').hidden=true;dots[n].className='now'}
  $('qb').onclick=function(e){var a=e.target.dataset.a;if(!a)return;var q=Q[n],ok=a===q[3];right+=ok;if(!ok&&q[3]==='keep')lost++;dots[n].className=ok?'ok':'no';pic.className='qpic '+q[3];$('qf').textContent=q[3]==='keep'?'Keep':'Sell '+q[2];
    $('qt').innerHTML='<b>'+(ok?'Right.':q[3]==='keep'?'Keep it.':'Sell it.')+'</b> '+q[4];$('qb').hidden=true;$('qx').hidden=false;$('qx').textContent=n<4?'Next item':'See my score';$('qx').focus({preventScroll:true})};
  $('qx').onclick=function(){if(++n<5){show();return}
    $('qn').textContent=right+' out of 5';$('qt').textContent=(lost?'You sold '+(lost>1?lost+' set pieces':'a set piece')+' to the Fence. ':right===5?'You know your loot. ':'Your set pieces are safe. ')+'RobLens marks your whole bag like this, so you never have to remember.';$('qx').hidden=true;$('qe').hidden=false;window.hit&&hit('quiz')};
  $('qs').onclick=function(){share(this,{title:'Keep it or sell it?',text:'I got '+right+' out of 5 on the ROB RUN keep or sell test. Can you beat it?',url:U+'?from=friend#quiz'})};
  show();
})();
