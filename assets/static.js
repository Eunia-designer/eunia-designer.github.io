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
  /* if the browser blocks autoplay (Edge "Block", Brave, power saving…), show a play button and start every blocked video on the first click/tap/key */
  var blocked=[];function vplay(v){var p;try{p=v.play()}catch(x){}if(p&&p.catch)p.then(function(){unblock(v)}).catch(function(err){if(err&&err.name==='NotAllowedError')block(v)});else unblock(v)}
  function block(v){if(v.__blk)return;v.__blk=1;blocked.push(v);var h=v.getRootNode&&v.getRootNode().host;if(!h)return;var b=h.__vbtn;if(!b){b=document.createElement('button');b.type='button';b.className='zx-vbtn';b.setAttribute('aria-label','Play video');b.innerHTML='<svg width="16" height="18" viewBox="0 0 8 9" fill="currentColor"><path d="M0 0l8 4.5L0 9z"/></svg>';b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();wake()});h.__vbtn=b;var par=h.parentNode;if(par){if(getComputedStyle(par).position==='static')par.style.position='relative';par.appendChild(b)}}b.style.display=''}
  function unblock(v){if(!v.__blk)return;v.__blk=0;blocked=blocked.filter(function(x){return x!==v});var h=v.getRootNode&&v.getRootNode().host;if(h&&h.__vbtn)h.__vbtn.style.display='none'}
  function wake(){blocked.slice().forEach(function(v){if(v.isConnected&&(v.__vis||!v.hasAttribute('data-zxauto')||true)){var p=v.play();if(p&&p.then)p.then(function(){unblock(v);if(!v.__vis&&v.hasAttribute('data-zxauto'))v.pause()}).catch(function(){})}})}
  ['pointerdown','keydown','touchstart'].forEach(function(t){document.addEventListener(t,function(){if(blocked.length)wake()},true)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    v.__vis=e.isIntersecting;if(e.isIntersecting)vplay(v);else v.pause()})},{threshold:0.15});
  /* start loading a looping video a little before it reaches the screen */
  var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var v=e.target;pre.unobserve(v);if(v.preload==='none'){v.preload='auto';try{v.load()}catch(x){}if(v.__vis||(function(){var r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0})())vplay(v)}})},{rootMargin:'900px 0px'});
  /* ABOUT / INDEX links sit at the bottom-left of the left menu */
  function about(){var a=document.querySelector('.page.pinned a[href="about"]');if(!a||a.__zxa)return;var menu=document.querySelector('.zx-menu');if(!menu)return;a.__zxa=1;var s=a.parentElement;
    var p=s.previousSibling;while(p){var q=p.previousSibling;if(p.nodeName==='BR'||(p.nodeType===3&&!p.textContent.trim()))p.remove();else break;p=q}
    s.style.cssText+=';position:fixed;left:0;top:0;z-index:5;line-height:1.9;margin:0';
    var pgEl=a.closest('.page');function bot(){var b=0;pgEl.querySelectorAll('details').forEach(function(d){b=Math.max(b,d.getBoundingClientRect().bottom)});return b}
    function place(){var sm=menu.querySelector('summary')||menu;s.style.left='0px';s.style.top='0px';var r=s.getBoundingClientRect(),L=sm.getBoundingClientRect().left;s.style.left=Math.round(L-r.left)+'px';var want=Math.max(innerHeight-30-r.height,bot()+28);s.style.top=Math.round(want-r.top)+'px'}
    place();addEventListener('resize',place);addEventListener('load',place);pgEl.addEventListener('toggle',function(){setTimeout(place,0)},true);try{var ro=new ResizeObserver(function(){place()});pgEl.querySelectorAll('details').forEach(function(d){ro.observe(d)})}catch(x){}}
  function wire(){
    hosts().forEach(function(m){var sr=m.shadowRoot;if(!sr||m.__zxs)return;m.__zxs=1;
      var v=sr.querySelector('video');
      if(v){ (function(v,sr){var sw=function(on){var f=on?'playing':'stopped',g=on?'stopped':'playing';[v].concat([].slice.call(sr.querySelectorAll('[part*="poster"]'))).forEach(function(e){var p=e.getAttribute('part');if(p)e.setAttribute('part',p.replace(new RegExp('-'+g,'g'),'-'+f))})};var dn=0,go=function(){if(!dn&&!v.paused&&v.currentTime>0){dn=1;sw(true)}};v.addEventListener('playing',function(){dn=1;sw(true)});v.addEventListener('timeupdate',go);go()})(v,sr);if(v.hasAttribute('autoplay')||v.hasAttribute('data-zxauto')){v.muted=true;v.removeAttribute('autoplay');pre.observe(v);io.observe(v)} else {v.controls=true;var po=sr.querySelector('[part*="poster"]');if(po)po.style.pointerEvents='none'} }
      var li=sr.querySelector('img[loading="lazy"]');if(li&&!li.complete){li.style.opacity=0;li.style.transition='opacity .6s ease';var sh=function(){li.style.opacity=''};li.addEventListener('load',sh,{once:true});li.addEventListener('error',sh,{once:true});setTimeout(sh,8000)}
      if(v){}else if(m.classList.contains('zoomable')&&!m.closest('a')){var im=sr.querySelector('img');if(im){im.style.cursor='zoom-in';im.addEventListener('click',function(){zoom(im.src)})}}
    });
  }
  function zoom(src){view(src)}
  /* mark the current page in the left menu and open its group */
  function here(){var p=decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));document.querySelectorAll('.zx-menu a[href]').forEach(function(a){if(a.getAttribute('href')===p){a.classList.add('zx-here');var d=a.closest('details');if(d)d.open=true}})}
  here();about();addEventListener('DOMContentLoaded',about);
  wire(); addEventListener('DOMContentLoaded',wire); addEventListener('load',wire);

  var dark=function(){return de.classList.contains('zx-th')||!!document.querySelector('.pp,.zx-nw,.zx-records')};
  /* pretty addresses -> the ids the page code uses */
  var rpath=function(){try{return decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''))}catch(e){return ''}};
  var RSLUG={"the-mist": "庄园游戏", "non-standard-output": "非标准", "heirloom": "doll-house", "the-final-defence": "the-final-deffence", "touching-paradise": "immersive-mr", "embodied-cognition": "a3-new", "sketch-a-room": "a4", "block-sketch": "final", "cats-in-a-restaurant": "100", "reclaiming-st-james-avenue": "200", "urban-courtyard": "361", "resettlement": "465", "reawakening-the-drowned-senses": "467", "digital-sketches": "sketches", "preview": "ucl-cva-content-page"};var purl=function(){try{var p=decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));return RSLUG[p]||p}catch(e){return ''}};
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

  /* mobile: Cargo's own mobile layout class + base size */
  function mob(){var m=innerWidth<=700;de.classList.toggle('mobile',m);document.body.classList.toggle('mobile',m);if(m)de.style.setProperty('--base-size',(0.0224*innerWidth)+'px')}
  mob();addEventListener('resize',mob);

  /* slideshows: arrows, swipe, keyboard */
  function shows(){document.querySelectorAll('gallery-slideshow').forEach(function(g){if(g.__zxs)return;var ms=[].slice.call(g.querySelectorAll(':scope>media-item')),pics=ms.map(function(m){return msrc(m)}).filter(Boolean);if(pics.length<2)return;g.__zxs=1;
    var box=el('div','zx-ss'),stage=el('div','zx-ss-st'),i=0,hov=false,auto;pics.forEach(function(p,k){var im=new Image();im.src=p.s;im.alt='';im.className=k?'':'on';im.addEventListener('click',function(){view(p.s)});stage.appendChild(im)});box.appendChild(stage);
    var pv=el('button','zx-ss-b p','‹'),nx=el('button','zx-ss-b n','›'),dots=el('div','zx-ss-d');pics.forEach(function(p,k){var d=el('i',k?'':'on');d.addEventListener('click',function(){show(k);tick()});dots.appendChild(d)});[pv,nx].forEach(function(b){b.type='button';box.appendChild(b)});box.appendChild(dots);
    function show(k){i=(k+pics.length)%pics.length;[].forEach.call(stage.children,function(x,q){x.classList.toggle('on',q===i)});[].forEach.call(dots.children,function(x,q){x.classList.toggle('on',q===i)})}
    function tick(){clearInterval(auto);auto=setInterval(function(){if(!box.isConnected){clearInterval(auto);return}if(!hov&&!document.hidden)show(i+1)},3500)}
    pv.addEventListener('click',function(e){e.stopPropagation();show(i-1);tick()});nx.addEventListener('click',function(e){e.stopPropagation();show(i+1);tick()});
    box.addEventListener('mouseenter',function(){hov=true});box.addEventListener('mouseleave',function(){hov=false});
    g.parentNode.insertBefore(box,g);g.style.display='none';tick()})}
  function showsOld(){document.querySelectorAll('gallery-slideshow-x').forEach(function(g){var sr=g.shadowRoot;if(!sr||g.__zxs)return;g.__zxs=1;
    var list=sr.querySelector('.slide-list'),wrap=sr.querySelector('.slideshow-wrapper'),slides=sr.querySelectorAll('.slide');if(!list||slides.length<2)return;
    var i=0;list.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)';list.style.display='flex';
    function lay(){var w=wrap.clientWidth;if(g.__zxfit)g.querySelectorAll(':scope>media-item').forEach(function(mm){mm.style.setProperty('--resize-parent-width',w+'px');mm.style.setProperty('width',w+'px','important');mm.style.setProperty('max-width',w+'px','important')});slides.forEach(function(s){s.style.width=w+'px';s.style.flex='0 0 '+w+'px';s.style.opacity=1;s.style.visibility='visible'});list.style.transform='translateX('+(-i*w)+'px)';var nv=sr.querySelector('.navigation-wrapper');if(nv){nv.style.inset='auto';nv.style.left=0;nv.style.top=0;nv.style.width='100%';nv.style.height=Math.max(wrap.offsetHeight,g.offsetHeight)+'px'}var tp=Math.min(g.offsetHeight/2,innerHeight*0.42)+'px';[sr.querySelector('.previous-button'),sr.querySelector('.next-button')].forEach(function(b){if(b){b.style.setProperty('top',tp,'important');if(b.classList.contains('next-button'))b.style.setProperty('transform','rotate(180deg)','important')}})}
    function go(d){i=(i+d+slides.length)%slides.length;lay()}
    var p=sr.querySelector('.previous-button'),n=sr.querySelector('.next-button');
    var nw=sr.querySelector('.navigation-wrapper');if(nw)nw.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:6;display:block;opacity:1;visibility:visible';g.style.position='relative';
    [p,n].forEach(function(b,k){if(!b)return;b.style.cssText='position:absolute;top:min(50%,42vh);'+(k?'right':'left')+':14px;width:38px;height:38px;margin-top:-19px;cursor:pointer;pointer-events:auto;display:block;opacity:.85;visibility:visible;'+(k?'transform:rotate(180deg)':'');var sv=b.querySelector('svg');if(sv){sv.style.cssText='width:100%;height:100%;display:block';var r=sv.querySelector('rect'),pa=sv.querySelector('path');if(r)r.style.cssText='fill:rgba(255,255,255,.85)';if(pa)pa.style.cssText='fill:none;stroke:#111;stroke-width:1.4'}b.addEventListener('click',function(e){e.stopPropagation();go(k?1:-1)})});
    var x0=null;wrap.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    wrap.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1)},{passive:true});
    g.tabIndex=0;g.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)});
    function fit(){g.__zxfit=1;var m0=g.querySelector('media-item'),i0=m0&&m0.shadowRoot&&m0.shadowRoot.querySelector('img'),ar=(i0&&i0.naturalWidth)?i0.naturalHeight/i0.naturalWidth:1.333;var mw=Math.round(innerHeight*.86/ar);g.style.maxWidth=mw+'px';g.style.marginLeft='auto';g.style.marginRight='auto';g.style.display='block';lay()}
    var auto=null,hov=false;function tick(){clearInterval(auto);auto=setInterval(function(){if(!hov&&!document.hidden&&g.isConnected)go(1);else if(!g.isConnected)clearInterval(auto)},3500)}
    g.addEventListener('mouseenter',function(){hov=true});g.addEventListener('mouseleave',function(){hov=false});[p,n].forEach(function(b){if(b)b.addEventListener('click',tick)});
    lay();addEventListener('resize',function(){g.style.maxWidth='';fit()});setTimeout(fit,300);setTimeout(fit,1200);addEventListener('load',fit);tick();
  })}


  /* ===== one playlist sidebar for every project page =====
     the dark pages get theirs from the Records script (#zx-pl); white pages (architecture, other works) get the same one here, in the light palette.
     both get a HOME row at the top, so the home page is always one click away while scrolling. */
  var PLCSS=":host{all:initial;position:fixed;left:0;top:0;bottom:0;width:clamp(210px,16vw,290px);z-index:450;--bg:#0b0b0d;--ink:#E9E6EE;--ink2:rgba(233,230,238,.62);--ink3:rgba(233,230,238,.3);--line:rgba(233,230,238,.13);--bone:#E6DFCF;--serif:\"Cormorant Garamond\",\"Noto Serif SC\",serif;--sans:Jost,sans-serif;--fell:\"IM Fell English SC\",\"Cormorant Garamond\",serif;--felli:\"IM Fell English\",\"Cormorant Garamond\",serif;color:var(--ink);font:400 12px/1.4 var(--sans);-webkit-font-smoothing:antialiased;opacity:0;transform:translateX(-14px);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.8,.2,1)}:host(.on){opacity:1;transform:none}@media (max-width:900px){:host{display:none}}*{box-sizing:border-box}button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left}.cart{position:relative;height:40px;padding:0 24px;border:1px solid var(--ink3);display:inline-flex;align-items:center;gap:12px;font:400 12.5px/1 var(--fell);letter-spacing:.2em;color:var(--ink);white-space:nowrap;text-transform:uppercase;transition:background .3s,border-color .3s,color .3s}.cart::before,.cart::after{content:\"\";position:absolute;top:50%;width:6px;height:6px;margin-top:-3.5px;background:var(--bg);border:1px solid var(--ink2);transform:rotate(45deg);transition:background .3s,border-color .3s}.cart::before{left:-4px}.cart::after{right:-4px}.cart:hover{border-color:var(--ink);background-color:rgba(233,230,238,.06)}.cart:hover::before,.cart:hover::after{background:var(--ink);border-color:var(--ink)}.cart svg{width:24px;height:9px;flex:none}.ob{position:relative;border-radius:50%;border:1px solid var(--ink3);display:grid;place-items:center;flex:none;color:var(--ink);transition:background-color .3s,color .3s,border-color .3s;background:linear-gradient(var(--ink3),var(--ink3)) 50% 0/1px 5px no-repeat,linear-gradient(var(--ink3),var(--ink3)) 50% 100%/1px 5px no-repeat,linear-gradient(90deg,var(--ink3),var(--ink3)) 0 50%/5px 1px no-repeat,linear-gradient(90deg,var(--ink3),var(--ink3)) 100% 50%/5px 1px no-repeat}.ob::after{content:\"\";position:absolute;inset:3px;border-radius:50%;border:1px dotted rgba(233,230,238,.2);pointer-events:none}.ob svg{width:11px;height:11px;fill:currentColor;position:relative}.ob:hover{background-color:var(--ink);color:var(--bg);border-color:var(--ink)}.mk{width:11px;height:11px;border-radius:50%;border:1px solid var(--ink2);position:relative;flex:none}.mk::after{content:\"\";position:absolute;inset:3px;border-radius:50%;background:var(--ink)}.pl{position:absolute;inset:0;display:flex;flex-direction:column;padding:28px 20px 22px 24px}.pl::after{content:\"\";position:absolute;right:0;top:30px;bottom:24px;width:1px;background:var(--line)}.hd{display:flex;justify-content:space-between;align-items:baseline;padding:8px 0 16px;border-bottom:1px solid var(--line)}.hd b{font:600 19px/1 var(--serif);letter-spacing:.12em;font-weight:600}.hd span{font:400 11px/1 var(--fell);letter-spacing:.16em;color:var(--ink2)}.now{display:flex;gap:12px;align-items:center;padding:16px 0}.now .disc{position:relative;flex:none;width:48px;height:48px;border-radius:50%;animation:sp 4s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.now .tx{min-width:0}.now em{display:flex;align-items:center;gap:7px;font:400 10px/1 var(--fell);letter-spacing:.16em;color:var(--ink2);font-style:normal}.now em i{width:5px;height:5px;transform:rotate(45deg);background:var(--ink);animation:bl 1.4s ease-in-out infinite}@keyframes bl{50%{opacity:.25}}.now b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:7px;font:600 16px/1.1 var(--serif);letter-spacing:.05em;text-transform:uppercase}.now small{display:block;margin-top:6px;font:400 9px/1 var(--sans);letter-spacing:.16em;color:rgba(233,230,238,.5);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:14px 0 10px;border-bottom:1px solid var(--line);font:400 11.5px/1.3 var(--fell);letter-spacing:.16em;color:var(--ink)}.lab span+span{flex:none;font:400 9.5px/1 var(--sans);letter-spacing:.14em;color:var(--ink2)}.trs{list-style:none;margin:0;padding:0;overflow-y:auto;min-height:0;flex:0 1 auto;scrollbar-width:none}.tr{position:relative;display:grid;grid-template-columns:20px 26px 1fr;gap:10px;align-items:center;width:100%;padding:8px 4px 8px 2px;border-bottom:1px solid var(--line)}.tr::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,rgba(233,230,238,.08),transparent);transition:width .45s cubic-bezier(.2,.8,.2,1)}.tr:hover::before,.tr.cur::before{width:100%}.tr>*{position:relative}.tr .n{font:italic 500 14px/1 var(--serif);color:var(--ink2)}.tr .th{width:26px;height:26px;border-radius:50%;overflow:hidden;position:relative;background:#1a1a1e;box-shadow:0 0 0 1px rgba(255,255,255,.26)}.tr .th::before{content:\"\";position:absolute;inset:0;background:#222 var(--ti) center/cover}.tr .th::after{content:\"\";position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:var(--bg)}.tr .t{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font:600 13px/1.15 var(--serif);letter-spacing:.04em;text-transform:uppercase;color:var(--ink2);transition:color .3s}.tr:hover .t,.tr.cur .t,.tr.cur .n{color:var(--ink)}.tr.cur{cursor:default}.tr.cur .th{animation:sp 2.4s linear infinite}.oth{margin-top:20px;min-height:0;flex:0 1 auto;overflow-y:auto;scrollbar-width:none}.al{display:grid;grid-template-columns:24px 1fr;align-items:baseline;width:100%;padding:10px 2px;border-bottom:1px solid var(--line);font:400 11.5px/1.25 var(--fell);letter-spacing:.14em;color:var(--ink2);transition:color .3s}.al:hover,.al.open{color:var(--ink)}.al em{font:400 10px/1 var(--sans);letter-spacing:.2em;font-style:normal}.sub{display:none;list-style:none;margin:0;padding:2px 0 8px}.sub.open{display:block}.sub .tr{grid-template-columns:20px 1fr;border-bottom:0;padding:6px 2px}.sub .tr .t{font-size:12px}.bot{margin-top:auto;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}.bot .cart{height:32px;padding:0 11px;gap:8px;font-size:10.5px;letter-spacing:.14em}.bot .lk{font:400 11px/1 var(--fell);letter-spacing:.16em;color:var(--ink2);transition:color .3s}.bot .lk:hover{color:var(--ink)}.vd{position:absolute;inset:0;border-radius:50%;background:#070709;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 0 0 1px rgba(0,0,0,.6)}.vg{position:absolute;inset:0;border-radius:50%;--gl:1.3%;--ga:.17;background:radial-gradient(circle closest-side,transparent 0 calc(54% - var(--gl)),rgba(255,255,255,var(--ga)) calc(54% - var(--gl)) 54%,transparent 54% calc(71% - var(--gl)),rgba(255,255,255,var(--ga)) calc(71% - var(--gl)) 71%,transparent 71% calc(88% - var(--gl)),rgba(255,255,255,var(--ga)) calc(88% - var(--gl)) 88%,transparent 88%)}.vt{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.vt text{font:500 1.85px/1 Jost,sans-serif;letter-spacing:.5px;fill:rgba(255,255,255,.42)}.vl{position:absolute;left:33.2%;top:33.2%;width:33.6%;height:33.6%;border-radius:50%;overflow:hidden;background:#1a1a1e;box-shadow:0 0 0 1px rgba(255,255,255,.22)}.va{position:absolute;inset:0;background:#222 var(--art) center/cover no-repeat;transition:opacity .45s ease}.va2{opacity:0}.va2.on{opacity:1}.vh{position:absolute;left:47.6%;top:47.6%;width:4.8%;height:4.8%;border-radius:50%;background:#060608;box-shadow:0 0 0 1px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.2)}";var ALB0=[{"i": 0, "no": "01", "title": "Game Design", "span": "2024 — 2026", "cover": "media/J70968760200101.jpg", "disc": "media/D01073136102309.jpg", "tracks": [{"title": "The Final Defence", "href": "the-final-defence", "img": "media/C78630035860389.jpg", "disc": "", "year": "2026"}, {"title": "The Mist", "href": "the-mist", "img": "media/C04285945818021.jpg", "disc": "", "year": "2026"}, {"title": "Non-Standard Output", "href": "non-standard-output", "img": "media/J70968760200101.jpg", "disc": "", "year": "2024"}]}, {"i": 1, "no": "02", "title": "Film", "span": "2026", "cover": "media/I73306014985125.jpg", "disc": "media/Y07369882430373.jpg", "tracks": [{"title": "Heirloom", "href": "heirloom", "img": "media/O10955231226789.jpg", "disc": "", "year": "2026"}, {"title": "Train", "href": "train", "img": "media/B87001334672293.jpg", "disc": "", "year": "2026"}]}, {"i": 2, "no": "03", "title": "Interactive Design", "span": "2025 — 2026", "cover": "media/P56731424779173.jpg", "disc": "media/N27450039774117.jpg", "tracks": [{"title": "Touching Paradise", "href": "touching-paradise", "img": "media/N44481973496741.jpg", "disc": "media/N27450039774117.jpg", "year": "2026"}, {"title": "Embodied Cognition", "href": "embodied-cognition", "img": "media/C92644187188133.jpg", "disc": "", "year": "2025"}, {"title": "Sketch-a-Room", "href": "sketch-a-room", "img": "media/Y66514539867045.jpg", "disc": "", "year": "2025"}, {"title": "Block/Sketch", "href": "block-sketch", "img": "media/Y38631795174309.jpg", "disc": "", "year": "2025"}, {"title": "The Distance Between Cups", "href": "the-distance-between-cups", "img": "media/C74173967985573.jpg", "disc": "", "year": "2025"}, {"title": "The Unfolding", "href": "the-unfolding", "img": "media/N15489898343333.jpg", "disc": "", "year": "2025"}]}, {"i": 3, "no": "04", "title": "Architecture", "span": "2022 — 2025", "cover": "media/O50527814331301.jpg", "disc": "media/G87654605663141.jpg", "tracks": [{"title": "Resettlement", "href": "resettlement", "img": "media/Y53497543011237.jpg", "disc": "", "year": "2025"}, {"title": "Reawakening the Drowned Senses", "href": "reawakening-the-drowned-senses", "img": "media/W57552997215141.jpg", "disc": "", "year": "2025"}, {"title": "Urban Courtyard", "href": "urban-courtyard", "img": "media/U87948476918693.jpg", "disc": "", "year": "2024"}, {"title": "Cascade", "href": "cascade", "img": "media/W92861672942501.jpg", "disc": "", "year": "2023"}, {"title": "Reclaiming St. James Avenue", "href": "reclaiming-st-james-avenue", "img": "media/V92025633385381.jpg", "disc": "", "year": "2024"}, {"title": "Cats in a Restaurant", "href": "cats-in-a-restaurant", "img": "media/F13945346681765.jpg", "disc": "", "year": "2022"}]}, {"i": 4, "no": "05", "title": "Other Works", "span": "Misc.", "cover": "media/K43719810263973.jpg", "disc": "media/T32875933969317.jpg", "tracks": [{"title": "MISC", "href": "misc", "img": "media/K43719810263973.jpg", "disc": "", "year": ""}, {"title": "Digital Sketches", "href": "digital-sketches", "img": "media/M23176146889637.jpg", "disc": "", "year": ""}]}];
  function albums(){var a=null;try{a=JSON.parse(localStorage.getItem('zxAlbums'))}catch(e){}return a&&a.length?a:ALB0}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function nn(i){return(i<10?'0':'')+i}
  function goHref(h){var a=document.createElement('a');a.href=h;a.setAttribute('rel','history');a.style.display='none';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},50)}
  var HOMEI='<svg width="26" height="9" viewBox="0 0 30 10" fill="none" aria-hidden="true"><path d="M30 5H2M6 1L2 5l4 4" stroke="currentColor" stroke-width="1.2"/></svg>';
  var HOMECSS='.zxhome{display:flex;align-items:center;gap:12px;width:100%;padding:0 0 18px;margin:0 0 18px;border-bottom:1px solid var(--line);font:400 12.5px/1 var(--fell);letter-spacing:.22em;text-transform:uppercase;color:var(--ink);transition:color .25s,gap .25s}.zxhome:hover{color:#E2382B;gap:16px}.zxhome small{margin-left:auto;font:400 9.5px/1 var(--sans);letter-spacing:.18em;color:var(--ink3)}';
  function homeRow(root,onClick){var pl=root.querySelector('.pl');if(!pl||pl.querySelector('.zxhome'))return;var st=root.querySelector('style.zxh');if(!st){st=document.createElement('style');st.className='zxh';st.textContent=HOMECSS;root.appendChild(st)}var b=document.createElement('button');b.type='button';b.className='zxhome';b.innerHTML=HOMEI+'<span>Home</span><small>ALL RECORDS</small>';b.addEventListener('click',onClick);pl.insertBefore(b,pl.firstChild)}
  function plHome(){var h=document.getElementById('zx-pl');if(h&&h.shadowRoot)homeRow(h.shadowRoot,function(){var r=h.shadowRoot.querySelector('.rec');if(r)r.click();else goHref('/')})}
  function plLight(){
    var dark=!!document.querySelector('.pp,.zx-nw,.zx-records'),p=rpath(),A=albums(),cur=null;
    A.forEach(function(a,ai){a.tracks.forEach(function(t,ti){if(!cur&&t.href===p)cur={a:a,ai:ai,t:t,ti:ti}})});
    var H=document.getElementById('zx-pl2');
    if(dark||!cur){if(H)H.remove();document.documentElement.classList.remove('zx-pl2on');return}
    if(H&&H.__key===p)return;
    if(!H){H=document.createElement('div');H.id='zx-pl2';document.body.appendChild(H);H.attachShadow({mode:'open'});requestAnimationFrame(function(){requestAnimationFrame(function(){H.classList.add('on')})})}
    H.__key=p;document.documentElement.classList.add('zx-pl2on');
    if(!document.querySelector('link[data-zxf]')){var lk=document.createElement('link');lk.rel='stylesheet';lk.setAttribute('data-zxf','');lk.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@300;400;500&family=IM+Fell+English+SC&family=IM+Fell+English:ital@0;1&display=swap';document.head.appendChild(lk)}
    var a=cur.a,id='zxq'+Math.random().toString(36).slice(2,7),ring=esc((a.title+'  ·  SIDE A  ·  ZHIHUAN XU  ·  ').toUpperCase()),art=cur.t.disc||cur.t.img||a.disc||'';
    var tr=function(t,i,isCur,thumb){return '<li><button class="tr'+(isCur?' cur':'')+'" type="button" data-href="'+esc(t.href)+'"'+(thumb?' style="--ti:url(\''+esc(t.disc||t.img||a.cover||'')+'\')"':'')+'><span class="n">'+nn(i+1)+'</span>'+(thumb?'<span class="th"></span>':'')+'<span class="t">'+esc(t.title)+'</span></button></li>'};
    var f='<style>'+PLCSS+LIGHT+'</style><div class="pl"><div class="hd"><b>PLAYLIST</b><span>'+nn(cur.ai+1)+' / '+nn(A.length)+'</span></div>'+
      '<div class="now"><div class="disc"><div class="vd"><div class="vg"></div><svg class="vt" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="'+id+'" d="M50,50 m-18.7,0 a18.7,18.7 0 1,1 37.4,0 a18.7,18.7 0 1,1 -37.4,0"></path></defs><text><textPath href="#'+id+'">'+ring+ring+'</textPath></text></svg><div class="vl"><i class="va" style="--art:url(\''+esc(art)+'\')"></i><i class="va va2"></i></div><div class="vh"></div></div></div>'+
      '<div class="tx"><em><i></i>NOW PLAYING</em><b>'+esc(cur.t.title)+'</b><small>TRACK '+nn(cur.ti+1)+' / '+nn(a.tracks.length)+' · '+esc(a.title)+'</small></div></div>'+
      '<div class="lab"><span>'+esc(a.title.toUpperCase())+'</span><span>'+esc(a.span||'')+'</span></div><ol class="trs">'+a.tracks.map(function(t,i){return tr(t,i,i===cur.ti,true)}).join('')+'</ol>'+
      '<div class="oth"><div class="lab"><span>OTHER RECORDS</span></div>'+A.map(function(b,bi){return bi===cur.ai?'':'<button class="al" type="button" data-i="'+bi+'"><span>'+nn(bi+1)+'</span><span>'+esc(b.title.toUpperCase())+'</span></button><ol class="sub" data-i="'+bi+'">'+b.tracks.map(function(t,i){return tr(t,i,false,false)}).join('')+'</ol>'}).join('')+'</div>'+
      '<div class="bot"><button class="cart rec" type="button">'+HOMEI+'RECORDS</button><button class="lk about" type="button">ABOUT</button></div></div>';
    var R=H.shadowRoot;R.innerHTML=f;
    R.querySelectorAll('.tr').forEach(function(b){b.addEventListener('click',function(){if(!b.classList.contains('cur'))goHref(b.getAttribute('data-href'))})});
    R.querySelectorAll('.al').forEach(function(b){b.addEventListener('click',function(){var s=R.querySelector('.sub[data-i="'+b.getAttribute('data-i')+'"]'),o=!s.classList.contains('open');R.querySelectorAll('.sub.open,.al.open').forEach(function(x){x.classList.remove('open')});if(o){s.classList.add('open');b.classList.add('open')}})});
    R.querySelector('.rec').addEventListener('click',function(){goHref('/')});R.querySelector('.about').addEventListener('click',function(){goHref('about')});
    homeRow(R,function(){goHref('/')})}
  var LIGHT=':host{--bg:#fff;--ink:#1d1b1f;--ink2:rgba(29,27,31,.62);--ink3:rgba(29,27,31,.32);--line:rgba(29,27,31,.12);--bone:#2a2622;background:#fff;border-right:1px solid rgba(29,27,31,.08)}.cart:hover{background-color:rgba(29,27,31,.05)}';
  /* phones: the sidebars are hidden, so a small HOME button stays at the top-left */
  function mobHome(){var p=rpath(),on=false;albums().forEach(function(a){a.tracks.forEach(function(t){if(t.href===p)on=true})});var b=document.querySelector('body>.zx-mhome');if(!on){if(b)b.remove();return}if(b)return;b=el('a','zx-mhome',HOMEI+'<span>Home</span>');b.href='/';b.setAttribute('rel','history');document.body.appendChild(b);b.classList.toggle('sh',scrollY>140||!document.querySelector('.pp'))}
  function sidebars(){plHome();plLight();mobHome();document.documentElement.classList.toggle('zx-mhon',!!document.querySelector('body>.zx-mhome'));
    /* the empty lines Cargo uses to push the project facts down on a wide screen are hidden on phones */
    document.querySelectorAll('.page:not(.pinned) .zx-detb').forEach(function(d){var n=d.previousSibling,brs=[];while(n&&(n.nodeName==='BR'||(n.nodeType===3&&!n.textContent.trim()))){if(n.nodeName==='BR')brs.push(n);n=n.previousSibling}brs.forEach(function(b){b.classList.add('zx-brh')})});document.querySelectorAll('.page:not(.pinned) .infor:not(.zx-detb)').forEach(function(s){var n=s.lastChild;while(n&&(n.nodeName==='BR'||(n.nodeType===3&&!n.textContent.trim()))){if(n.nodeName==='BR')n.classList.add('zx-brh');n=n.previousSibling}})}
  setInterval(plHome,700);
  addEventListener('scroll',function(){var b=document.querySelector('body>.zx-mhome');if(b)b.classList.toggle('sh',scrollY>140||!document.querySelector('.pp'))},{passive:true});
  /* previous / next project on pages that have none (uses the groups of the left menu) */
  function prevnext(){
    if(document.querySelector('.pp-next,.zx-pn,.zx-records,.zx-nw'))return;
    var page=document.querySelector('.page:not(.pinned) bodycopy');if(!page)return;
    var cur=null,p=rpath();document.querySelectorAll('.zx-menu a[href]').forEach(function(a){if(!cur&&a.getAttribute('href')===p)cur=a});
    if(!cur)return;var grp=cur.closest('details');if(!grp)return;
    var ls=[].slice.call(grp.querySelectorAll('a[href]')),k=ls.indexOf(cur);if(ls.length<2)return;
    var a=ls[(k-1+ls.length)%ls.length],b=ls[(k+1)%ls.length],t=function(x){return x.textContent.replace(/\s+/g,' ').trim()};
    var n=el('nav','zx-pn','<a href="'+a.getAttribute('href')+'"><span>Previous</span><b>← '+t(a)+'</b></a><a href="'+b.getAttribute('href')+'"><span>Next</span><b>'+t(b)+' →</b></a>');
    page.appendChild(n);
  }

  /* progress line, back to top, chapter rail */
  function chrome(){
    if(document.querySelector('.zx-prog'))return;
    var long=function(){return de.scrollHeight>innerHeight*1.4};
    var bar=el('div','zx-prog'),top=el('button','zx-top','<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M7 13V1M2 6l5-5 5 5"/></svg>');
    top.setAttribute('aria-label','Back to top');top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
    document.body.appendChild(bar);document.body.appendChild(top);
    var secs=[].slice.call(document.querySelectorAll('.pp .pp-sec')).filter(function(s){return s.querySelector('.pp-h2')}),rail=null,items=[];
    if(secs.length>1){rail=el('nav','zx-chap');
      secs.forEach(function(s,i){var num=s.querySelector('.pp-num'),h=s.querySelector('.pp-h2');
        var b=el('button','', '<span>'+h.innerHTML.replace(/<br[^>]*>/g,' ').replace(/<[^>]+>/g,'')+'</span><i>'+(num?num.textContent.trim():i+1)+'</i>');
        b.addEventListener('click',function(){scrollTo({top:s.getBoundingClientRect().top+scrollY-40,behavior:'smooth'})});rail.appendChild(b);items.push(b)});
      document.body.appendChild(rail)}
    function upd(){var d=dark();[bar,top].concat(rail?[rail]:[]).forEach(function(e){e.classList.toggle('zx-dk',d)});
      var max=de.scrollHeight-innerHeight,y=scrollY;bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';bar.style.opacity=long()?1:0;
      top.classList.toggle('on',long()&&y>innerHeight*0.9);
      if(rail){var k=-1;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*0.45)k=i});items.forEach(function(b,i){b.classList.toggle('on',i===k)});rail.classList.toggle('on',y>innerHeight*0.4)}}
    var t=0;addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(function(){t=0;upd()})},{passive:true});addEventListener('resize',upd);upd();setTimeout(upd,1500);
  }

  /* phone menu */

  /* ABOUT entry on the home shelf */
  function homeAbout(){if(purl()!==''||document.querySelector('.zx-ha'))return;var a=el('a','zx-ha','<i></i>ABOUT');a.href='about';document.body.appendChild(a)}

  /* ABOUT page: dark "liner notes" layout built from the page's own text */
  function aboutPage(){
    if(purl()!=='about'||document.querySelector('.zx-ab'))return;
    var pg=document.querySelector('.page[page-url="about"]');if(!pg)return;
    var bc=pg.querySelector('bodycopy');if(!bc)return;
    var mi=pg.querySelector('media-item'),im=mi&&mi.shadowRoot&&mi.shadowRoot.querySelector('img'),src=im?(im.getAttribute('src')||''):'';
    var cols=pg.querySelectorAll('column-unit'),side=cols[0],main=cols[cols.length-1];
    function paras(n){var out=[],cur='';(function walk(x){x.childNodes.forEach(function(c){if(c.nodeType===3)cur+=c.textContent;else if(c.nodeName==='BR'){out.push(cur);cur=''}else if(c.nodeType===1&&c.nodeName!=='MEDIA-ITEM')walk(c)})})(n);out.push(cur);
      var ps=[],buf='';out.forEach(function(l){l=l.replace(/\s+/g,' ').trim();if(l)buf+=(buf?' ':'')+l;else if(buf){ps.push(buf);buf=''}});if(buf)ps.push(buf);return ps}
    var ps=main?paras(main):[],hello='Welcome';if(ps.length){var hm=ps[0].match(/^(.{3,40}?!)\s+(.+)$/);if(hm){hello=hm[1];ps[0]=hm[2]}else if(ps[0].length<60)hello=ps.shift()}
    var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var st=side?side.textContent:'',em=(st.match(/[\w.+-]+@[\w-]+(?:\.[a-z]+)+/)||[''])[0],tel=(st.match(/\+?\d[\d ]{7,}\d/)||[''])[0].trim();
    var ig=side&&side.querySelector('a[href*="instagram"]'),li=document.querySelector('a[href*="linkedin"]');
    var rows=[];if(em)rows.push(['Email',em,'mailto:'+em]);if(tel)rows.push(['Telephone',tel,'tel:'+tel.replace(/\s/g,'')]);if(ig)rows.push(['Instagram','@'+(ig.href.replace(/\/+$/,'').split('/').pop()),ig.href]);if(li)rows.push(['LinkedIn','Eunia Xu',li.href]);
    var arr='<svg viewBox="0 0 28 10" width="24" height="9" fill="none" stroke="currentColor"><path d="M28 5H1M5 1L1 5l4 4"/></svg>';
    var h='<div class="zx-ab-top"><a class="zx-ab-back" href="">'+arr+'Records</a><span>Zhihuan Xu · Portfolio</span></div>'+
      '<div class="zx-ab-in"><div class="zx-ab-l"><div class="zx-ab-sl"><div class="zx-ab-disc"><b></b></div>'+(src?'<img src="'+esc(src)+'" alt="Eunia">':'')+'</div>'+
      '<p class="zx-ab-k"><i></i>N° 00 · Side B</p><h1>Eunia</h1><p class="zx-ab-s">Zhihuan Xu · Designer</p>'+
      '<ol class="zx-ab-c">'+rows.map(function(r,i){return '<li><a href="'+esc(r[2])+'"'+(/^http/.test(r[2])?' target="_blank" rel="noopener"':'')+'><span>'+(i<9?'0':'')+(i+1)+'</span><em>'+r[0]+'</em><u></u><b>'+esc(r[1])+'</b></a></li>'}).join('')+'</ol></div>'+
      '<div class="zx-ab-r"><p class="zx-ab-h">Liner notes</p><h2>'+esc(hello)+'</h2>'+ps.map(function(p,i){return '<p'+(i?'':' class="lead"')+'>'+esc(p)+'</p>'}).join('')+
      '<p class="zx-ab-end"><i></i>33⅓ RPM · 2027<i></i></p></div></div>';
    if(!document.querySelector('link[href*="Cormorant"]')){var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Jost:wght@300;400;500&family=IM+Fell+English+SC&display=swap';document.head.appendChild(fl)}
    var ab=el('section','zx-ab',h);document.body.appendChild(ab);de.classList.add('zx-about');
  }

  /* columns: the export froze their widths in px; size them from their spans, stack on phones */
  function cols(){var m=innerWidth<=700;document.querySelectorAll('column-set').forEach(function(cs){
    var us=[].filter.call(cs.children,function(c){return c.tagName==='COLUMN-UNIT'});if(!us.length)return;
    if(m){cs.style.flexDirection='column';us.forEach(function(u){u.style.setProperty('--column-width','100%');u.style.marginRight='0';u.style.flexBasis='auto';u.style.width='100%';if(!u.textContent.trim()&&!u.querySelector('media-item,iframe,img,video,gallery-grid,gallery-slideshow'))u.style.display='none';else u.style.display=''});return}
    cs.style.flexDirection='';var tot=0;us.forEach(function(u){tot+=parseFloat(u.getAttribute('span'))||1});
    var g=parseFloat(getComputedStyle(us[0]).marginRight)||0,W=cs.clientWidth-g*(us.length-1);if(W<=0)return;
    us.forEach(function(u){u.style.display='';u.style.marginRight='';u.style.flexBasis='';u.style.width='';u.style.setProperty('--column-width',(W*(parseFloat(u.getAttribute('span'))||1)/tot).toFixed(2)+'px')})})}
  addEventListener('resize',cols);

  /* image grids: same frozen-px problem; scale every cell to the real width */
  function grids(){document.querySelectorAll('gallery-grid').forEach(function(g){
    var its=[].filter.call(g.children,function(c){return c.tagName==='MEDIA-ITEM'});if(!its.length)return;
    var cs=getComputedStyle(g),n=parseInt(cs.getPropertyValue('--grid-columns'))||3,gw=parseFloat(cs.getPropertyValue('--grid-gutter-width'))||0,W=g.clientWidth;if(!W)return;
    var w=(W-gw*(n-1))/n;its.forEach(function(m){if(!m.__zg){var s=getComputedStyle(m);m.__zg=[parseFloat(s.getPropertyValue('--grid-width'))||0,parseFloat(s.getPropertyValue('--frame-padding'))||0]}
      if(!m.__zg[0])return;var k=w/m.__zg[0];m.style.setProperty('--grid-width',w.toFixed(2)+'px');if(m.__zg[1])m.style.setProperty('--frame-padding',(m.__zg[1]*k).toFixed(2)+'px')})})}
  addEventListener('resize',grids);
  addEventListener('DOMContentLoaded',function(){setTimeout(function(){de.classList.remove('zx-txin')},50);if(purl()===''){var l=document.createElement('link');l.rel='prefetch';l.href='preview';document.head.appendChild(l)}});
  function mnav(){
    if(document.querySelector('.zx-mb'))return;var menu=document.querySelector('.zx-menu details');if(!menu)return;
    var btn=el('button','zx-mb','<i></i><i></i><i></i>');btn.setAttribute('aria-label','Menu');
    var html='<a class="zx-mh" href="">Records</a>';
    document.querySelectorAll('.zx-menu details').forEach(function(d){var s=d.querySelector('summary');html+='<h4>'+(s?s.textContent.trim():'')+'</h4>';
      d.querySelectorAll('a[href]').forEach(function(a){html+='<a href="'+a.getAttribute('href')+'"'+(a.getAttribute('href')===rpath()?' class="here"':'')+'>'+a.textContent.replace(/\s+/g,' ').trim()+'</a>'})});
    html+='<a class="zx-mh" href="about">About</a>';
    var ov=el('div','zx-mo',html);btn.addEventListener('click',function(){var o=ov.classList.toggle('on');btn.classList.toggle('on',o);document.body.style.overflow=o?'hidden':''});
    document.body.appendChild(ov);document.body.appendChild(btn);
  }

  /* background music keeps its place from page to page */
  try{var saved=JSON.parse(sessionStorage.getItem('zxBgmMem')||'{}'),real;
    Object.defineProperty(window,'__zxBgm',{configurable:true,get:function(){return real},set:function(v){real=v;try{for(var k in saved)if(v.mem&&v.mem[k]==null)v.mem[k]=saved[k]}catch(e){}}});
    addEventListener('pagehide',function(){try{var B=real;if(!B)return;if(B.cur&&B.key)B.mem[B.key]=B.cur.currentTime;sessionStorage.setItem('zxBgmMem',JSON.stringify(B.mem))}catch(e){}});
  }catch(e){}


  /* in-page navigation, like Cargo: swap the page content instead of reloading, so the
     site scripts (record transitions, music, playlist) keep running across pages */
  var SPA=!!(Document.parseHTMLUnsafe&&history.pushState&&window.fetch);window.__zxSpa=SPA;
  var pcache={};
  function ptext(p){return pcache[p]||(pcache[p]=fetch(p,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).catch(function(e){delete pcache[p];throw e}))}
  function isAbout(p){return /^\/about\/?$/.test(p)}
  function after(){
    document.querySelectorAll('body>.zx-vw,body>.zx-chap,body>.zx-prog,body>.zx-top,body>.zx-mb,body>.zx-mo,body>.zx-ha,body>.zx-pn').forEach(function(e){e.remove()});
    document.body.style.overflow='';mob();vars();mob();here();about();all();setTimeout(all,400);
  }
  function go(url,push){
    if(!SPA||isAbout(url.pathname)||isAbout(location.pathname)){location.href=url.href;return}
    var from=location.href;
    ptext(url.pathname).then(function(t){
      if(push&&location.href!==from)return; /* something else already navigated */
      var d=Document.parseHTMLUnsafe(t),nc=d.querySelector('body>.content'),oc=document.querySelector('body>.content');
      if(!nc||!oc)throw new Error('shape');
      var have={};document.querySelectorAll('head style,body>style').forEach(function(s){have[s.textContent]=1});
      d.querySelectorAll('head style,body>style').forEach(function(s){if(!have[s.textContent])document.head.appendChild(document.adoptNode(s))});
      if(push)history.pushState({zx:1},'',url.pathname.replace(/\/?$/,'/')+url.search);
      document.title=d.title;var mobc=document.body.classList.contains('mobile');document.body.className=d.body.className;if(mobc)document.body.classList.add('mobile');
      fxLeave();
      oc.replaceWith(document.adoptNode(nc));
      scrollTo(0,0);after();
    }).catch(function(){location.href=url.href});
  }
  if(SPA){
    document.addEventListener('click',function(e){
      if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var path=e.composedPath?e.composedPath():[],a=null;for(var i=0;i<path.length;i++){if(path[i].tagName==='A'&&path[i].hasAttribute&&path[i].hasAttribute('href')){a=path[i];break}}
      if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
      var raw=a.getAttribute('href');if(/^(mailto:|tel:|#|javascript:)/i.test(raw))return;
      var url;try{url=new URL(a.href)}catch(x){return}
      if(url.origin!==location.origin||/\.[a-z0-9]{2,5}$/i.test(url.pathname))return;
      if(url.pathname===location.pathname&&url.hash)return;
      e.preventDefault();go(url,true);
    });
    addEventListener('popstate',function(){go(new URL(location.href),false)});
    /* warm the cache when the pointer rests on a link */
    document.addEventListener('pointerover',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;try{var u=new URL(a.href);if(u.origin===location.origin&&!/\.[a-z0-9]{2,5}$/i.test(u.pathname)&&!isAbout(u.pathname))ptext(u.pathname).catch(function(){})}catch(x){}},{passive:true});
  }

  /* ===== interactive pieces inside project pages (built from the page's own pictures, by media hash) ===== */
  function mi(suf){var r=null;document.querySelectorAll('media-item[hash]').forEach(function(m){if(!r&&m.getAttribute('hash').slice(-suf.length)===suf&&!m.closest('.zx-ba'))r=m});return r}
  function msrc(m){var sr=m&&m.shadowRoot;if(!sr)return null;var v=sr.querySelector('video'),i=sr.querySelector('img[src]:not([src=""])');if(v)return{t:'v',s:v.getAttribute('data-zxsrc')||v.getAttribute('src')||v.currentSrc};return i?{t:'i',s:i.getAttribute('src')}:null}
  function capOf(m){var c=m.closest('.pp-cell');c=c&&c.querySelector('.pp-cap-line');return c?c.textContent.replace(/\s+/g,' ').trim():''}
  function duck(on){try{var B=window.__zxBgm;if(B&&B.cur&&B.fade)B.fade(B.cur,on?0:(B.vol==null?0.5:B.vol),on?400:900)}catch(e){}}
  function mmss(t){t=Math.round(t);return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}

  /* 1 · drag to compare: sketch -> final */
  var BA=[];
  function dims(m){var e=m.shadowRoot&&m.shadowRoot.querySelector('video,img[width]');var w=e&&+e.getAttribute('width'),h=e&&+e.getAttribute('height');return w&&h?[w,h]:[16,9]}
  function labs(a,b){var x=capOf(a).split('·'),y=capOf(b).split('·'),p=function(s){return (s||'').replace(/^\s*My /,'').trim()};var A=p(x[0]),B=p(y[0]);if(A===B&&x[1]&&y[1]){A=p(x[1]);B=p(y[1])}return[A||'Before',B||'After']}
  function sliders(){BA.forEach(function(p){var a=mi(p[0]),b=mi(p[1]);if(!a||!b||b.__zxba)return;var A=msrc(a),B=msrc(b);if(!A||!B)return;b.__zxba=1;
    var g=b.closest('.pp-gallery');if(!g)return;
    var w=el('div','zx-ba');w.tabIndex=0;w.setAttribute('role','slider');w.setAttribute('aria-label','Compare sketch and final');
    function layer(o,c){var e=o.t==='v'?document.createElement('video'):new Image();if(o.t==='v'){e.muted=true;e.loop=true;e.playsInline=true;e.preload='none';e.setAttribute('data-zxba','')}else e.loading='lazy';e.src=o.s;e.className=c;e.draggable=false;return e}
    var after=layer(B,'zx-ba-b'),before=layer(A,'zx-ba-a');
    [after,before].forEach(function(e){if(e.tagName!=='VIDEO'){w.appendChild(e);return}var hst=el('span',e.className+' zx-ba-v');e.className='';var s=hst.attachShadow({mode:'open'});s.innerHTML='<style>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}</style>';s.appendChild(e);w.appendChild(hst)});
    var L=labs(a,b),D=dims(b);w.style.aspectRatio=D[0]+' / '+D[1];if(D[0]<D[1])w.classList.add('pt');w.appendChild(el('span','zx-ba-l zx-ba-la',L[0]));w.appendChild(el('span','zx-ba-l zx-ba-lb',L[1]));
    var h=el('i','zx-ba-h','<b><svg viewBox="0 0 20 10" width="18" height="9" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 1L2 5l4 4M14 1l4 4-4 4"/></svg></b>');w.appendChild(h);
    var P=50;function set(v){P=Math.max(0,Math.min(100,v));w.style.setProperty('--p',P+'%');w.setAttribute('aria-valuenow',Math.round(P))}set(50);
    function at(e){var r=w.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
    w.addEventListener('pointerdown',function(e){w.setPointerCapture(e.pointerId);w.classList.add('drag');at(e);e.preventDefault()});
    w.addEventListener('pointermove',function(e){if(w.classList.contains('drag'))at(e)});
    ['pointerup','pointercancel'].forEach(function(n){w.addEventListener(n,function(){w.classList.remove('drag')})});
    w.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){set(P-4);e.preventDefault()}else if(e.key==='ArrowRight'){set(P+4);e.preventDefault()}});
    var vids=[after,before].filter(function(e){return e.tagName==='VIDEO'});if(vids.length)new IntersectionObserver(function(es){es.forEach(function(x){vids.forEach(function(v){if(x.isIntersecting){var q=v.play();q&&q.catch&&q.catch(function(){})}else v.pause()})})},{threshold:.2}).observe(w);
    var box=g.nextElementSibling;if(!box||!box.classList.contains('zx-fx')){box=el('div','zx-fx');box.appendChild(el('p','zx-fx-k','<i></i>Drag to compare'));box.appendChild(el('div','zx-fx-row'));g.parentNode.insertBefore(box,g.nextSibling)}box.querySelector('.zx-fx-row').appendChild(w)})}

  /* 2 · storyboard frame -> that shot in the film (HEIRLOOM); seconds measured from the film */
  var FILM='70848880585637',SHOTS=[['76242341',6],['85793957',31],['95345573',43],['04897189',51],['14448805',57],['24000421',69],['33552037',83],['43103653',96],['52655269',106],['62206885',110],['71758501',114],['81310117',117],['90861733',120]],SHOTEND=123;
  var dock=null;
  function shotDock(){if(dock&&dock.host.isConnected)return dock;var f=mi(FILM),S=msrc(f);if(!S||S.t!=='v')return null;
    var host=el('div');host.id='zx-shot';document.body.appendChild(host);var sh=host.attachShadow({mode:'open'});
    sh.innerHTML='<style>:host{all:initial;position:fixed;right:22px;bottom:84px;z-index:2147483200;width:min(420px,calc(100vw - 28px));font:400 11px/1.3 Jost,Arial,Helvetica,sans-serif;color:#E9E6EE;opacity:0;transform:translateY(14px);transition:opacity .35s ease,transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:none}:host(.on){opacity:1;transform:none;pointer-events:auto}.c{background:#0b0b0d;border:1px solid rgba(233,230,238,.22);box-shadow:0 24px 60px rgba(0,0,0,.6)}video{display:block;width:100%;aspect-ratio:16/9;background:#000;object-fit:cover}.b{display:flex;align-items:center;gap:12px;padding:10px 12px}.t{flex:1;min-width:0}.t small{display:block;letter-spacing:.26em;text-transform:uppercase;color:rgba(233,230,238,.55);font-size:9.5px}.t b{display:block;margin-top:5px;font:600 17px/1.1 "Cormorant Garamond",Georgia,serif;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}button{all:unset;cursor:pointer;width:30px;height:30px;border:1px solid rgba(233,230,238,.3);border-radius:50%;display:grid;place-items:center;color:#E9E6EE;flex:none}button:hover{background:rgba(233,230,238,.1)}.p{height:2px;background:rgba(233,230,238,.15)}.p i{display:block;height:100%;width:0;background:#E9E6EE}@media(max-width:700px){:host{right:14px;bottom:70px}}</style><div class="c"><video playsinline preload="metadata"></video><div class="p"><i></i></div><div class="b"><div class="t"><small></small><b></b></div><button class="r" title="Play / pause"><svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M2 1l7 4-7 4z"/></svg></button><button class="x" title="Close"><svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" fill="none" stroke-width="1.2"><path d="M1 1l8 8M9 1l-8 8"/></svg></button></div></div>';
    var v=sh.querySelector('video');v.src=S.s;var d={host:host,v:v,a:0,b:0};
    v.addEventListener('timeupdate',function(){var k=(v.currentTime-d.a)/Math.max(.1,d.b-d.a);sh.querySelector('.p i').style.width=Math.max(0,Math.min(1,k))*100+'%';if(v.currentTime>=d.b-.05&&!v.paused)v.pause()});
    sh.querySelector('.r').addEventListener('click',function(){if(v.paused){if(v.currentTime>=d.b-.1)v.currentTime=d.a;v.play()}else v.pause()});
    d.close=function(){v.pause();host.classList.remove('on');duck(false);document.querySelectorAll('.zx-sb.on').forEach(function(e){e.classList.remove('on')})};
    sh.querySelector('.x').addEventListener('click',d.close);
    d.show=function(a,b,k,t){d.a=a;d.b=b;sh.querySelector('small').textContent=k;sh.querySelector('b').textContent=t;host.classList.add('on');duck(true);var go=function(){v.currentTime=a;var q=v.play();q&&q.catch&&q.catch(function(){})};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true})};
    return dock=d}
  function shots(){if(!mi(FILM))return;SHOTS.forEach(function(s,i){var m=mi(s[0]);if(!m||m.__zxsb)return;var box=m.closest('.pp-img');if(!box)return;m.__zxsb=1;box.style.position='relative';
    var end=i+1<SHOTS.length?SHOTS[i+1][1]:SHOTEND,b=el('button','zx-sb','<svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor"><path d="M0 0l8 4.5L0 9z"/></svg><span>'+mmss(s[1])+'</span>');b.type='button';b.title='Play this shot in the film';
    b.addEventListener('click',function(e){e.stopPropagation();var d=shotDock();if(!d)return;document.querySelectorAll('.zx-sb.on').forEach(function(x){x.classList.remove('on')});b.classList.add('on');d.show(s[1],end,'In the film · '+mmss(s[1])+' – '+mmss(end),capOf(m)||('Shot '+(i+1)))});box.appendChild(b)})}

  /* HEIRLOOM: the five story objects become icons you can pick up — each opens its moment in the film; the same icons sit on the room render and beside the chapters they belong to */
  var OBJ=[['cup',57,66,null,[35.2,61.5]],['note',45,56,'The note',null],['door',110,118,null,null],['hand',120,127,'The double',[43,42]],['house',128,152,'The revelation',[45,22]]];
  function objects(){if(purl()!=='doll-house')return;var chain=document.querySelector('.page:not(.pinned) .cd-chain');if(!chain||chain.__zxo)return;var cards=[].slice.call(chain.querySelectorAll('.cd-card'));if(cards.length!==OBJ.length)return;
    var srcs=cards.map(function(c){var s=msrc(c.querySelector('media-item'));return s&&s.s});if(srcs.some(function(s){return !s}))return;chain.__zxo=1;chain.classList.add('zx-oc');
    var D=cards.map(function(c,i){var q=function(s){var e=c.querySelector(s);return e?e.textContent.trim():''};return{t:q('.cd-t'),k:q('.cd-k'),d:q('.cd-d'),ic:srcs[i],a:OBJ[i][1],b:OBJ[i][2],ch:OBJ[i][3],still:'media/board/hl-'+OBJ[i][0]+'.jpg'}});
    function sec(name){var r=null;document.querySelectorAll('.page:not(.pinned) .pp-sec').forEach(function(s){var h=s.querySelector('.pp-h2');if(h&&h.textContent.replace(/\s+/g,' ').trim()===name)r=s});return r}
    function play(i){var d=shotDock();if(d)d.show(D[i].a,D[i].b,'In the film · '+mmss(D[i].a)+' – '+mmss(D[i].b),D[i].t+' · '+D[i].k)}
    var pan=el('div','zx-od','<button type="button" class="zx-od-still" title="Play this moment in the film"><img alt=""><i><svg width="14" height="16" viewBox="0 0 8 9" fill="currentColor"><path d="M0 0l8 4.5L0 9z"/></svg></i></button><div class="zx-od-t"><small></small><b></b><em></em><p></p><div class="zx-od-b"><button type="button" class="pl">▶ Play this moment</button><button type="button" class="ch">How it was made →</button></div><div class="zx-od-n"><button type="button" class="pv" aria-label="Previous object">←</button><span></span><button type="button" class="nx" aria-label="Next object">→</button></div></div>');
    chain.parentNode.insertBefore(pan,chain.nextSibling);var hint=el('p','zx-oh','Pick an object · each one opens its moment in the film');chain.parentNode.insertBefore(hint,chain);
    var cur=-1;function sel(i,quiet){i=(i+D.length)%D.length;cur=i;cards.forEach(function(c,k){c.classList.toggle('on',k===i)});var o=D[i];pan.classList.remove('sw');pan.getBoundingClientRect();pan.classList.add('on','sw');pan.querySelector('img').src=o.still;pan.querySelector('small').textContent='Object '+(i+1)+' of '+D.length+' · in the film '+mmss(o.a)+' – '+mmss(o.b);pan.querySelector('b').textContent=o.t;pan.querySelector('em').textContent=o.k;pan.querySelector('p').textContent=o.d;pan.querySelector('.ch').style.display=o.ch&&sec(o.ch)?'':'none';pan.querySelector('.zx-od-n span').textContent=(i+1)+' / '+D.length;pan.style.setProperty('--ax',((i+.5)/D.length*100)+'%')}
    cards.forEach(function(c,i){c.tabIndex=0;c.setAttribute('role','button');c.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();sel(i)},true);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}})});
    pan.querySelector('.zx-od-still').addEventListener('click',function(){play(cur)});pan.querySelector('.pl').addEventListener('click',function(){play(cur)});
    pan.querySelector('.ch').addEventListener('click',function(){var s=sec(D[cur].ch);if(s)s.scrollIntoView({behavior:'smooth',block:'start'})});
    pan.querySelector('.pv').addEventListener('click',function(){sel(cur-1)});pan.querySelector('.nx').addEventListener('click',function(){sel(cur+1)});
    sel(0);
    try{var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.disconnect();cards.forEach(function(c,k){setTimeout(function(){c.classList.add('zx-pop');setTimeout(function(){c.classList.remove('zx-pop')},600)},k*160)})}})},{threshold:.5});io2.observe(chain)}catch(e){}
    function back(i){chain.scrollIntoView({behavior:'smooth',block:'center'});sel(i)}
    /* icons beside the chapters they belong to */
    D.forEach(function(o,i){if(!o.ch)return;var s=sec(o.ch),h=s&&s.querySelector('.pp-h2');if(!h||h.__zxi)return;h.__zxi=1;var b=el('button','zx-oi','<img alt="" src="'+o.ic+'">');b.type='button';b.title=o.t+' · back to the five objects';b.addEventListener('click',function(){back(i)});h.parentNode.insertBefore(b,h)});
    /* the same icons on the room render */
    var rm=mi('43677605'),box=rm&&rm.closest('.pp-img');if(box&&!rm.__zxo){rm.__zxo=1;box.style.position='relative';box.style.overflow='visible';box.classList.add('zx-os');
      D.forEach(function(o,i){var p=OBJ[i][4];if(!p)return;var b=el('button','zx-ob','<img alt="" src="'+o.ic+'"><span class="zx-ob-c"><b>'+o.t+'</b><em>'+o.k+'</em><u>'+o.d+'</u><s>▶ Play this moment · '+mmss(o.a)+'</s></span>');b.type='button';b.setAttribute('aria-label',o.t);b.style.left=p[0]+'%';b.style.top=p[1]+'%';if(p[0]>60)b.classList.add('l');
        b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();var on=b.classList.contains('on');box.querySelectorAll('.zx-ob.on').forEach(function(x){x.classList.remove('on')});if(!on)b.classList.add('on')},true);
        b.querySelector('s').addEventListener('click',function(e){e.stopPropagation();play(i)},true);box.appendChild(b)});
      var cp=box.parentNode.querySelector('.pp-cap-line,figcaption');var note=el('p','zx-oh zx-oh-in','Click an icon');box.appendChild(note)}}
  document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.zx-ob')))document.querySelectorAll('.zx-ob.on').forEach(function(x){x.classList.remove('on')})});

  /* 3 · hotspots on the flattened cupola (TOUCHING PARADISE); positions and wording follow the "Figure groups · notes" sheet and the table beside it */
  var HOT={'34706341':[[50,40.5,['G1']],[34,46,['G2','G4']],[24.5,57.5,['G3']],[87,38,['G6']]]};
  function hots(){Object.keys(HOT).forEach(function(k){var m=mi(k);if(!m||m.__zxhs)return;var box=m.closest('.pp-img');if(!box)return;
    var scope=box.closest('.pp-sec')||document,rows=[].slice.call(scope.querySelectorAll('.grp-r:not(.grp-h)'));if(!rows.length)return;m.__zxhs=1;box.style.position='relative';
    var grp=rows[0].parentNode,dots=[];
    function rowsOf(keys){return rows.filter(function(r){var t=r.textContent;return keys.some(function(g){return t.indexOf(g+' ')>=0})})}
    function clear(){dots.forEach(function(d){d.classList.remove('on')});rows.forEach(function(r){r.classList.remove('zx-row-on')});grp.classList.remove('zx-grp-on')}
    function pick(i){var was=dots[i].classList.contains('on');clear();if(was)return;dots[i].classList.add('on');grp.classList.add('zx-grp-on');rowsOf(HOT[k][i][2]).forEach(function(r){r.classList.add('zx-row-on')})}
    HOT[k].forEach(function(h,i){var d=el('button','zx-hs','<i>'+(i+1)+'</i>');d.type='button';d.style.left=h[0]+'%';d.style.top=h[1]+'%';d.setAttribute('aria-label','Show group '+h[2].join(', ')+' in the table');
      d.addEventListener('click',function(e){e.stopPropagation();pick(i)});box.appendChild(d);dots.push(d);
      rowsOf(h[2]).forEach(function(r){r.classList.add('zx-row');if(!r.querySelector('.zx-row-n')){var p=r.querySelector('p');p&&p.insertBefore(el('span','zx-row-n',String(i+1)),p.firstChild)}r.addEventListener('click',function(){pick(i)})})});
    var cap=box.parentNode.querySelector('.pp-cap-line');if(cap&&!cap.querySelector('em'))cap.appendChild(el('em','zx-hs-tip',' · tap a number'))})}

  /* 4 · scene sounds (THE UNFOLDING): one sound at a time, fading between them */
  var amb={a:null,btn:null};
  function ambStop(){if(amb.a){var a=amb.a;amb.a=null;fadeTo(a,0,500,function(){a.pause()})}if(amb.btn){amb.btn.classList.remove('on');var c=amb.btn.closest('.pp-row');c&&c.classList.remove('zx-amb-on');var k=amb.btn.closest('.pp-cell');k&&k.classList.remove('zx-amb-cur');amb.btn=null}duck(false)}
  function fadeTo(a,to,ms,done){clearInterval(a.__f);var from=a.volume,t0=Date.now();a.__f=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(a.__f);done&&done()}},40)}
  function sounds(){document.querySelectorAll('.pp-audio audio-player[src]').forEach(function(p){if(p.__zxamb)return;p.__zxamb=1;var cell=p.closest('.pp-cell'),wrap=p.parentNode,src=p.getAttribute('src'),name=(p.getAttribute('label')||'').replace(/\.\w+$/,'');
      p.style.display='none';var b=el('button','zx-amb','<i><svg class="pl" width="9" height="10" viewBox="0 0 9 10" fill="currentColor"><path d="M0 0l9 5-9 5z"/></svg><svg class="pa" width="9" height="10" viewBox="0 0 9 10" fill="currentColor"><path d="M0 0h3v10H0zM6 0h3v10H6z"/></svg></i><span><b>Sound</b>'+name+'</span><u><s></s><s></s><s></s><s></s></u>');b.type='button';
      b.addEventListener('click',function(){if(amb.btn===b){ambStop();return}ambStop();var a=new Audio(src);a.loop=true;a.volume=0;amb.a=a;amb.btn=b;b.classList.add('on');cell&&cell.classList.add('zx-amb-cur');var row=b.closest('.pp-row');row&&row.classList.add('zx-amb-on');duck(true);var q=a.play();q&&q.catch&&q.catch(function(){ambStop()});fadeTo(a,.9,700)});
      wrap.appendChild(b)})}

  /* overlay box that sits exactly over a media-item's picture */
  function over(m){if(m.__ov&&m.__ov.isConnected)return m.__ov;var p=m.parentNode;while(p.shadowRoot&&p.parentNode&&p.parentNode.nodeType===1)p=p.parentNode;if(getComputedStyle(p).position==='static')p.style.position='relative';var o=el('div','zx-ov');p.appendChild(o);
    function place(){if(!o.isConnected)return;var im=m.shadowRoot&&m.shadowRoot.querySelector('img'),r=(im||m).getBoundingClientRect(),pr=p.getBoundingClientRect();if(!r.width)return;o.style.left=(r.left-pr.left)+'px';o.style.top=(r.top-pr.top)+'px';o.style.width=r.width+'px';o.style.height=r.height+'px'}
    place();try{new ResizeObserver(place).observe(m)}catch(e){}addEventListener('resize',place);[300,1200,3000].forEach(function(t){setTimeout(place,t)});var tk=0;addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(function(){tk=0;place()})},{passive:true});return m.__ov=o}
  function figcap(m){var f=m.querySelector('figcaption');return f?f.textContent.replace(/\s+/g,' ').trim():capOf(m)}

  /* 5 · architecture: points on the overall drawing open the detail / render that belongs there */
  var HS2={'12030629':[[58.4,23.6,'49319077'],[69,33,'78285733'],[47,50.3,'69629093'],[68.7,57.8,'74160037'],[64,75.8,'87837349']],'24150693':[[19,15,'25787301'],[72.8,15.5,'25787301'],[72.8,38,'32768421']],
    '72942501':[[28,53,'11234213'],[50,22,'10815909'],[68,60,'45136805']],
    '67650725':[[11.3,9.5,null,'Trees to the north shelter the houses from the wind','Planting note on the drawing, translated'],[69,60,null,'Small shrubs stabilise the soil','Planting note on the drawing, translated'],[46,87.7,null,'Trees to the south give shade','Planting note on the drawing, translated']]};
  function hots2(){Object.keys(HS2).forEach(function(k){var m=mi(k);if(!m||m.__zxh2)return;var pts=HS2[k].filter(function(h){return h[3]||msrc(mi(h[2]))});if(!pts.length)return;m.__zxh2=1;var o=over(m);o.classList.add('zx-h2');
    pts.forEach(function(h,i){if(h[3]){var d0=el('button','zx-hs','<i>'+(i+1)+'</i>');d0.type='button';d0.style.left=h[0]+'%';d0.style.top=h[1]+'%';d0.setAttribute('aria-label',h[3]);var c0=el('div','zx-hc zx-hct'+(h[0]>55?' l':'')+(h[1]>60?' u':''),'<b>'+h[3]+'</b>'+(h[4]?'<span>'+h[4]+'</span>':''));d0.appendChild(c0);d0.addEventListener('click',function(e){e.stopPropagation();var on=d0.classList.contains('on');document.querySelectorAll('.zx-h2 .zx-hs.on').forEach(function(x){x.classList.remove('on')});if(!on)d0.classList.add('on')});o.appendChild(d0);return}var dm=mi(h[2]),S=msrc(dm),cap=figcap(dm),d=el('button','zx-hs','<i>+</i>');d.type='button';d.style.left=h[0]+'%';d.style.top=h[1]+'%';d.setAttribute('aria-label',cap||'Show detail');
      var c=el('div','zx-hc'+(h[0]>55?' l':'')+(h[1]>60?' u':''),'<img loading="lazy" alt="" src="'+S.s+'">'+(cap?'<b>'+cap+'</b>':'')+'<span>Click to enlarge</span>');d.appendChild(c);
      c.addEventListener('click',function(e){e.stopPropagation();view(S.s)});
      if(SIDE[k]){d.removeChild(c);var lf=h[0]<SIDE[k].mid;c.className='zx-sc '+(lf?'lf':'rt');c.style[lf?'left':'right']=SIDE[k].pad+'%';c.style.width=SIDE[k].w+'%';o.appendChild(c);d.__card=c;d.__x=h[0];d.__y=h[1];d.__l=lf}
      d.addEventListener('click',function(e){e.stopPropagation();var on=d.classList.contains('on');zxSideOff();document.querySelectorAll('.zx-h2 .zx-hs.on').forEach(function(x){x.classList.remove('on')});if(!on){d.classList.add('on');if(d.__card)sideShow(o,d)}});o.appendChild(d)})})}
  var SIDE={'12030629':{mid:55,pad:1.5,w:23}};
  function zxSideOff(){document.querySelectorAll('.zx-sc.on').forEach(function(x){x.classList.remove('on')});document.querySelectorAll('.zx-sl polyline').forEach(function(p){p.setAttribute('points','')})}
  function sideShow(o,d){var c=d.__card,W=o.clientWidth,H=o.clientHeight;c.classList.add('on');var ch=c.offsetHeight,py=d.__y/100*H,top=Math.max(6,Math.min(H-ch-6,py-ch*.35));c.style.top=top+'px';
    var sv=o.querySelector('.zx-sl');if(!sv){sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('class','zx-sl');sv.appendChild(document.createElementNS('http://www.w3.org/2000/svg','polyline'));o.insertBefore(sv,o.firstChild)}
    sv.setAttribute('viewBox','0 0 '+W+' '+H);var ln=sv.firstChild,px=d.__x/100*W,ex=d.__l?c.offsetLeft+c.offsetWidth:c.offsetLeft,ey=Math.max(top+14,Math.min(top+ch-14,py)),kx=d.__l?ex+16:ex-16;
    ln.setAttribute('points',px+','+py+' '+kx+','+ey+' '+ex+','+ey);var L=Math.hypot(kx-px,ey-py)+16;ln.style.transition='none';ln.style.strokeDasharray=L;ln.style.strokeDashoffset=L;ln.getBoundingClientRect();ln.style.transition='stroke-dashoffset .4s ease';ln.style.strokeDashoffset=0}
  document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.zx-h2 .zx-hs,.zx-h2 .zx-zs,.zx-sc')))zxSideOff();if(!(e.target.closest&&e.target.closest('.zx-h2 .zx-hs,.zx-h2 .zx-zs')))document.querySelectorAll('.zx-h2 .zx-hs.on,.zx-h2 .zx-zs.on').forEach(function(x){x.classList.remove('on')})});

  /* 6 · picture viewer: wheel / pinch to zoom, drag to move, arrows for the next picture */
  function pics(){var out=[];document.querySelectorAll('.page:not(.pinned) media-item.zoomable').forEach(function(m){if(m.closest('a,.zx-ba'))return;var S=msrc(m);if(S&&S.t==='i')out.push({s:S.s,c:figcap(m)})});return out}
  function view(src){var abs=function(u){try{return new URL(u,location.href).href}catch(e){return u}},list=pics(),k=-1;src=abs(src);list.forEach(function(p,i){p.s=abs(p.s);if(k<0&&p.s===src)k=i});if(k<0){list.unshift({s:src,c:''});k=0}if(!list.length)list=[{s:src,c:''}];
    var o=el('div','zx-vw','<img alt="" draggable="false"><div class="zx-vw-bar"><button class="zx-vw-x" aria-label="Close" title="Close (Esc)">×</button><i></i><button class="zx-vw-p" aria-label="Previous" title="Previous (←)">‹</button><em class="zx-vw-c"></em><button class="zx-vw-n" aria-label="Next" title="Next (→)">›</button><i></i><span class="zx-vw-z"><button data-z="-1" aria-label="Zoom out">−</button><button data-z="0" aria-label="Fit">Fit</button><button data-z="1" aria-label="Zoom in">+</button></span></div><div class="zx-vw-t"><span></span></div>');
    var im=o.querySelector('img'),s=1,x=0,y=0,pt={},pd=0,moved=0;
    function ap(a){im.style.transition=a?'transform .25s ease':'none';im.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';o.classList.toggle('zoomed',s>1.01)}
    function zoomAt(f,cx,cy){var ns=Math.max(1,Math.min(8,s*f));if(cx==null){cx=innerWidth/2;cy=innerHeight/2}var dx=cx-innerWidth/2,dy=cy-innerHeight/2;x=dx-(dx-x)*(ns/s);y=dy-(dy-y)*(ns/s);s=ns;if(s<=1.01){s=1;x=y=0}ap(true)}
    function show(i){k=(i+list.length)%list.length;s=1;x=y=0;ap(false);im.src=list[k].s;o.querySelector('.zx-vw-t span').textContent=list[k].c||'';o.querySelector('.zx-vw-c').textContent=list.length>1?(k+1)+' / '+list.length:'';o.classList.toggle('one',list.length<2)}
    function close(){o.style.opacity=0;setTimeout(function(){o.remove()},250);removeEventListener('keydown',key);document.body.style.overflow=''}
    function key(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(k+1);else if(e.key==='ArrowLeft')show(k-1);else if(e.key==='+'||e.key==='=')zoomAt(1.4);else if(e.key==='-')zoomAt(1/1.4)}
    o.addEventListener('wheel',function(e){e.preventDefault();zoomAt(e.deltaY<0?1.2:1/1.2,e.clientX,e.clientY)},{passive:false});
    o.addEventListener('pointerdown',function(e){if(e.target.closest('button'))return;o.setPointerCapture(e.pointerId);pt[e.pointerId]=[e.clientX,e.clientY];moved=0;var ids=Object.keys(pt);if(ids.length===2)pd=Math.hypot(pt[ids[0]][0]-pt[ids[1]][0],pt[ids[0]][1]-pt[ids[1]][1])});
    o.addEventListener('pointermove',function(e){var p=pt[e.pointerId];if(!p)return;var ids=Object.keys(pt);if(ids.length===2){pt[e.pointerId]=[e.clientX,e.clientY];var nd=Math.hypot(pt[ids[0]][0]-pt[ids[1]][0],pt[ids[0]][1]-pt[ids[1]][1]);if(pd){var f=nd/pd,ns=Math.max(1,Math.min(8,s*f));s=ns;ap(false)}pd=nd;moved=9;return}
      var dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);pt[e.pointerId]=[e.clientX,e.clientY];if(s>1.01){x+=dx;y+=dy;ap(false)}});
    function up(e){var had=pt[e.pointerId];delete pt[e.pointerId];pd=0;if(!had||e.target.closest('button'))return;if(moved<6){if(s>1.01){s=1;x=y=0;ap(true)}else if(e.target===im)zoomAt(2.5,e.clientX,e.clientY);else close()}}
    o.addEventListener('pointerup',up);o.addEventListener('pointercancel',function(e){delete pt[e.pointerId]});
    o.querySelector('.zx-vw-x').addEventListener('click',close);o.querySelector('.zx-vw-p').addEventListener('click',function(){show(k-1)});o.querySelector('.zx-vw-n').addEventListener('click',function(){show(k+1)});
    o.querySelectorAll('.zx-vw-z button').forEach(function(b){b.addEventListener('click',function(){var z=+b.getAttribute('data-z');if(!z){s=1;x=y=0;ap(true)}else zoomAt(z>0?1.5:1/1.5)})});
    addEventListener('keydown',key);document.body.appendChild(o);document.body.style.overflow='hidden';show(k);requestAnimationFrame(function(){o.style.opacity=1})}

  /* 7 · click-to-magnify points on big maps: each point sits on a place named on the map */
  var ZS={'28494757':[[20.5,11.5,'Amizmiz',{k:'62879397',W:1086,H:2200,c:[0,734,1086,720]}],[72.6,40.7,'Lmlil',{k:'62879397',W:1086,H:2200,c:[0,0,1086,716]}],[21.6,86.1,'Tenmel',{k:'62879397',W:1086,H:2200,c:[0,1472,1086,728]}]],
    '32314021':[[72.7,38.1,'Selby Tower'],[31.6,55.4,'Wellesley Community Centre'],[60.1,65.9,'Homewood Estates'],[48.2,73.5,'Towers in the park'],[79.2,70.6,'Via Bloor']],
    '13853349':[[50,51,'The site']],
    '81419685':[[16.6,70.5,"Artistic depiction of Fort Rouill\u00e9, c. 1750s",{k:'81419685',W:1234,H:792,c:[48, 598, 224, 150],pre:''}],[31.6,70.5,"View of York from the harbour looking north, in 1803",{k:'81419685',W:1234,H:792,c:[285, 600, 237, 148],pre:''}],[52.8,70.5,"Toronto waterfront, in 1900",{k:'81419685',W:1234,H:792,c:[536, 600, 179, 145],pre:''}],[66.0,70.5,"Toronto waterfront at the foot of York St, in 1936",{k:'81419685',W:1234,H:792,c:[730, 598, 179, 147],pre:''}],[77.0,70.5,"Waterfront looking north to the Royal York, in 1969",{k:'81419685',W:1234,H:792,c:[924, 600, 210, 140],pre:''}]]};
  function zspots(){Object.keys(ZS).forEach(function(k){var m=mi(k);if(!m||m.__zxzs)return;var im=m.shadowRoot&&m.shadowRoot.querySelector('img');if(!im)return;m.__zxzs=1;var o=over(m);o.classList.add('zx-h2');var src=im.getAttribute('src');
    ZS[k].forEach(function(p){var d=p[4]==='plus'?el('button','zx-hs zx-hsp','<i>+</i>'):el('button','zx-zs','<i></i>');d.title=p[2];d.type='button';d.style.left=p[0]+'%';d.style.top=p[1]+'%';d.setAttribute('aria-label','Magnify '+p[2]);
      var lk=p[3],lm=lk&&mi(lk.k),lf=lm&&full(lm),pop=el('div','zx-zp'+(lf?' wide':'')+(p[0]>60?' l':'')+(p[1]>62?' u':''),(lf?'':'<div class="zx-zl"></div>')+'<b>'+(lf?(lk.pre!=null?lk.pre:'Map · '):'')+p[2]+'</b><span>Click to open full size</span>');if(lf)pop.insertBefore(crop(lf.s,lk.W,lk.H,lk.c),pop.firstChild);d.appendChild(pop);
      pop.addEventListener('click',function(e){e.stopPropagation();view(lf?lf.s:src)});
      d.addEventListener('click',function(e){e.stopPropagation();var on=d.classList.contains('on');document.querySelectorAll('.zx-h2 .zx-hs.on,.zx-h2 .zx-zs.on').forEach(function(x){x.classList.remove('on')});if(on)return;
        if(lf){d.classList.add('on');return}var r=o.getBoundingClientRect(),L=pop.querySelector('.zx-zl'),S=L.offsetWidth||200,Z=Math.max(2.5,Math.min(4,(im.naturalWidth||r.width*3)/r.width));
        L.style.backgroundImage='url("'+src+'")';L.style.backgroundSize=(r.width*Z)+'px '+(r.height*Z)+'px';L.style.backgroundPosition=(-(p[0]/100*r.width*Z-S/2))+'px '+(-(p[1]/100*r.height*Z-S/2))+'px';d.classList.add('on')});
      o.appendChild(d)})})}

  /* architecture pages: project facts sit at the bottom of the left column, level with the last line of the text on the right */
  function lastBottom(e){var g=document.createRange();g.selectNodeContents(e);var rs=[].filter.call(g.getClientRects(),function(r){return r.width>2&&r.height>2});return rs.length?Math.max.apply(null,rs.map(function(r){return r.bottom})):null}
  function infoAlign(){var pg=document.querySelector('.page:not(.pinned)');if(!pg)return;var H1=[].filter.call(pg.querySelectorAll('h1'),function(h){return h.textContent.trim()})[0];if(!H1)return;var txt=pg.querySelector('.content-1');if(!txt)return;
    var tl=txt.getBoundingClientRect().left;pg.querySelectorAll('.zx-detb').forEach(function(e){e.style.top='0px'});
    var cand=[].filter.call(pg.querySelectorAll('.infor'),function(e){var r=e.getBoundingClientRect();return r.height>4&&r.right<tl+4});if(!cand.length)return;
    var det=cand[cand.length-1];
    if(!det.__zxw){det.__zxw=1;var ns=[].slice.call(det.childNodes),cut=-1,run=0;ns.forEach(function(n,ix){if(n.nodeName==='BR'){run++;if(run>=2)cut=ix}else if(!(n.nodeType===3&&!n.textContent.trim()))run=0});
      if(cut>=0&&cut<ns.length-1){var w=document.createElement('span');w.className='zx-det';ns.slice(cut+1).forEach(function(n){w.appendChild(n)});det.appendChild(w);det.__zxt=w}else{det.classList.add('zx-det');det.__zxt=det}}
    /* facts split over several spans move together */
    var blk=[det.__zxt];if(det.__zxt===det){for(var q=cand.length-2;q>=0;q--){var a=cand[q].getBoundingClientRect(),b=blk[0].getBoundingClientRect();if(b.top-a.bottom<8&&a.left<b.left+4&&!cand[q].contains(blk[0]))blk.unshift(cand[q]);else break}}
    blk.forEach(function(e){e.classList.add('zx-detb');e.style.position='relative';e.style.top='0px';if(e.className.indexOf('zx-det')>=0&&e.tagName==='SPAN'&&e.parentNode&&e.parentNode.classList&&e.parentNode.classList.contains('infor'))e.style.display='inline-block'});
    if(innerWidth<=700)return;
    var t=blk[blk.length-1],tb=lastBottom(txt),db=lastBottom(t);if(tb==null||db==null)return;var d=tb-db;
    if(d<0){var top=blk[0].getBoundingClientRect().top,pb=0,above=[H1].concat(cand.filter(function(c){return blk.indexOf(c)<0&&!blk.some(function(x){return c.contains(x)})}));
      if(det.__zxt!==det)above.push(det);
      above.forEach(function(e){if(!e)return;var g=document.createRange();if(e===det&&det.__zxt!==det){g.setStartBefore(det.firstChild);g.setEndBefore(det.__zxt)}else g.selectNodeContents(e);var cs=getComputedStyle(e),fs=parseFloat(cs.fontSize)||0,lh=parseFloat(cs.lineHeight)||fs*1.2,pad=Math.max(0,(lh-fs*1.1)/2);[].forEach.call(g.getClientRects(),function(r){if(r.height>2&&r.bottom<=top+1)pb=Math.max(pb,r.bottom-pad)})});
      d=Math.min(0,Math.max(d,-(top-pb-24)))}
    if(Math.abs(d)<innerHeight*1.5)blk.forEach(function(e){e.style.top=Math.round(d)+'px'})}
  addEventListener('resize',function(){clearTimeout(infoAlign.t);infoAlign.t=setTimeout(infoAlign,150)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){infoAlign()});

  /* 8 · storyboard as an animatic (THE FINAL DEFENCE) */
  var ANIM={'63931301':'63931301 73482917 83034533 92586149 02137765 11689381 21240997 30792613 40344229 49895845 59447461 68999077 78550693 88102309'};
  function animatics(){Object.keys(ANIM).forEach(function(k){var m0=mi(k);if(!m0||m0.__zxan)return;var g=m0.closest('.pp-flow,.pp-gallery');if(!g)return;m0.__zxan=1;
    var fr=ANIM[k].split(' ').map(function(h){var m=mi(h),S=msrc(m),l=m&&m.closest('.pp-vc,.pp-cell'),lb=l&&l.querySelector('.pp-lbl,.pp-cap-line,p'),gr=m&&m.closest('.pp-fg'),act=gr&&gr.querySelector('.pp-fgl');return S&&{s:S.s,c:(act?act.textContent.trim()+'  ·  ':'')+(lb?lb.textContent.trim():capOf(m))}}).filter(Boolean);if(fr.length<2)return;
    var b=el('button','zx-anb','<i><svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor"><path d="M0 0l9 5-9 5z"/></svg></i>Play the storyboard as an animatic');b.type='button';g.parentNode.insertBefore(b,g);
    b.addEventListener('click',function(){playAnim(fr)})})}
  function playAnim(fr){var o=el('div','zx-an','<div class="zx-an-f"><img alt=""><img alt=""></div><div class="zx-an-b"><span class="zx-an-c"></span><div class="zx-an-p">'+fr.map(function(){return '<i></i>'}).join('')+'</div><button class="pp" aria-label="Pause">❚❚</button><button class="x" aria-label="Close">×</button></div>');
    var ims=o.querySelectorAll('img'),bars=o.querySelectorAll('.zx-an-p i'),k=-1,cur=0,t=0,play=true,D=1700;
    fr.forEach(function(f){var i=new Image();i.src=f.s});
    function show(n){k=(n+fr.length)%fr.length;var nx=ims[1-cur];nx.src=fr[k].s;nx.classList.add('on');ims[cur].classList.remove('on');cur=1-cur;o.querySelector('.zx-an-c').textContent=fr[k].c+'  ·  '+(k+1)+' / '+fr.length;bars.forEach(function(b,i){b.className=i<k?'d':i===k?'a':''});bars[k].style.animationDuration=D+'ms';bars[k].style.animationPlayState=play?'running':'paused';clearTimeout(t);if(play)t=setTimeout(function(){if(k===fr.length-1){play=false;o.querySelector('.pp').textContent='↺';return}show(k+1)},D)}
    function close(){clearTimeout(t);o.style.opacity=0;setTimeout(function(){o.remove()},250);removeEventListener('keydown',key);document.body.style.overflow=''}
    function toggle(){if(!play&&k===fr.length-1){play=true;o.querySelector('.pp').textContent='❚❚';show(0);return}play=!play;o.querySelector('.pp').textContent=play?'❚❚':'▶';if(play)show(k);else{clearTimeout(t);bars[k].style.animationPlayState='paused'}}
    function key(e){if(e.key==='Escape')close();else if(e.key===' '){e.preventDefault();toggle()}else if(e.key==='ArrowRight')show(k+1);else if(e.key==='ArrowLeft')show(k-1)}
    o.querySelector('.x').addEventListener('click',close);o.querySelector('.pp').addEventListener('click',toggle);
    o.querySelector('.zx-an-f').addEventListener('click',function(e){var r=e.currentTarget.getBoundingClientRect();show(e.clientX<r.left+r.width/2?k-1:k+1)});
    bars.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
    addEventListener('keydown',key);document.body.appendChild(o);document.body.style.overflow='hidden';requestAnimationFrame(function(){o.style.opacity=1;show(0)})}

  /* 9 · THE MIST: press F (or the button) to carry the lantern; the page goes dark around the light */
  var lan=null;
  function lantern(){if(lan&&lan.b.isConnected)return;if(purl()!=='庄园游戏')return;
    var v=el('div','zx-lan'),b=el('button','zx-lanb','<i></i><span>Lantern</span><kbd>F</kbd>');b.type='button';b.title='Press F to carry the lantern';document.body.appendChild(v);document.body.appendChild(b);
    var x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf=0,on=false;
    function loop(){x+=(tx-x)*.18;y+=(ty-y)*.18;v.style.setProperty('--x',x+'px');v.style.setProperty('--y',y+'px');raf=Math.abs(tx-x)+Math.abs(ty-y)>.5?requestAnimationFrame(loop):0}
    function mv(e){var p=e.touches?e.touches[0]:e;if(!p)return;tx=p.clientX;ty=p.clientY;if(!raf)raf=requestAnimationFrame(loop)}
    function set(s){on=s;v.classList.toggle('on',on);b.classList.toggle('on',on);try{if(on&&window.__zxRec3!==undefined){}}catch(e){}}
    addEventListener('pointermove',mv,{passive:true});addEventListener('touchmove',mv,{passive:true});
    b.addEventListener('click',function(e){tx=e.clientX||innerWidth/2;ty=e.clientY||innerHeight/2;x=tx;y=ty;loop();set(!on)});
    function key(e){if(purl()!=='庄园游戏'||!b.isConnected)return;var t=e.target;if(t&&(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName)))return;if(e.key==='f'||e.key==='F'){set(!on)}else if(e.key==='Escape'&&on)set(false)}
    addEventListener('keydown',key);lan={b:b,v:v,off:function(){removeEventListener('keydown',key);removeEventListener('pointermove',mv);removeEventListener('touchmove',mv);v.remove();b.remove()}}}

  /* crop of a big picture as a CSS background (x,y,w,h in the picture's own pixels) */
  function crop(src,W,H,c){var d=el('div','zx-crop');d.style.backgroundImage='url("'+src+'")';d.style.aspectRatio=c[2]+' / '+c[3];d.style.backgroundSize=(W/c[2]*100)+'% '+(H/c[3]*100)+'%';d.style.backgroundPosition=(W===c[2]?0:c[0]/(W-c[2])*100)+'% '+(H===c[3]?0:c[1]/(H-c[3])*100)+'%';return d}
  function full(m){var im=m&&m.shadowRoot&&m.shadowRoot.querySelector('img');return im?{s:im.getAttribute('src'),w:+im.getAttribute('width'),h:+im.getAttribute('height')}:null}

  /* 10 · RECLAIMING ST. JAMES: the six interventions, existing (survey axonometric) next to proposed (the "After" legend); text is the drawing's own */
  var IV=[['Eliminate Barriers','Fences removed between street and courtyards',[883,75,299,192],[1949,79,166,166]],
    ['More Public Greenspace','Greenspace added by removing divided lanes and transforming them into linear community gardens for walking, gathering, and local food production',[69,809,299,189],[1949,267,166,165]],
    ['Singular Road Surface','Traffic-calming coloured pavers, inspired by Jan Gehl’s New Road theory, replace traditional lane markings to create a unified surface that slows vehicles and prioritizes pedestrian movement',[1307,204,286,179],[1949,453,166,165]],
    ['Elevated Crossing Area','A raised, cross-shaped intersection improves visibility and creates a safer shared zone for pedestrians',[526,877,153,121],[1949,636,166,165]],
    ['Tree Preservation','Old-growth trees will remain',null,[1949,820,166,152]],
    ['Add Sidewalk','Larger width by eliminating street parking',[495,134,223,199],[1949,998,166,165]]];
  function interventions(){var mb=mi('87105957'),ma=mi('32312485');if(!mb||!ma||ma.__zxiv)return;var B=full(mb),A=full(ma);if(!B||!A)return;B.w=2200;B.h=1130;A.w=2200;A.h=1236;ma.__zxiv=1;
    var host=ma;while(host.parentNode&&host.parentNode.nodeType===1&&!/^(BODYCOPY|COLUMN-UNIT)$/.test(host.parentNode.tagName)&&!host.parentNode.classList.contains('page-content'))host=host.parentNode;
    var w=el('div','zx-iv','<p class="zx-iv-k"><i></i>Six interventions · click one</p><div class="zx-iv-in"><ol></ol><div class="zx-iv-v"><figure class="e"><figcaption>Existing</figcaption><div class="s"></div></figure><figure class="p"><figcaption>Proposed</figcaption><div class="s"></div></figure><p class="t"></p></div></div>');
    var ol=w.querySelector('ol');IV.forEach(function(v,i){var li=el('li','','<button type="button"><span>0'+(i+1)+'</span>'+v[0]+'</button>');ol.appendChild(li);li.firstChild.addEventListener('click',function(){pick(i)})});
    function pick(i){ol.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k===i)});var v=IV[i],e=w.querySelector('.e .s'),p=w.querySelector('.p .s');e.innerHTML='';p.innerHTML='';
      w.querySelector('.e').classList.toggle('none',!v[2]);if(v[2])e.appendChild(crop(B.s,B.w,B.h,v[2]));else e.appendChild(el('div','zx-iv-na','Not shown in the survey drawing'));p.appendChild(crop(A.s,A.w,A.h,v[3]));w.querySelector('.t').innerHTML='<b>'+v[0]+'</b>'+v[1]+'.'}
    host.parentNode.insertBefore(w,host.nextSibling);pick(0)}

  /* 11 · NON-STANDARD OUTPUT: walk the first playthrough room by room, visual-novel style */
  var ROOMS='60200101 15738277 57595301 48690597 24978853 05354661 16009893 13405093 48358565 16054437 36994725 41064357'.split(' ');
  function rooms(){var m0=mi(ROOMS[0]);if(!m0||m0.__zxrm)return;var g=m0.closest('.pp-gallery,.pp-flow');if(!g)return;
    var L=ROOMS.map(function(h){var m=mi(h),S=msrc(m);return S&&{s:S.s,c:capOf(m).replace(/[？?]/,'?')}}).filter(Boolean);if(L.length<3)return;m0.__zxrm=1;
    var b=el('button','zx-anb','<i><svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor"><path d="M0 0l9 5-9 5z"/></svg></i>Walk through the rooms');b.type='button';g.parentNode.insertBefore(b,g);b.addEventListener('click',function(){walk(L)})}
  function walk(L){var o=el('div','zx-vn','<div class="zx-vn-bg"><img alt=""><img alt=""></div><div class="zx-vn-hud"><span>First playthrough</span><em></em></div><div class="zx-vn-box"><p class="n"></p><p class="q"></p><div class="ch"></div></div><button class="zx-vn-x" aria-label="Close">×</button>');
    var ims=o.querySelectorAll('img'),cur=0,k=-1,seen={};L.forEach(function(r){var i=new Image();i.src=r.s});
    function go(n){k=n;seen[n]=1;var nx=ims[1-cur];nx.src=L[n].s;nx.classList.add('on');ims[cur].classList.remove('on');cur=1-cur;
      o.querySelector('.zx-vn-hud em').textContent='Room '+(n+1)+' / '+L.length;o.querySelector('.n').textContent=L[n].c;
      var left=n>0?L[n-1]:null,right=n<L.length-1?L[n+1]:null,ch=o.querySelector('.ch');ch.innerHTML='';o.querySelector('.q').textContent=n===L.length-1?'The corridor runs on. There is nowhere left to go.':'Two doors. Which one?';
      if(left)ch.appendChild(btn('‹ Back to the '+left.c.toLowerCase(),function(){go(n-1)}));
      if(right)ch.appendChild(btn('Open the next door ›',function(){go(n+1)},1));else ch.appendChild(btn('Wake up',close,1))}
    function btn(t,f,p){var b=el('button',p?'p':'',t);b.type='button';b.addEventListener('click',function(e){e.stopPropagation();f()});return b}
    function close(){o.style.opacity=0;setTimeout(function(){o.remove()},300);removeEventListener('keydown',key);document.body.style.overflow=''}
    function key(e){if(e.key==='Escape')close();else if((e.key==='ArrowRight'||e.key===' '||e.key==='Enter')&&k<L.length-1){e.preventDefault();go(k+1)}else if(e.key==='ArrowLeft'&&k>0)go(k-1)}
    o.querySelector('.zx-vn-x').addEventListener('click',close);addEventListener('keydown',key);document.body.appendChild(o);document.body.style.overflow='hidden';requestAnimationFrame(function(){o.style.opacity=1;go(0)})}

  /* 12 · BLOCK/SKETCH: press Generate to see the AI outcomes one by one (nine houses from three rows of the board) */
  var GEN=['96423333','05974949','15526565'];
  function generator(){var m0=mi(GEN[0]);if(!m0||m0.__zxgn)return;var rows=GEN.map(function(h){return full(mi(h))}).filter(function(x){return x&&x.w});if(rows.length<3)return;m0.__zxgn=1;
    var host=m0.closest('.pp-gallery,.pp-flow')||m0.parentNode,cards=[];rows.forEach(function(r){for(var c=0;c<3;c++)cards.push(crop(r.s,r.w,r.h,[Math.round(r.w*c/3),0,Math.round(r.w/3),r.h]))});
    var w=el('div','zx-gn','<div class="zx-gn-st"></div><div class="zx-gn-ui"><button type="button"><i></i>Generate</button><span>Outcome <b>–</b> / 9</span></div>');var st=w.querySelector('.zx-gn-st'),n=-1,order=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5}),busy=0;
    w.querySelector('button').addEventListener('click',function(){if(busy)return;busy=1;w.classList.add('busy');st.innerHTML='';setTimeout(function(){n=(n+1)%9;var c=cards[order[n]].cloneNode();c.classList.add('in');st.appendChild(c);w.querySelector('b').textContent=n+1;w.classList.remove('busy');busy=0},900)});
    host.parentNode.insertBefore(w,host.nextSibling)}

  /* 13 · SKETCH-A-ROOM / EMBODIED COGNITION: a small playable version of the installation, with the mouse or a finger instead of the hand tracker */
  function toys(){var t=null;if(purl()==='a4')t={k:'43446437',theme:'room'};else if(purl()==='a3-new')t={k:'33966501',theme:'dark'};if(!t)return;var m=mi(t.k);if(!m||m.__zxty)return;var host=m.closest('.pp-gallery,.pp-flow')||m.parentNode;m.__zxty=1;
    var w=el('div','zx-toy '+t.theme,'<p class="zx-fx-k"><i></i>Try it · move to shape, scroll or tap the colour to change it, hold to drop</p><div class="zx-toy-c"><canvas></canvas><div class="zx-toy-ui"><button type="button" class="col" aria-label="Change colour"></button><button type="button" class="shp">Shape</button><button type="button" class="clr">Clear</button></div><p class="zx-toy-h">Hold to drop</p></div>');
    host.parentNode.insertBefore(w,host.nextSibling);toy(w,t.theme)}
  function toy(w,theme){var cv=w.querySelector('canvas'),cx=cv.getContext('2d'),box=w.querySelector('.zx-toy-c'),dark=theme==='dark';
    var PAL=dark?['#2ef2c8','#7cff4f','#ff4fd8','#4fa3ff','#ffd84f','#b06bff']:['#f7c5d0','#c9e4f5','#d9f2d0','#fde9b5','#e2d3f7','#bfe9e4'];
    var SH=['box','cyl','blob'],col=0,shp=0,mx=.5,my=.45,down=0,t0=0,items=[],W=0,H=0,dpr=1,raf=0,vis=false;
    function size(){var r=box.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.width*0.56;cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';cx.setTransform(dpr,0,0,dpr,0,0)}
    function room(){var bw=W*.36,bh=H*.4,bx=(W-bw)/2,by=H*.16;cx.fillStyle=dark?'#07080a':'#fbfbfc';cx.fillRect(0,0,W,H);cx.strokeStyle=dark?'rgba(120,255,220,.35)':'rgba(40,40,50,.55)';cx.lineWidth=1;cx.beginPath();cx.rect(bx,by,bw,bh);[[0,0,bx,by],[W,0,bx+bw,by],[0,H,bx,by+bh],[W,H,bx+bw,by+bh]].forEach(function(l){cx.moveTo(l[0],l[1]);cx.lineTo(l[2],l[3])});cx.stroke();return{fy0:by+bh,fy1:H}}
    function shape(s,x,y,sz,c,a,glow){cx.save();cx.translate(x,y);cx.rotate(a||0);if(dark&&glow){cx.shadowColor=c;cx.shadowBlur=18}cx.fillStyle=c;cx.strokeStyle=dark?'rgba(255,255,255,.25)':'rgba(0,0,0,.12)';
      if(s==='box'){cx.fillRect(-sz/2,-sz/2,sz,sz);cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(-sz/2,-sz/2,sz,sz*.22)}
      else if(s==='cyl'){cx.beginPath();cx.ellipse(0,sz*.35,sz*.45,sz*.15,0,0,7);cx.fill();cx.fillRect(-sz*.45,-sz*.35,sz*.9,sz*.7);cx.beginPath();cx.ellipse(0,-sz*.35,sz*.45,sz*.15,0,0,7);cx.fillStyle='rgba(255,255,255,.45)';cx.fill()}
      else{cx.beginPath();for(var i=0;i<=24;i++){var q=i/24*Math.PI*2,r=sz*.5*(1+.18*Math.sin(q*3+x*.01)+.1*Math.cos(q*5));cx[i?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r)}cx.closePath();cx.fill()}
      cx.restore()}
    function frame(now){raf=0;if(!vis)return;var f=room(),busy=false;
      items.sort(function(a,b){return a.fy-b.fy});items.forEach(function(it){if(it.y<it.fy){it.v+=.6;it.y=Math.min(it.fy,it.y+it.v);it.a+=it.va;busy=true}else{it.a*=.85}var k=it.fy/H;
        cx.fillStyle=dark?'rgba(46,242,200,.08)':'rgba(0,0,0,.08)';cx.beginPath();cx.ellipse(it.x,it.fy+it.sz*.42,it.sz*.45,it.sz*.1,0,0,7);cx.fill();shape(it.s,it.x,it.y,it.sz,it.c,it.a,1)});
      var px=mx*W,py=my*H,sz=W*.085*(.7+my*.6),tilt=Math.sin(now/600)*.15;shape(SH[shp],px,py,sz,PAL[col],tilt,1);
      if(down){var p=Math.min(1,(now-t0)/900);cx.strokeStyle=dark?PAL[col]:'rgba(40,40,50,.7)';cx.lineWidth=2;cx.beginPath();cx.arc(px,py,sz*.85,-Math.PI/2,-Math.PI/2+p*Math.PI*2);cx.stroke();if(p>=1){drop(px,py,sz,f);down=0}busy=true}
      w.querySelector('.col').style.background=PAL[col];raf=requestAnimationFrame(frame)}
    function drop(px,py,sz,f){var fy=Math.max(f.fy0+10,Math.min(f.fy1-sz*.6,f.fy0+(py/H)*(f.fy1-f.fy0)));items.push({s:SH[shp],x:px,y:py,fy:fy,sz:sz,c:PAL[col],v:0,a:0,va:(Math.random()-.5)*.08});if(items.length>40)items.shift();w.querySelector('.zx-toy-h').classList.add('gone')}
    function pos(e){var r=cv.getBoundingClientRect();mx=Math.max(.05,Math.min(.95,(e.clientX-r.left)/r.width));my=Math.max(.08,Math.min(.92,(e.clientY-r.top)/r.height))}
    cv.addEventListener('pointermove',function(e){pos(e)});cv.addEventListener('pointerdown',function(e){pos(e);down=1;t0=performance.now();cv.setPointerCapture(e.pointerId)});
    ['pointerup','pointercancel','pointerleave'].forEach(function(n){cv.addEventListener(n,function(){down=0})});
    cv.addEventListener('wheel',function(e){e.preventDefault();col=(col+(e.deltaY>0?1:PAL.length-1))%PAL.length},{passive:false});
    w.querySelector('.col').addEventListener('click',function(){col=(col+1)%PAL.length});w.querySelector('.shp').addEventListener('click',function(){shp=(shp+1)%SH.length});w.querySelector('.clr').addEventListener('click',function(){items=[]});
    size();try{new ResizeObserver(function(){size()}).observe(box)}catch(e){}
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(cv)}

  /* 14 · boards with small print: the text of each block, as real text, in a card (hover or tap) */
  var TXT={'32312485':{cut:['media/board/200-after.jpg',1700],label:'Intervention',tag:'Intervention',nat:1,click:1,rows:[[21.45, 38.19, 12.86, 7.61, "Eliminate Barriers", "Before → after", "Fences removed between street and courtyards", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 67, 163, 163]}], [33.59, 65.53, 12.86, 8.9, "More Public Greenspace", "Before → after", "Greenspace added by removing divided lanes and transforming them into linear community gardens for walking, gathering, and local food production", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 254, 163, 163]}], [23.64, 55.83, 10.91, 10.11, "Singular Road Surface", "Before → after", "Traffic-calming coloured pavers, inspired by Jan Gehl’s New Road theory, replace traditional lane markings to create a unified surface that slows vehicles and prioritizes pedestrian movement", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 441, 163, 163]}], [16.36, 67.15, 10.91, 12.54, "Elevated Crossing Area", "Before → after", "A raised, cross-shaped intersection improves visibility and creates a safer shared zone for pedestrians", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 624, 163, 163]}], [9.09, 80.1, 10.45, 8.9, "Tree Preservation", "Before → after", "Old-growth trees will remain", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 806, 163, 163]}], [15.45, 57.85, 7.5, 9.14, "Add Sidewalk", "Before → after", "Larger width by eliminating street parking", {"k": "32312485", "W": 2200, "H": 1236, "c": [1951, 983, 163, 163]}]]},'36461733':{label:'Key industrial landmarks of Toronto’s waterfront',rows:[[52.6, 4.5, 45.6, 12.01, "Ashbridges Bay Wastewater Treatment Plant", "1912 – present", "One of Canada’s earliest large-scale modern wastewater treatment facilities, built on infilled marshland. Enabled dense urban and industrial growth by centralizing sewage treatment, an essential infrastructure of modern urbanization.", [826, 92, 318, 184]], [52.6, 16.1, 45.6, 12.01, "Hearn Generating Station", "1951 – 1983", "A massive steel-frame coal-fired power plant with a 215-meter smokestack, once Ontario’s largest generating facility. Provided critical electrical power for Toronto’s postwar urban expansion and industrial intensification.", [826, 316, 318, 263]], [52.6, 29.74, 45.6, 12.01, "Victory Soya Mills Silos", "1944 – 1991", "A prominent soybean processing and storage facility forming the iconic vertical edge of the eastern waterfront. Central to post-war growth in vegetable-oil and food manufacturing; linked agricultural production to port-based distribution.", [826, 654, 318, 240]], [52.6, 43.38, 45.6, 12.01, "Redpath Sugar Refinery", "1958 – 1959", "A waterfront sugar-refining complex that continues to process imported raw sugar delivered by ship. A key node in the port’s bulk-material economy, sustaining food production and maintaining the working-harbour identity.", [826, 957, 318, 299]], [52.6, 57.03, 45.6, 12.01, "Maple Leaf Mills Silos", "1928 – 1983", "One of Toronto’s largest concrete wheat and flour storage complexes, built using slip-form construction. A major grain logistics hub that supported Canada’s export economy and anchored the western industrial shoreline.", [826, 1297, 318, 217]], [52.6, 70.67, 45.6, 12.01, "Canada Malting Silos", "1928 – 1980s", "Early modernist concrete silos, preserved today as one of Toronto’s most significant industrial relics. Supplied malt for breweries and large-scale food industries, reinforcing the waterfront as a processing and storage corridor.", [826, 1611, 318, 196]], [52.6, 84.58, 45.6, 12.01, "Queen’s Wharf Lighthouse", "1861 – 1929", "A historic wooden octagonal lighthouse that once guided ships into Toronto’s early harbour. Supported 19th-century maritime trade by ensuring safe navigation, anchoring the harbour economy before heavy industry arrived.", [826, 1830, 318, 351]]]},'87105957':{label:'Reclaiming St. James Avenue · survey axonometric',W:2200,H:1130,big:1,rows:[[3.14, 2.74, 13.41, 19.47, "Detail", "Existing condition", "", [69, 31, 295, 220]], [22.5, 11.86, 10.14, 17.61, "Add Sidewalk", "Existing condition", "Larger width by eliminating street parking", [495, 134, 223, 199]], [40.14, 6.64, 13.59, 16.99, "Eliminate Barriers", "Existing condition", "Fences removed between street and courtyards", [883, 75, 299, 192]], [59.41, 18.05, 13.0, 15.84, "Singular Road Surface", "Existing condition", "Divided lanes will be realigned", [1307, 204, 286, 179]], [3.14, 71.59, 13.59, 16.73, "More Public Greenspace", "Existing condition", "Added greenspace by replacing divided lanes", [69, 809, 299, 189]], [23.91, 77.61, 6.95, 10.71, "Elevated Crossing Area", "Existing condition", "Currently unsafe crossing-points with poor sightlines", [526, 877, 153, 121]]]}};
  function texts(){Object.keys(TXT).forEach(function(k){var m=mi(k);if(!m||m.__zxtx)return;var D=TXT[k],base=m,sx=1;if(D.cut){if(!(m.shadowRoot&&m.shadowRoot.querySelector('img')))return;var fg=el('figure','zx-bd zx-cut'),ci=new Image();ci.src=D.cut[0];ci.alt=capOf(m)||'';ci.className='zx-bd-i';fg.appendChild(ci);m.parentNode.insertBefore(fg,m);m.style.display='none';ci.addEventListener('click',function(){view(ci.src)});base=ci;sx=2200/D.cut[1]}m.__zxtx=1;var o=over(base);o.classList.add('zx-h2');
    D.rows.forEach(function(r,i){var z=el('button','zx-tz','<i>'+(i+1)+'</i>');z.type='button';z.style.left=(r[0]*sx)+'%';z.style.top=r[1]+'%';z.style.width=(r[2]*sx)+'%';z.style.height=r[3]+'%';z.setAttribute('aria-label',r[4]);
      var c=el('div','zx-tc'+(D.big?' big':'')+(D.nat?' nat':''),'<b>'+r[4]+'</b><em>'+r[5]+'</em>'+(r[6]?'<p>'+r[6]+'</p>':'')+'<span>'+D.label+' · click to open the full drawing</span>');if(D.big)c.addEventListener('click',function(e){e.stopPropagation();var F=full(m);if(F)view(F.s)});if(r[7]&&r[7].k){var F2=full(mi(r[7].k));if(F2){var ph2=crop(F2.s,r[7].W,r[7].H,r[7].c);ph2.className+=' zx-tc-ph nat';ph2.style.width=r[7].c[2]+'px';ph2.style.maxWidth='100%';c.insertBefore(ph2,c.firstChild);c.insertBefore(el('i','zx-tc-k',D.tag||'Existing'),c.firstChild)}}else if(r[7]){var F=full(m);if(F){var ph=crop(F.s,D.W||1556,D.H||2200,r[7]);ph.className+=' zx-tc-ph';c.insertBefore(ph,c.firstChild)}}z.appendChild(c);
      function show(){o.querySelectorAll('.zx-tz.on').forEach(function(x){if(x!==z)x.classList.remove('on')});z.classList.add('on');var R=z.getBoundingClientRect(),cw=c.offsetWidth,ch=c.offsetHeight,top=Math.max(8-R.top,Math.min(innerHeight-8-ch-R.top,(R.height-ch)/2));c.style.top=top+'px';var right=innerWidth-R.right>cw+30;c.classList.toggle('r',right)}
      if(D.click)z.classList.add('zx-tzc');else{z.addEventListener('mouseenter',show);z.addEventListener('mouseleave',function(){z.classList.remove('on')})}
      z.addEventListener('click',function(e){e.stopPropagation();if(z.classList.contains('on')&&(D.click||matchMedia('(hover:none)').matches))z.classList.remove('on');else show()});o.appendChild(z)})})}
  document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.zx-tz')))document.querySelectorAll('.zx-tz.on').forEach(function(x){x.classList.remove('on')})});


  /* pictures that now live inside a hotspot popup are taken out of the layout next to the drawing and gathered at the bottom of the page */

  /* RESETTLEMENT: the analysis board, taken apart — the weather map full width with the three sites as popups, the two right-hand panels side by side below */
  var B465={map:'media/board/465-map.jpg',sites:[[20,18.2,'Amizmiz','media/board/465-amizmiz.jpg'],[74.9,41.3,'Imlil','media/board/465-imlil.jpg'],[26.4,81.5,'Tinmel','media/board/465-tinmel.jpg']],
    below:[['media/board/465-stakeholders.jpg','Stakeholders'],['media/board/465-culture.jpg','Cultural / religious practices']]};
  function board465(){if(purl()!=='465')return [];var m=lastMi('94337445');if(!m||m.__zxbd)return [];m.__zxbd=1;
    var w=el('div','zx-bd'),mf=el('figure','zx-bd-map'),wrap=el('div','zx-bd-w'),img=new Image();img.src=B465.map;img.alt='Weather data map';img.className='zx-bd-i';wrap.appendChild(img);
    B465.sites.forEach(function(s){var d=el('button','zx-zs','<i></i>');d.type='button';d.title=s[2];d.style.left=s[0]+'%';d.style.top=s[1]+'%';
      var pop=el('div','zx-zp wide'+(s[0]>60?' l':'')+(s[1]>62?' u':''),'<img alt="" src="'+s[3]+'" style="display:block;width:100%;height:auto;background:#fff"><b>'+s[2]+'</b><span>Elevation, slope and site analysis · click to enlarge</span>');d.appendChild(pop);
      pop.addEventListener('click',function(e){e.stopPropagation();view(new URL(s[3],location.href).href)});
      d.addEventListener('click',function(e){e.stopPropagation();var on=d.classList.contains('on');wrap.querySelectorAll('.zx-zs.on').forEach(function(x){x.classList.remove('on')});if(!on)d.classList.add('on')});wrap.appendChild(d)});
    img.addEventListener('click',function(){view(img.src)});mf.appendChild(wrap);mf.appendChild(el('figcaption','','Weather data · click a site for its terrain analysis'));w.appendChild(mf);
    var row=el('div','zx-bd-row');B465.below.forEach(function(b){var f=el('figure','zx-bd-p'),i=new Image();i.src=b[0];i.alt=b[1];i.loading='lazy';i.addEventListener('click',function(){view(i.src)});f.appendChild(i);f.appendChild(el('figcaption','',b[1]));row.appendChild(f)});w.appendChild(row);
    m.parentNode.insertBefore(w,m);m.style.display='none';
    return B465.sites.map(function(s){return [s[3],s[2]+' · terrain analysis']})}
  document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.zx-bd .zx-zs')))document.querySelectorAll('.zx-bd .zx-zs.on').forEach(function(x){x.classList.remove('on')})});

  /* CASCADE: the design-process diagram side by side with the building (cut from the axonometric); the building's seven rooms open as popups */
  var ROOMS7=[[65.5, 19.8, "Private Space", [218, 189, 333, 687]], [32.9, 50.2, "Yoga / Fitness Room", [779, 189, 354, 687]], [18.8, 28.7, "Meditation Room", [1417, 189, 317, 687]], [49.9, 39.4, "Cafe", [25, 1044, 401, 653]], [42.3, 21.4, "Exhibition Halls", [590, 1044, 319, 653]], [36.3, 88.6, "Snack area / Gathering place", [1062, 1044, 285, 653]], [70.8, 60.5, "Community Hub", [1458, 1044, 457, 653]]];
  function pairs(){if(purl()!=='cascade')return;var a=lastMi('57068453'),b1=lastMi('99429797'),b2=lastMi('08981413');if(!a||!b1||!b2||a.__zxpr)return;a.__zxpr=1;
    var ra=1623/2200,rr=1222/2200+928/2200,L=ra*rr/(ra*rr+1)*98,row=el('div','zx-pair zx-pair3');a.parentNode.insertBefore(row,a);
    var ca=el('div','zx-pair-c'),cb=el('div','zx-pair-c zx-pair-st');ca.style.flex='0 0 '+L+'%';cb.style.flex='0 0 '+(98-L)+'%';
    [a,b1,b2].forEach(function(m){m.removeAttribute('scale')});ca.appendChild(a);cb.appendChild(b1);cb.appendChild(b2);row.appendChild(ca);row.appendChild(cb);
    function fit(){var W=row.clientWidth;if(!W||innerWidth<=700)return;var wl=(.98*W*rr+14)/(1/ra+rr);ca.style.flex='0 0 '+wl+'px';cb.style.flex='0 0 '+(.98*W-wl)+'px'}fit();try{new ResizeObserver(fit).observe(row)}catch(e){}}
  function pairsOld(){return;var a=lastMi('57068453'),rm=lastMi('96656293');if(!a||a.__zxpr)return;a.__zxpr=1;var R=rm&&full(rm);
    var ra=1623/2200,rb=580/560,row=el('div','zx-pair');a.parentNode.insertBefore(row,a);
    var ca=el('div','zx-pair-c');ca.style.flex='0 0 '+(ra/(ra+rb)*100-1)+'%';a.removeAttribute('scale');ca.appendChild(a);row.appendChild(ca);
    var cb=el('div','zx-pair-c'),f=el('figure','zx-bd'),w=el('div','zx-bd-w'),img=new Image();cb.style.flex='0 0 '+(rb/(ra+rb)*100-1)+'%';img.src='media/board/cascade-building.jpg';img.alt='The building and its seven rooms';img.className='zx-bd-i';w.appendChild(img);
    img.addEventListener('click',function(){view(img.src)});
    if(R)ROOMS7.forEach(function(s){var d=el('button','zx-hs zx-hsp','<i>+</i>');d.type='button';d.title=s[2];d.style.left=s[0]+'%';d.style.top=s[1]+'%';
      var pop=el('div','zx-zp wide'+(s[0]>55?' l':'')+(s[1]>60?' u':''),'<b>'+s[2]+'</b><span>Click to enlarge</span>');var cr=crop(R.s,1966,1755,s[3]);pop.insertBefore(cr,pop.firstChild);d.appendChild(pop);
      pop.addEventListener('click',function(e){e.stopPropagation();view(R.s)});
      d.addEventListener('click',function(e){e.stopPropagation();var on=d.classList.contains('on');w.querySelectorAll('.zx-hs.on').forEach(function(x){x.classList.remove('on')});if(!on)d.classList.add('on')});w.appendChild(d)});
    f.appendChild(w);f.appendChild(el('figcaption','','The seven rooms · click a + to see each one'));cb.appendChild(f);row.appendChild(cb)}

  /* Reawakening Site Research: landmark board left, site plan + shoreline stacked right, same height, no empty space at the right */
  function srLayout(){if(purl()!=='467')return;var a=lastMi('36461733'),b=lastMi('49894821'),c=lastMi('81419685');if(!a||!b||!c)return;var g=a.parentElement;if(!g||g!==b.parentElement||g.__zxsr)return;g.__zxsr=1;
    function set(m,w,x,y){m.style.width=w+'px';m.style.maxWidth=w+'px';m.style.setProperty('--base-translate','translate('+x+'px, '+y+'px)')}
    function hs(L,W){set(a,L,0,0);set(b,W-L,L,0);set(c,W-L,L,0);return [a.offsetHeight,b.offsetHeight,c.offsetHeight]}
    function fit(){var W=g.clientWidth;if(!W)return;if(innerWidth<=700){var y=0;[a,b,c].forEach(function(m){set(m,W,0,y);y+=m.offsetHeight+10});g.style.height=y+'px';dispatchEvent(new Event('scroll'));return}
      var L1=W*.45,L2=W*.55,p=hs(L1,W),q=hs(L2,W);var f1=p[0]-p[1]-p[2],f2=q[0]-q[1]-q[2];var L=f2===f1?W*.5:L1+(0-f1)*(L2-L1)/(f2-f1);L=Math.max(W*.3,Math.min(W*.7,L));var r=hs(L,W);set(c,W-L,L,r[1]);g.style.height=Math.max(r[0],r[1]+r[2])+'px';dispatchEvent(new Event('scroll'))}
    fit();setTimeout(fit,600);setTimeout(fit,2000);var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,150)})}
  /* model photos: justified rows that fill the width, no white gaps */
  var JUS={'467':[['50737829','28082597','28723109'],['82526629','97058213','99911077']]};
  function justify(){var R=JUS[purl()];if(!R)return;var first=lastMi(R[0][0]);if(!first||first.__zxj)return;var rows=R.map(function(r){return r.map(function(k){return lastMi(k)})});if(rows.some(function(r){return r.some(function(m){return !m})}))return;first.__zxj=1;
    var box=el('div','zx-jus');first.parentNode.insertBefore(box,first);var all=[].concat.apply([],rows);
    all.forEach(function(m){var n=m.nextSibling;while(n&&(n.nodeType===3&&!n.textContent.trim()||n.nodeName==='BR')){var x=n.nextSibling;n.parentNode.removeChild(n);n=x}});
    var rw=rows.map(function(r){var d=el('div','zx-jr');r.forEach(function(m){m.removeAttribute('scale');d.appendChild(m)});box.appendChild(d);return d});
    function ar(m){var im=m.shadowRoot&&m.shadowRoot.querySelector('img');return im&&im.naturalWidth?im.naturalWidth/im.naturalHeight:(im&&im.getAttribute('width')?im.getAttribute('width')/im.getAttribute('height'):1)}
    function fit(){var W=box.clientWidth;if(!W)return;rows.forEach(function(r){var s=0;r.forEach(function(m){s+=ar(m)});var H=W/s;r.forEach(function(m){var w=Math.floor(ar(m)*H*100)/100;m.style.setProperty('--resize-parent-width',w+'px');m.style.width=w+'px';m.style.maxWidth=w+'px'})})}
    fit();setTimeout(fit,500);setTimeout(fit,1500);addEventListener('resize',fit);all.forEach(function(m){var im=m.shadowRoot&&m.shadowRoot.querySelector('img');if(im)im.addEventListener('load',fit)})}
  function axRooms(){if(purl()!=='cascade')return;var m=lastMi('73069221'),rm=lastMi('96656293');if(!m||m.__zxar)return;var im=m.shadowRoot&&m.shadowRoot.querySelector('img');if(!im)return;var R=rm&&full(rm);if(!R)return;m.__zxar=1;
    var o=over(m);o.classList.add('zx-ar');var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg'),ln=document.createElementNS(NS,'polyline');sv.setAttribute('class','zx-ar-s');sv.appendChild(ln);o.appendChild(sv);
    var dots=[],cards=[],cur=-1;
    ROOMS7.forEach(function(s,i){var x=(740+s[0]/100*580)/2200*100,y=(730+s[1]/100*560)/2151*100,left=s[0]<50;
      var d=el('button','zx-ar-d');d.type='button';d.title=s[2];d.style.left=x+'%';d.style.top=y+'%';o.appendChild(d);dots.push(d);
      var c=el('div','zx-ar-c '+(left?'lf':'rt'),'<span>'+(i+1)+' / 7 · click another room</span>');c.insertBefore(crop(R.s,1966,1755,s[3]),c.firstChild);o.appendChild(c);cards.push(c);
      c.addEventListener('click',function(e){e.stopPropagation();view(R.s)});
      d.addEventListener('click',function(e){e.stopPropagation();show(i)});d.__x=x;d.__y=y;d.__l=left});
    function draw(){if(cur<0)return;var W=o.clientWidth,H=o.clientHeight;if(!W)return;sv.setAttribute('viewBox','0 0 '+W+' '+H);var d=dots[cur],c=cards[cur],px=d.__x/100*W,py=d.__y/100*H,ex=d.__l?c.offsetLeft+c.offsetWidth:c.offsetLeft,ey=c.offsetTop+Math.min(c.offsetHeight*.42,c.offsetHeight-20),kx=d.__l?ex+18:ex-18;
      ln.setAttribute('points',px+','+py+' '+kx+','+ey+' '+ex+','+ey);var L=Math.hypot(kx-px,ey-py)+18;ln.style.strokeDasharray=L;return L}
    function show(i){if(i===cur)return;cur=i;dots.forEach(function(d,k){d.classList.toggle('on',k===i)});cards.forEach(function(c,k){c.classList.toggle('on',k===i)});var L=draw();if(L){ln.style.transition='none';ln.style.strokeDashoffset=L;ln.getBoundingClientRect();ln.style.transition='stroke-dashoffset .45s ease';ln.style.strokeDashoffset=0}}
    try{new ResizeObserver(draw).observe(o)}catch(e){}addEventListener('resize',draw);show(0)}
  document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.zx-pair .zx-hs')))document.querySelectorAll('.zx-pair .zx-hs.on').forEach(function(x){x.classList.remove('on')})});
  var STASH={'361':{take:['74160037','49319077','78285733','87837349','69629093'],grow:{'12030629':[64]}},'465':{take:['62879397']},'cascade':{take:['11234213','10815909','45136805','96656293'],grow:{'72942501':[70]}}};
  function lastMi(suf){var r=null;document.querySelectorAll('.page:not(.pinned) media-item[hash]').forEach(function(m){if(m.getAttribute('hash').slice(-suf.length)===suf)r=m});return r}
  function stash(){pairs();var extra=board465()||[];var S=STASH[purl()];if(!S)return;var pg=document.querySelector('.page:not(.pinned)'),bc=pg&&pg.querySelector('bodycopy');if(!bc||bc.querySelector('.zx-dt'))return;
    var box=el('div','zx-dt','<p class="zx-dt-k">Details</p><div class="zx-dt-g"></div>'),g=box.querySelector('.zx-dt-g'),moved=0;
    S.take.forEach(function(h){var m=lastMi(h);if(!m)return;var par=m.parentNode,cell=el('figure','zx-dt-c');var fc=m.querySelector('figcaption');
      m.removeAttribute('slot');['freeform-x','freeform-y','freeform-z','freeform-scale','scale'].forEach(function(a){m.removeAttribute(a)});
      cell.appendChild(m);if(fc){fc.removeAttribute('slot')}g.appendChild(cell);moved++;
      /* tidy the place it left */
      if(par&&par.tagName==='GALLERY-GRID'&&!par.querySelector('media-item'))par.remove();
      if(par&&par.tagName==='COLUMN-UNIT'&&!par.textContent.trim()&&!par.querySelector('media-item,img,video,iframe')){var cs=par.parentNode,us=[].filter.call(cs.children,function(c){return c.tagName==='COLUMN-UNIT'});par.remove();var rest=us.filter(function(u){return u!==par});if(rest.length===1){rest[0].setAttribute('span','12')}}});
    extra.forEach(function(x){var f=el('figure','zx-dt-c'),i=new Image();i.src=x[0];i.alt=x[1];i.loading='lazy';i.style.cssText='display:block;width:100%;height:auto;cursor:zoom-in';i.addEventListener('click',function(){view(i.src)});f.appendChild(i);f.appendChild(el('figcaption','',x[1]));g.appendChild(f);moved++});
    if(!moved)return;
    Object.keys(S.grow||{}).forEach(function(h){var m=lastMi(h);if(!m||!m.parentNode||m.parentNode.tagName!=='GALLERY-FREEFORM')return;var ff=m.parentNode,solo=el('div','zx-solo');solo.style.width=S.grow[h][0]+'%';['freeform-x','freeform-y','freeform-z','freeform-scale','scale','slot'].forEach(function(a){m.removeAttribute(a)});var fc=m.querySelector('figcaption');if(fc)fc.removeAttribute('slot');ff.parentNode.insertBefore(solo,ff);solo.appendChild(m);if(!ff.querySelector('media-item'))ff.remove()});
    var nav=bc.querySelector('.pp-next,.zx-pn');if(nav)bc.insertBefore(box,nav);else bc.appendChild(box);cols()}
  function fx(){try{sliders();shots();hots();hots2();sounds();animatics();lantern();rooms();objects();axRooms();srLayout();justify();generator();toys();zspots();texts();infoAlign();setTimeout(infoAlign,600)}catch(e){window.console&&console.warn('zx fx',e)}}
  function fxLeave(){try{if(lan){lan.off();lan=null}ambStop();if(dock){dock.v.pause();dock.host.remove();dock=null}}catch(e){}}
  function all(){stash();cols();grids();wire();fx();aboutPage();homeAbout();shows();prevnext();chrome();mnav();sidebars()}
  addEventListener('DOMContentLoaded',all);addEventListener('load',all);
  /* simple slideshow: Cargo's gallery-slideshow shows one slide; let a click move to the next */
}();
