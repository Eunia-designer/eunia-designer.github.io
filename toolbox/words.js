/* 写作：找描写、写对话。片段都来自作者去世已久、版权过期的书（lines.json），自己的摘抄存在这台设备 */
window.WORDS=(api)=>{const {E,KV,note,later,chips,sec,inits,toAI}=api;
const DIAL='https://claude.ai/artifact/UNnh6jBgh4bwcZqoVAu36U';
sec('lines','找描写','写不出来的时候，搜一个词，看看别人怎么写雨、写眼神、写心慌。',`
<div class="row wd-s"><input id="wQ" class="grow" type="search" placeholder="搜关键词，比如：下雨　孤独 夜晚　眼神　老房子" aria-label="搜描写"><button class="b" id="wGo">搜</button></div>
<div id="wT" class="wd-t"></div>
<div class="wd-bar"><div class="k-chips" id="wL"></div><span id="wN" class="wd-n" role="status"></span></div>
<div id="wR" class="wd-r"></div><div class="row" style="justify-content:center"><button class="b g" id="wM">再来一些</button></div>
<div class="k-h">去别处接着找</div><p class="tip" style="text-align:left;margin:0 0 8px">近几十年的小说有版权，不能整段搬进来。这几个地方能直接搜到，看到喜欢的贴进下面的摘抄本。</p><div class="k-chips" id="wX"></div>
<div class="k-h">我的摘抄</div><textarea id="wA" rows="3" placeholder="把喜欢的句子贴进来，以后搜关键词也会搜到它"></textarea><div class="row" style="margin-top:8px"><input id="wB" class="grow" placeholder="出自哪里（可以不写）"><button class="b" id="wC">存进摘抄本</button></div>`,'bone');
inits.lines=async()=>{const q=$('wQ');let D=null,my=await KV.get('lines',[]),fav=new Set(await KV.get('lineFav',[])),lang='all',list=[],n=0,rx=[];
 $('wN').textContent='正在打开书…';try{D=await(await fetch('lines.json?v=1')).json()}catch{$('wN').textContent='片段没加载出来，刷新一下试试';return}
 const T=D.topics.map(([g,name,trig,z,e])=>({g,name,trig,z,e,re:new RegExp(z+'|'+e,'gi')}));
 const all=()=>my.map((m,i)=>({t:m.t,s:m.s||'我的摘抄',mine:i,lang:/[\u4e00-\u9fff]/.test(m.t)?'zh':'en',g:T.map((x,k)=>m.t.match(x.re)?k:-1).filter(k=>k>=0)})).concat(D.L);
 D.L=D.l.map(([s,t,g],i)=>({t,g,lang:D.src[s][3],s:D.src[s][3]==='zh'?`《${D.src[s][0]}》 ${D.src[s][1]} · ${D.src[s][2]}`:`${D.src[s][0]} · ${D.src[s][1]} · ${D.src[s][2]}`}));
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 /* 一个词先当成主题（下雨 → 雨、rain、drizzle…），对不上再直接搜字 */
 const find=w=>{const k=w.toLowerCase(),t=T.filter(x=>x.name===w||x.trig.some(a=>a.toLowerCase()===k));if(t.length)return[{k:T.indexOf(t[0]),re:t[0].re}];const lit={k:-1,re:new RegExp(esc(w),'gi')};if(all().some(l=>l.t.match(lit.re)))return[lit];const inn=T.map((x,i)=>({x,i,h:Math.max(0,...x.trig.filter(a=>/[\u4e00-\u9fff]/.test(a)&&w.includes(a)).map(a=>a.length))})).filter(a=>a.h).sort((a,b)=>b.h-a.h).slice(0,2);return inn.length?inn.map(a=>({k:a.i,re:a.x.re})):[lit]};
 function run(){const ws=q.value.trim().split(/[\s,，、+]+/).filter(Boolean),c=ws.flatMap(find);rx=c.map(a=>a.re);let L=all().filter(l=>lang==='all'||(lang==='fav'?fav.has(l.t)||l.mine!=null:l.lang===lang));
  if(c.length){let hit=L.map(l=>{let s=0,ok=0;for(const a of c){const m=l.t.match(a.re);if(m&&(a.k<0||l.mine!=null||l.g.includes(a.k))){ok++;s+=Math.min(m.length,4)+(a.k>=0&&l.g[0]===a.k?2:0)}}return{l,ok,s:s+(l.mine!=null?9:0)+Math.random()*1.6-Math.max(0,l.t.length-(l.lang==='zh'?150:420))/200}});const mx=Math.max(0,...hit.map(h=>h.ok));hit=hit.filter(h=>h.ok&&h.ok===mx).sort((a,b)=>b.s-a.s);list=hit.map(h=>h.l);$('wN').textContent=!list.length?'没搜到。换个更短的词，或者点一个上面的主题':mx<c.length?`没有同时写到这几样的，先给你接近的 ${list.length} 段`:`${list.length} 段`}
  else{list=L.map(l=>[Math.random(),l]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);$('wN').textContent=lang==='fav'&&!list.length?'还没有收藏':'随便翻开几页'}
  if(lang==='all'&&c.length){const z=list.filter(l=>l.lang==='zh'),e=list.filter(l=>l.lang!=='zh'),o=[];while(z.length||e.length){o.push(...z.splice(0,2),...e.splice(0,1))}list=o}
  n=0;$('wR').replaceChildren();more();mark();links(ws,c)}
 function text(t){const f=document.createDocumentFragment();if(!rx.length){f.append(t);return f}const re=new RegExp(rx.map(r=>r.source).join('|'),'gi');let i=0;for(const m of t.matchAll(re)){if(!m[0])continue;f.append(t.slice(i,m.index),E('mark','',m[0]));i=m.index+m[0].length}f.append(t.slice(i));return f}
 function more(){list.slice(n,n+12).forEach(l=>{const d=E('article','wd-c '+l.lang),p=E('p');p.append(text(l.t));const b=E('div','wd-a'),bt=(x,f,a)=>{const e=E('button','',x);if(a)e.setAttribute('aria-pressed',a());e.onclick=()=>f(e);b.append(e)};
   if(l.mine==null)bt(fav.has(l.t)?'★ 收藏了':'☆ 收藏',e=>{fav.has(l.t)?fav.delete(l.t):fav.add(l.t);e.textContent=fav.has(l.t)?'★ 收藏了':'☆ 收藏';KV.set('lineFav',[...fav])});
   bt('复制',()=>navigator.clipboard.writeText(l.t+'\n—— '+l.s).then(()=>note('复制好了'),()=>note('复制失败')));
   bt(l.lang==='zh'?'让 Claude 拆给我看':'让 Claude 翻译和拆解',()=>toAI(`我在学写描写。这是一段原文，出自${l.s}：\n"""${l.t}"""\n${l.lang==='zh'?'如果有不好懂的词先解释一下。':'先翻成自然的中文。'}\n然后告诉我：它先写什么、后写什么，用了哪些具体的细节，哪一句最有用、为什么。最后用同样的写法给我一个现代场景的小练习题，不要直接替我写完。`));
   if(l.mine!=null)bt('删掉',()=>{my.splice(my.findIndex(m=>m.t===l.t),1);KV.set('lines',my);run()});
   d.append(p,E('small','',l.s),b);$('wR').append(d)});n+=12;$('wM').hidden=n>=list.length}
 const mark=()=>{const w=q.value.trim().split(/\s+/);document.querySelectorAll('#wT button').forEach(b=>b.setAttribute('aria-pressed',w.includes(b.textContent)))};
 function links(ws,c){const w=ws.join(' ')||'下雨',en=c.map(a=>a.k>=0?T[a.k].trig.filter(x=>/^[a-z]+$/i.test(x))[0]:'').filter(Boolean).join(' ')||w,U=encodeURIComponent;
  $('wX').replaceChildren(...[['微信读书','https://weread.qq.com/web/search/books?keyword='+U(w)],['豆瓣','https://www.douban.com/search?q='+U(w+' 描写')],['小红书','https://www.xiaohongshu.com/search_result?keyword='+U(w+' 描写 摘抄')],['知乎','https://www.zhihu.com/search?type=content&q='+U(w+' 描写 片段')],['Google 图书','https://www.google.com/search?tbm=bks&q='+U(w)],['Goodreads 英文摘句','https://www.goodreads.com/quotes/search?q='+U(en)]].map(([t,h])=>{const a=E('a','k-c',t+' ↗');a.href=h;a.target='_blank';a.rel='noopener';return a}))}
 [...new Set(T.map(t=>t.g))].forEach(g=>{const r=E('div','wd-g');r.append(E('b','',g));T.filter(t=>t.g===g).forEach(t=>{const b=E('button','',t.name);b.type='button';b.onclick=()=>{const w=q.value.trim().split(/\s+/).filter(Boolean),i=w.indexOf(t.name);i<0?w.push(t.name):w.splice(i,1);q.value=w.filter(x=>T.some(y=>y.name===x)||x===t.name||i>=0).join(' ');run()};r.append(b)});$('wT').append(r)});
 const lg=()=>chips($('wL'),[['all','全部'],['zh','中文'],['en','英文原文'],['fav','我的收藏和摘抄']],k=>k===lang,k=>{lang=k;lg();run()});lg();
 q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)run()};$('wGo').onclick=run;$('wM').onclick=more;
 $('wC').onclick=()=>{const t=$('wA').value.trim();if(!t)return;my.unshift({t:t.slice(0,3000),s:$('wB').value.trim()});KV.set('lines',my);$('wA').value=$('wB').value='';note('存进摘抄本了，搜关键词会先出现它');run()};run()};

