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
