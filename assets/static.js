/* Static export runtime: replaces the parts of Cargo's own script the pages rely on. */
!function(){
  var de=document.documentElement;
  function vars(){
    var h=innerHeight,w=innerWidth,b=Math.min(0.0144*h,0.0156086*w);
    de.style.setProperty('--base-size',b+'px');
    ['--viewport-height','--min-viewport-height','--visible-viewport-height'].forEach(function(k){de.style.setProperty(k,h+'px')});
  }
  vars(); addEventListener('resize',vars);
  function hosts(){return document.querySelectorAll('media-item')}
  /* autoplay videos only play while on screen */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:0.15});
  function wire(){
    hosts().forEach(function(m){var sr=m.shadowRoot;if(!sr||m.__zxs)return;m.__zxs=1;
      var v=sr.querySelector('video');
      if(v){ if(v.hasAttribute('autoplay')){v.muted=true;v.removeAttribute('autoplay');io.observe(v)} else {v.controls=true;var po=sr.querySelector('[part*="poster"]');if(po)po.style.pointerEvents='none'} }
      else if(m.classList.contains('zoomable')&&!m.closest('a')){var im=sr.querySelector('img');if(im){im.style.cursor='zoom-in';im.addEventListener('click',function(){zoom(im.currentSrc||im.src)})}}
    });
  }
  function zoom(src){
    var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;cursor:zoom-out;opacity:0;transition:opacity .25s';
    var i=new Image();i.src=src;i.style.cssText='max-width:94vw;max-height:94vh;object-fit:contain';o.appendChild(i);
    function close(){o.style.opacity=0;setTimeout(function(){o.remove()},250);removeEventListener('keydown',key)}
    function key(e){if(e.key==='Escape')close()}
    o.addEventListener('click',close);addEventListener('keydown',key);document.body.appendChild(o);requestAnimationFrame(function(){o.style.opacity=1});
  }
  /* mark the current page in the left menu and open its group */
  function here(){var p=decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));document.querySelectorAll('.zx-menu a[href]').forEach(function(a){if(a.getAttribute('href')===p){a.classList.add('zx-here');var d=a.closest('details');if(d)d.open=true}})}
  here();
  wire(); addEventListener('DOMContentLoaded',wire); addEventListener('load',wire);
  /* simple slideshow: Cargo's gallery-slideshow shows one slide; let a click move to the next */
}();