sec('dial','写对话','说说发生了什么、都有谁，写出一段像这些人会说的话。档案机里的角色可以直接选。',`
<div class="wd-d"><div><label class="k-lab">发生了什么<textarea id="dW" rows="5" placeholder="比如：她迟到了两个小时，手里还拿着他三年前弄丢的伞。他不想先开口。"></textarea></label>
<div class="k-h">谁在场</div><div id="dC"></div><div class="k-chips" id="dO"></div></div>
<div><label class="k-lab">他们是什么关系<input id="dR" placeholder="前队友，三年没见"></label><div class="k-h">气氛</div><div class="k-chips" id="dM"></div><div class="k-h">写成</div><div class="k-chips" id="dF"></div><div class="k-h">多长</div><div class="k-chips" id="dN"></div><label class="k-lab" style="margin-top:12px">一定要有 / 不要有<input id="dX" placeholder="不要直接说喜欢，结尾停在一个动作上"></label>
<div class="row" style="margin-top:16px"><a class="b" id="dG" target="_blank" rel="noopener">打开对话本，自动写</a><button class="b g" id="dP">复制要求，去 Claude 贴</button></div><p class="tip" style="text-align:left">对话本是你 Claude 账号里的一个页面，点一下就写，还能一句一句换。角色设定用「复制角色设定」带过去。</p><button class="k-c" id="dK">复制角色设定</button></div></div>`,'brown');
inits.dial=async()=>{const d={w:'',c:[{n:'',p:''},{n:'',p:''}],r:'',m:[],f:'小说',n:'12 句左右',x:'',...await KV.get('dial',{})},put=later(()=>KV.set('dial',d)),oc=(await KV.get('oc',[])).filter(o=>o.name&&o.name!=='新角色');
 [['dW','w'],['dR','r'],['dX','x']].forEach(([i,k])=>{$(i).value=d[k]||'';$(i).oninput=()=>{d[k]=$(i).value;put()}});
 const desc=o=>[o.line,o.mind&&'性格和小动作：'+o.mind.split('\n').filter(Boolean).join('；'),o.quote&&'口头禅：'+o.quote].filter(Boolean).join('\n');
 function cs(){$('dC').replaceChildren(...d.c.map((c,i)=>{const r=E('div','wd-p'),a=E('input'),b=E('textarea'),x=E('button','x','✕');a.value=c.n;a.placeholder='名字';a.setAttribute('aria-label','名字');b.value=c.p;b.rows=2;b.placeholder='性格、说话习惯、这时候心里在想什么';b.setAttribute('aria-label','性格和说话习惯');a.oninput=()=>{c.n=a.value;put()};b.oninput=()=>{c.p=b.value;put()};x.setAttribute('aria-label','去掉这个人');x.onclick=()=>{d.c.splice(i,1);if(!d.c.length)d.c.push({n:'',p:''});put();cs()};r.append(a,x,b);return r}));
  const add=E('button','k-c','＋ 加一个人');add.onclick=()=>{if(d.c.length<5){d.c.push({n:'',p:''});put();cs()}};$('dO').replaceChildren(add,...oc.filter(o=>!d.c.some(c=>c.n===o.name)).map(o=>{const b=E('button','k-c','🪪 '+o.name);b.title='从档案机带过来';b.onclick=()=>{const e=d.c.find(c=>!c.n&&!c.p),v={n:o.name,p:desc(o)};e?Object.assign(e,v):d.c.length<5&&d.c.push(v);put();cs()};return b}))}cs();
 const one=(id,k,L)=>{const f=()=>chips($(id),L,x=>d[k]===x,x=>{d[k]=x;put();f()});f()};one('dF','f',['小说','剧本','漫画气泡']);one('dN','n',['6 句以内','12 句左右','20 句以上']);
 const mf=()=>chips($('dM'),['克制','暧昧','吵起来','好笑','悬疑','温柔','尴尬','告别','试探','撒谎'],x=>d.m.includes(x),x=>{d.m=d.m.includes(x)?d.m.filter(y=>y!==x):[...d.m,x].slice(-3);put();mf()});mf();
 const who=()=>d.c.filter(c=>c.n||c.p).map(c=>`${c.n||'没名字'}：${c.p||'（没写）'}`).join('\n\n');
 $('dG').href=DIAL;$('dK').onclick=()=>who()?navigator.clipboard.writeText(who()).then(()=>note('复制好了，贴进对话本的「贴一段设定」'),()=>note('复制失败')):note('先填一个角色');
 $('dP').onclick=()=>{if(!d.w.trim()){note('先写发生了什么');$('dW').focus();return}toAI(`帮我写一段角色对话。\n\n发生了什么：${d.w}\n\n角色：\n${who()||'你来定两个人'}\n\n关系：${d.r||'没说，你来判断'}\n气氛：${d.m.join('、')||'按剧情来'}\n写成：${d.f}\n长度：${d.n}\n${d.x?'要求：'+d.x+'\n':''}\n写法：每个人说话的长短、用词、停顿要不一样，遮住名字也能分出是谁。话里有没说出口的东西，不要互相解释剧情，不要每句都正好回答上一句。动作只写有用的。写完以后，用一两句告诉我每个人真正想要什么，再给我两个不同的走向。`)}}};
