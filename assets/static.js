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
  /* start loading a looping video a little before it reaches the screen */
  var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var v=e.target;pre.unobserve(v);if(v.preload==='none'){v.preload='auto';try{v.load()}catch(x){}}})},{rootMargin:'900px 0px'});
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
      if(v){ if(v.hasAttribute('autoplay')||v.hasAttribute('data-zxauto')){v.muted=true;v.removeAttribute('autoplay');pre.observe(v);io.observe(v)} else {v.controls=true;var po=sr.querySelector('[part*="poster"]');if(po)po.style.pointerEvents='none'} }
      var li=sr.querySelector('img[loading="lazy"]');if(li&&!li.complete){li.style.opacity=0;li.style.transition='opacity .6s ease';var sh=function(){li.style.opacity=''};li.addEventListener('load',sh,{once:true});li.addEventListener('error',sh,{once:true});setTimeout(sh,8000)}
      if(v){}else if(m.classList.contains('zoomable')&&!m.closest('a')){var im=sr.querySelector('img');if(im){im.style.cursor='zoom-in';im.addEventListener('click',function(){zoom(im.src)})}}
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
  here();about();addEventListener('DOMContentLoaded',about);
  wire(); addEventListener('DOMContentLoaded',wire); addEventListener('load',wire);

  var dark=function(){return de.classList.contains('zx-th')||!!document.querySelector('.pp,.zx-nw,.zx-records')};
  var purl=function(){try{return decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''))}catch(e){return ''}};
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

  /* mobile: Cargo's own mobile layout class + base size */
  function mob(){var m=innerWidth<=700;de.classList.toggle('mobile',m);document.body.classList.toggle('mobile',m);if(m)de.style.setProperty('--base-size',(0.0224*innerWidth)+'px')}
  mob();addEventListener('resize',mob);

  /* slideshows: arrows, swipe, keyboard */
  function shows(){document.querySelectorAll('gallery-slideshow').forEach(function(g){var sr=g.shadowRoot;if(!sr||g.__zxs)return;g.__zxs=1;
    var list=sr.querySelector('.slide-list'),wrap=sr.querySelector('.slideshow-wrapper'),slides=sr.querySelectorAll('.slide');if(!list||slides.length<2)return;
    var i=0;list.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)';list.style.display='flex';
    function lay(){var w=wrap.clientWidth;slides.forEach(function(s){s.style.width=w+'px';s.style.flex='0 0 '+w+'px';s.style.opacity=1;s.style.visibility='visible'});list.style.transform='translateX('+(-i*w)+'px)';var nv=sr.querySelector('.navigation-wrapper');if(nv){nv.style.inset='auto';nv.style.left=0;nv.style.top=0;nv.style.width='100%';nv.style.height=Math.max(wrap.offsetHeight,g.offsetHeight)+'px'}var tp=Math.min(g.offsetHeight/2,innerHeight*0.42)+'px';[sr.querySelector('.previous-button'),sr.querySelector('.next-button')].forEach(function(b){if(b){b.style.setProperty('top',tp,'important');if(b.classList.contains('next-button'))b.style.setProperty('transform','rotate(180deg)','important')}})}
    function go(d){i=(i+d+slides.length)%slides.length;lay()}
    var p=sr.querySelector('.previous-button'),n=sr.querySelector('.next-button');
    var nw=sr.querySelector('.navigation-wrapper');if(nw)nw.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:6;display:block;opacity:1;visibility:visible';g.style.position='relative';
    [p,n].forEach(function(b,k){if(!b)return;b.style.cssText='position:absolute;top:min(50%,42vh);'+(k?'right':'left')+':14px;width:38px;height:38px;margin-top:-19px;cursor:pointer;pointer-events:auto;display:block;opacity:.85;visibility:visible;'+(k?'transform:rotate(180deg)':'');var sv=b.querySelector('svg');if(sv){sv.style.cssText='width:100%;height:100%;display:block';var r=sv.querySelector('rect'),pa=sv.querySelector('path');if(r)r.style.cssText='fill:rgba(255,255,255,.85)';if(pa)pa.style.cssText='fill:none;stroke:#111;stroke-width:1.4'}b.addEventListener('click',function(e){e.stopPropagation();go(k?1:-1)})});
    var x0=null;wrap.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    wrap.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1)},{passive:true});
    g.tabIndex=0;g.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)});
    lay();addEventListener('resize',lay);setTimeout(lay,800);addEventListener('load',lay);
  })}

  /* previous / next project on pages that have none (uses the groups of the left menu) */
  function prevnext(){
    if(document.querySelector('.pp-next,.zx-pn,.zx-records,.zx-nw'))return;
    var page=document.querySelector('.page:not(.pinned) bodycopy');if(!page)return;
    var cur=null,p=purl();document.querySelectorAll('.zx-menu a[href]').forEach(function(a){if(!cur&&a.getAttribute('href')===p)cur=a});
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
  addEventListener('DOMContentLoaded',function(){setTimeout(function(){de.classList.remove('zx-txin')},50);if(purl()===''){var l=document.createElement('link');l.rel='prefetch';l.href='ucl-cva-content-page';document.head.appendChild(l)}});
  function mnav(){
    if(document.querySelector('.zx-mb'))return;var menu=document.querySelector('.zx-menu details');if(!menu)return;
    var btn=el('button','zx-mb','<i></i><i></i><i></i>');btn.setAttribute('aria-label','Menu');
    var html='<a class="zx-mh" href="">Records</a>';
    document.querySelectorAll('.zx-menu details').forEach(function(d){var s=d.querySelector('summary');html+='<h4>'+(s?s.textContent.trim():'')+'</h4>';
      d.querySelectorAll('a[href]').forEach(function(a){html+='<a href="'+a.getAttribute('href')+'"'+(a.getAttribute('href')===purl()?' class="here"':'')+'>'+a.textContent.replace(/\s+/g,' ').trim()+'</a>'})});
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
    document.querySelectorAll('body>.zx-chap,body>.zx-prog,body>.zx-top,body>.zx-mb,body>.zx-mo,body>.zx-ha,body>.zx-pn').forEach(function(e){e.remove()});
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
  function all(){cols();grids();wire();aboutPage();homeAbout();shows();prevnext();chrome();mnav()}
  addEventListener('DOMContentLoaded',all);addEventListener('load',all);
  /* simple slideshow: Cargo's gallery-slideshow shows one slide; let a click move to the next */
}();
