(function(){
var D=window.D,N=D.n,O=D.o;
var PC={K:'\u265A',Q:'\u265B',R:'\u265C',B:'\u265D',N:'\u265E',P:'\u265F'};
var par=new Array(N.length).fill(-1),dep=new Array(N.length).fill(0),cnt=new Array(N.length).fill(0),nodeOf=new Array(O.length).fill(0);
(function(){var st=[0];var order=[];while(st.length){var i=st.pop();order.push(i);var ch=N[i][4];for(var k=0;k<ch.length;k++){par[ch[k]]=i;dep[ch[k]]=dep[i]+1;st.push(ch[k])}}
for(var j=order.length-1;j>=0;j--){var i=order[j];var c=N[i][3]>=0?1:0;var ch=N[i][4];for(var k=0;k<ch.length;k++)c+=cnt[ch[k]];cnt[i]=c;if(N[i][3]>=0)nodeOf[N[i][3]]=i}})();
function sugOf(i){var ch=N[i][4],b=-1,bc=-1;for(var k=0;k<ch.length;k++){if(cnt[ch[k]]>bc){bc=cnt[ch[k]];b=ch[k]}}return b}
function pathOf(i){var p=[];while(i>0){p.push(i);i=par[i]}return p.reverse()}
function nameAt(i){while(i>0&&N[i][3]<0)i=par[i];return N[i][3]>=0?O[N[i][3]]:null}
function ideaAt(i){while(i>0){if(N[i][3]>=0&&O[N[i][3]][3])return O[N[i][3]][3];i=par[i]}return ''}

var FAMS={w:[
['it','اللعبة الإيطالية','Italian Game','e4 e5 Nf3 Nc6 Bc4',1],
['ln','نظام لندن','London System','d4 d5 Bf4',1],
['qg','مناورة الوزير','Queen\'s Gambit','d4 d5 c4',1],
['rl','روي لوبيز','Ruy Lopez','e4 e5 Nf3 Nc6 Bb5',1],
['en','الافتتاح الإنجليزي','English Opening','c4',1],
['sc','اللعبة الاسكتلندية','Scotch Game','e4 e5 Nf3 Nc6 d4'],
['vi','لعبة فيينا','Vienna Game','e4 e5 Nc3'],
['kg','مناورة الملك','King\'s Gambit','e4 e5 f4'],
['ca','الافتتاح الكتالاني','Catalan Opening','d4 Nf6 c4 e6 g3'],
['za','افتتاح زوكرتورت (Nf3)','Zukertort Opening','Nf3'],
['tr','هجوم ترومبوفسكي','Trompowsky Attack','d4 Nf6 Bg5'],
['ev','مناورة إيفانز','Evans Gambit','e4 e5 Nf3 Nc6 Bc4 Bc5 b4'],
['cl','نظام كول','Colle System','d4 d5 Nf3 Nf6 e3']
],b:[
['ck','دفاع كارو-كان','Caro-Kann Defense','e4 c6',1],
['fr','الدفاع الفرنسي','French Defense','e4 e6',1],
['sd','الدفاع الاسكندنافي','Scandinavian Defense','e4 d5',1],
['sl','الدفاع السلافي','Slav Defense','d4 d5 c4 c6',1],
['ki','الدفاع الهندي الملكي','King\'s Indian Defense','d4 Nf6 c4 g6 Nc3 Bg7',1],
['si','الدفاع الصقلي','Sicilian Defense','e4 c5'],
['pe','دفاع بتروف','Petrov\'s Defense','e4 e5 Nf3 Nf6'],
['pi','دفاع بيرك','Pirc Defense','e4 d6 d4 Nf6 Nc3 g6'],
['qd','رفض مناورة الوزير','Queen\'s Gambit Declined','d4 d5 c4 e6'],
['nz','دفاع نيمزو-الهندي','Nimzo-Indian Defense','d4 Nf6 c4 e6 Nc3 Bb4'],
['gr','دفاع جرونفلد','Grünfeld Defense','d4 Nf6 c4 g6 Nc3 d5'],
['du','الدفاع الهولندي','Dutch Defense','d4 f5'],
['qa','قبول مناورة الوزير','Queen\'s Gambit Accepted','d4 d5 c4 dxc4'],
['er','الإنجليزي: الصقلية العكسية','English: Reversed Sicilian','c4 e5'],
['al','دفاع ألخين','Alekhine Defense','e4 Nf6']
]};
function resolve(line){var i=0;var t=line.split(' ');for(var k=0;k<t.length;k++){var ch=N[i][4],f=-1;for(var m=0;m<ch.length;m++){if(N[ch[m]][0]===t[k]){f=ch[m];break}}if(f<0)return -1;i=f}return i}
FAMS.w.concat(FAMS.b).forEach(function(f){f.node=resolve(f[3])});
var DONE={};try{DONE=JSON.parse(localStorage.getItem('done-op')||'{}')}catch(e){}
function saveDone(){try{localStorage.setItem('done-op',JSON.stringify(DONE))}catch(e){}}
function isDone(side,id){return !!DONE[side+':'+id]}
function toggleDone(side,id){var k=side+':'+id;if(DONE[k])delete DONE[k];else DONE[k]=1;saveDone()}
function famOf(side,i){var set={};FAMS[side].forEach(function(f){set[f.node]=f});while(i>0){if(set[i])return set[i];i=par[i]}return null}
var $=function(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild};
var root=document.getElementById('root');
var S={v:'home',side:'w',node:0,sel:null,q:'',eco:null,tr:null};
var FAV=[];try{FAV=JSON.parse(localStorage.getItem('fav-op')||'[]')}catch(e){}
function saveFav(){try{localStorage.setItem('fav-op',JSON.stringify(FAV))}catch(e){}}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function fmtPath(i){var p=pathOf(i),o=[];for(var k=0;k<p.length;k++){if(k%2==0)o.push((k/2+1)+'.');o.push(N[p[k]][0])}return o.join(' ')}
function sq(f,r){return 'abcdefgh'[f]+(r+1)}
function parse(fen){var rows=fen.split('/'),b={};for(var r=0;r<8;r++){var f=0;for(var k=0;k<rows[r].length;k++){var ch=rows[r][k];if(ch>='1'&&ch<='8')f+=+ch;else{b[sq(f,7-r)]=ch;f++}}}return b}
function boardSVG(i,flip,sel,hints){
var b=parse(N[i][2]),u=N[i][1],last=u?[u.slice(0,2),u.slice(2,4)]:[],s='<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">';
for(var r=0;r<8;r++)for(var f=0;f<8;f++){var file=flip?7-f:f,rank=flip?r:7-r,name=sq(file,rank),dark=(file+rank)%2==0;
var T=S.v==='train'&&S.tr?S.tr.side:S.side,W=T==='w'&&(S.v==='play'||S.v==='train');var DK=W?'#3d6591':'#2c6b43',LT=W?'#c9d7e8':'#aecdb7';var fill=dark?DK:LT;var x=f*10,y=r*10;
s+='<rect data-s="'+name+'" x="'+x+'" y="'+y+'" width="10" height="10" fill="'+fill+'"/>';
if(last.indexOf(name)>=0)s+='<rect x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(W?'#8cc4ee':'#46c06a')+'" opacity=".45" pointer-events="none"/>';
if(hints&&hints.sug&&(hints.sug[0]==name||hints.sug[1]==name))s+='<rect x="'+(x+.6)+'" y="'+(y+.6)+'" width="8.8" height="8.8" fill="none" stroke="'+(W?'#ffffff':'#e6b84a')+'" stroke-width="1.2" pointer-events="none"/>';
if(sel===name)s+='<rect x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(W?'#ffffff':'#e6b84a')+'" opacity=".5" pointer-events="none"/>';
if(hints&&hints.to&&hints.to.indexOf(name)>=0)s+='<circle cx="'+(x+5)+'" cy="'+(y+5)+'" r="1.7" fill="#04140a" opacity=".5" pointer-events="none"/>';
var p=b[name];if(p){var w=p===p.toUpperCase();s+='<text class="pc" x="'+(x+5)+'" y="'+(y+8)+'" font-size="9" text-anchor="middle" fill="'+(w?'#ffffff':'#0a0a0a')+'" stroke="'+(w?'#0a0a0a':'#d6efdc')+'" stroke-width=".6" style="paint-order:stroke">'+PC[p.toUpperCase()]+'\uFE0E</text>'}
if(f==0)s+='<text x="'+(x+.7)+'" y="'+(y+3)+'" font-size="2.6" fill="'+(dark?LT:DK)+'" pointer-events="none">'+(flip?r+1:8-r)+'</text>';
if(r==7)s+='<text x="'+(x+9.3)+'" y="'+(y+9.3)+'" font-size="2.6" text-anchor="end" fill="'+(dark?LT:DK)+'" pointer-events="none">'+'abcdefgh'[file]+'</text>'}
return s+'</svg>'}
function go(v,x){S.v=v;if(x)for(var k in x)S[k]=x[k];window.scrollTo(0,0);render()}
function turnOf(i){return dep[i]%2==0?'w':'b'}
function render(){var th=(S.v==='eol'||(S.v==='home'&&CFG.hub&&!S.hubAll)?'b':S.v==='play'?S.side:(S.v==='study'&&S.st?S.st.side:(S.v==='train'&&S.tr?S.tr.side:'h')));document.body.className=th==='w'?'tw':(th==='h'?'th':'');var mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=th==='w'?'#050a14':(th==='h'?'#000000':'#04140a');root.innerHTML='';var d=$('<div class="shell"></div>');root.appendChild(d);
({tactmenu:tactMenu,tact:tactPlay,eol:function(d){eolView(d,null,false)},hub:hubView,home:home,list:list,play:play,search:search,eco:eco,train:train,fav:fav,study:study,traps:trapsView,concepts:conceptsView,concept:conceptView,puzzles:puzzlesView,puzzle:puzzleView,endgames:endgamesView,endgame:endgameView,schedule:scheduleView})[S.v](d)}
var CFG=window.APPCFG||{};function hero(){return '<div class="hero"><div class="logo">\u265E\uFE0E</div><h1>'+(CFG.title||'كتاب الافتتاحات')+'</h1><p>'+(CFG.sub||'كل افتتاحات الشطرنج للأبيض والأسود، بالعربي، وبتشتغل من غير نت.')+'</p></div>'}


/* ---------- ENGLISH OPENING NESTED GUIDE ---------- */
var EOL=window.EOL||[],EOBY={},EOCH={},EOROOT=null;
EOL.forEach(function(x){EOBY[x.o]=x;if(x.en==='English Opening')EOROOT=x});
EOL.forEach(function(x){if(x!==EOROOT){(EOCH[x.p]=EOCH[x.p]||[]).push(x)}});
function eoCount(x){var n=0;(EOCH[x.o]||[]).forEach(function(c){n+=1+eoCount(c)});return n}
function eoName(x){var n=x.ar.replace(/^الافتتاح الإنجليزي: /,'')||x.ar;if(x.s&&x.s.length==2&&x.s[0]==='c4'&&!x.v)return 'ردود الأسود: <bdi dir="ltr">1...'+x.s[1]+'</bdi> \u00B7 '+n;if(x.v&&x.s&&x.s.length==2)return 'ردود الأسود: <bdi dir="ltr">1...'+x.s[1]+'</bdi>';return n}
var EOORD=['e5','Nf6','c5','e6','c6','g6','d5','f5'];
function eoRank(x){if(!x.s||!x.s.length)return 99;var i=EOORD.indexOf(x.s[1]);return x.s.length==2&&i>=0?i:50}
function eoFind(sans){var key=null,sk=0,i=0;if(sans[0]==='c4'&&sans.length>=1){if(sans[1]==='e5'){key='er_b';sk=2}else{key='en_w';sk=1}}else return null;
var T=tree(key);if(!T)return null;var cur=0;for(i=sk;i<sans.length;i++){var ch=T.n[cur][5],f=-1;for(var k=0;k<ch.length;k++){if(T.n[ch[k]][1]===sans[i]){f=ch[k];break}}if(f<0)return null;cur=f}
return {T:T,key:key,node:cur,id:key.split('_')[0],side:key.split('_')[1]}}
function eoTraps(m){var out=[],q=[m.node];while(q.length&&out.length<8){var i=q.shift();m.T.n[i][6].forEach(function(t){out.push({i:i,t:t})});m.T.n[i][5].forEach(function(c){q.push(c)})}return out}
function eoCard(c){var n=eoCount(c),a=c.a;
var b=$('<button class="card gold"><span class="ic">\u265E</span><span class="ct"><b>'+eoName(c)+'</b><span>'+(c.eco&&!c.v?c.eco+' \u00B7 ':'')+(n?n+' تفريعة تحتها':'خط نهائي')+(c.v?'':' \u00B7 <bdi dir="ltr">'+esc(c.en.split(': ').slice(1).join(': '))+'</bdi>')+(a?' \u00B7 '+evPhrase(a.ev,0):'')+'</span></span><span class="go">\u2039</span></button>');
b.onclick=function(){S.eo=c.o;go('eol',{})};return b}
function eoSec(n,title,body,open){return '<details class="plan"'+(open?' open':'')+'><summary><b>'+n+'.</b> '+title+'</summary>'+body+'</details>'}

var EOSPK=window.speechSynthesis||null,EOVOICE=null;
function eoPickVoice(){if(!EOSPK)return null;var v=EOSPK.getVoices()||[];var r=null;v.forEach(function(q){if(!r&&/^ar/i.test(q.lang))r=q});EOVOICE=r;return r}
function eoSpeak(t){if(!EOSPK||!t)return false;try{EOSPK.cancel();var u=new SpeechSynthesisUtterance(t);var v=eoPickVoice();u.lang=v?v.lang:'ar-SA';if(v)u.voice=v;u.rate=.95;EOSPK.speak(u);return true}catch(e){return false}}
function eoVoiceInit(d,SAY){if(EOSPK)try{EOSPK.cancel()}catch(e){}
var ds=d.querySelectorAll('details.plan');ds.forEach(function(dt,k){var sm=dt.querySelector('summary');if(!sm)return;var b=document.createElement('button');b.type='button';b.textContent='\uD83D\uDD0A اسمع';b.style.cssText='margin-inline-start:10px;padding:2px 10px;border-radius:10px;border:1px solid #e6b84a;background:#0f2a1a;color:#e6b84a;font-size:13px';b.onclick=function(ev){ev.preventDefault();ev.stopPropagation();if(!eoSpeak(SAY[k+1]))alert('الجهاز ده مش بيدعم القراءة الصوتية. جرّب Chrome، أو فعّل محرك تحويل النص لكلام من إعدادات الجهاز.')};sm.appendChild(b)});
if(EOSPK&&EOSPK.addEventListener)EOSPK.addEventListener('voiceschanged',eoPickVoice)}
function parseFull(x){return parse(x.f)}
function eoOverlay(svg,ov){if(!ov)return svg;var o='';(ov.h||[]).forEach(function(q){var f=q.charCodeAt(0)-97,r=+q[1]-1;o+='<rect x="'+f*10+'" y="'+(7-r)*10+'" width="10" height="10" fill="#e6b84a" opacity=".38" pointer-events="none"/>'});
(ov.a||[]).forEach(function(z){var x1=(z[0].charCodeAt(0)-97)*10+5,y1=(7-(+z[0][1]-1))*10+5,x2=(z[1].charCodeAt(0)-97)*10+5,y2=(7-(+z[1][1]-1))*10+5,dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/l,uy=dy/l,ex=x2-ux*2.2,ey=y2-uy*2.2;o+='<line x1="'+x1+'" y1="'+y1+'" x2="'+ex+'" y2="'+ey+'" stroke="#e6b84a" stroke-width="1.6" opacity=".9" pointer-events="none"/><polygon points="'+x2+','+y2+' '+(ex-uy*1.6)+','+(ey+ux*1.6)+' '+(ex+uy*1.6)+','+(ey-ux*1.6)+'" fill="#e6b84a" opacity=".9" pointer-events="none"/>'});
return svg.replace('</svg>',o+'</svg>')}
function eoStep(d,P,B0,U,SN,ply0,ovf){var eb=d.querySelector('#'+P+'B');if(!eb)return {draw:function(){}};var ec=d.querySelector('#'+P+'C'),en=d.querySelector('#'+P+'N'),es=d.querySelector('#'+P+'S'),ix=0,BS=[B0];
for(var i=0;i<U.length;i++)BS.push(applyU(BS[i],U[i]));
if(!es){es=document.createElement('p');es.className='sub2';es.style.textAlign='center';en.parentNode.insertBefore(es,en.nextSibling)}
function lab(i){return fmtSeq([SN[i]],ply0+i)}
function draw(){var last=ix>0?[U[ix-1].slice(0,2),U[ix-1].slice(2,4)]:null;eb.innerHTML=eoOverlay(drawB(BS[ix],last,false,null,null,false),ovf?ovf():null);
ec.innerHTML='';SN.forEach(function(m,i){var c=document.createElement('button');c.textContent=lab(i);var on=(i===ix-1);c.style.cssText='padding:4px 8px;border-radius:8px;border:1px solid #2c6b43;background:'+(on?'#e6b84a':'#0f2a1a')+';color:'+(on?'#04140a':'#d6efdc')+';font-size:14px;font-weight:'+(on?'700':'400');c.onclick=function(){ix=i+1;draw()};ec.appendChild(c)});
if(!SN.length)ec.innerHTML='<span class="sub2">مفيش نقلات هنا</span>';
en.innerHTML='';[['\u23EE إعادة',function(){ix=0;draw()},0],['\u203A السابق',function(){if(ix>0){ix--;draw()}},ix==0],['التالي \u2039',function(){if(ix<U.length){ix++;draw()}},ix>=U.length]].forEach(function(a){var b=document.createElement('button');b.textContent=a[0];b.className='card gold';b.style.cssText='flex:1;justify-content:center;padding:10px 6px;text-align:center';b.onclick=a[1];if(a[2])b.style.opacity='.4';en.appendChild(b)});
es.textContent=ix?('النقلة '+ix+' من '+U.length+': '+lab(ix-1)):(P==='E'?'الوضع الابتدائي، ما فيش نقلات اتلعبت':'الوضع الحالي للخط، قبل خط المحرك')}
draw();return {draw:draw}}
function eolView(d,x,isHome){
x=x||EOBY[S.eo]||EOROOT;var a=x.a,fs=x.s,kids=(EOCH[x.o]||[]).slice().sort(function(p,q){return (x===EOROOT?eoRank(p)-eoRank(q):0)||(p.s.length==0)-(q.s.length==0)||eoCount(q)-eoCount(p)||(p.ar<q.ar?-1:1)});
var h='';
if(isHome){h+=hero()+'<div class="list" id="TXC"></div>'+'<div class="warn"><b>الفكرة:</b> <bdi dir="ltr">1.c4</bdi> بتتحكم في d5 من الجناح بدل ما تحتل المركز ببيدق. تحت كل تفريعة هتلاقي 4 أقسام: تعلّم، أفخاخ، أفكار الميدل جيم، غلطات تتجنبها. النقلات والتقييمات من ستوكفيش، والشرح العام كلام مدرب ومكتوب كده.</div>'}
else{var chain=[],q=x;while(q&&q!==EOROOT){chain.unshift(q);q=EOBY[q.p]}h+='<button class="back" id="bk">\u203A رجوع</button><p class="sub">'+['الإنجليزي'].concat(chain.slice(0,-1).map(eoName)).join(' \u203A ')+'</p><h2 class="h">'+eoName(x)+'</h2>'}
if(kids.length)h+='<h2 class="h">'+(isHome?'اختار رد الأسود على <bdi dir="ltr">1.c4</bdi> ('+kids.length+' مجموعة، '+eoCount(x)+' تفريعة)':'التفريعات ('+kids.length+')')+'</h2><div class="list" id="KL"></div>';
var boardDiv='<div id="EB" style="max-width:300px;margin:8px auto"></div><div id="EC" class="ltr" dir="ltr" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin:6px 0"></div><div id="EN" style="display:flex;gap:6px;justify-content:center;margin:8px 0"></div>';
var mv='';
var learn=boardDiv+mv+'<p>'+x.c.t+'</p>';
if(a){learn+='<p><b>المحرك</b> (ستوكفيش، عمق 12): التقييم '+evW(a.ev,0)+' \u00B7 '+evPhrase(a.ev,0)+'. الدور على '+(a.turn==='w'?'الأبيض':'الأسود')+'.</p><div class="list">'+a.best.map(function(b){return '<div class="res"><b><bdi dir="ltr">'+esc(b.s)+'</bdi></b><span>'+evW(b.cp,0)+' \u00B7 <bdi dir="ltr">'+esc(b.pv.join(' '))+'</bdi></span></div>'}).join('')+'</div>'}
else learn+='<p class="sub2">مفيش تحليل محرك لهنا، دي مجموعة ترتيبات نقلات.</p>';
var m=fs.length?eoFind(fs):null;
if(m)learn+='<div id="OB"></div>';
learn+='<p class="sub2">النقلات الأساسية من قاعدة lichess المفتوحة. الشرح كلام مدرب عام، والتقييم من المحرك.</p>';
var tr='';
if(m){var T=eoTraps(m);if(T.length){tr+='<p>لقى ستوكفيش '+T.length+' فخ في الخطوط تحت التفريعة دي:</p><div class="list">';T.forEach(function(z,k){var sp=pathSan(m.T,z.i).slice(pathSan(m.T,m.node).length);tr+='<button class="trap lnk" data-k="'+k+'"><span class="ltr">'+esc(fmtSeq(sp,fs.length))+'</span><br>'+(z.t[6]==='o'?'الفخ: ':'تحذير: ')+'<span class="ltr"><b>'+esc(z.t[1])+'</b></span> \u00B7 '+evW(z.t[4])+' \u203A</button>'});tr+='</div>'}
else tr+='<p>ستوكفيش فحص كل الخطوط تحت التفريعة دي (عمق '+META.depth+') وما لقاش فخ حقيقي، يعني نقلة بتبان سليمة وبتخسّر الخصم ≥ '+pawns(META.trap)+' بيدق. ده طبيعي في الإنجليزي: افتتاح صلب. ما بنخترعش أفخاخ.</p>'}
else tr+='<p>التفريعة دي برا الشجرة اللي فحصها المحرك بعمق، فمفيش فخ مؤكد هنا. ما بنخترعش أفخاخ.</p>';
var ideas='<div id="MB" style="max-width:300px;margin:8px auto"></div><div id="MC" class="ltr" dir="ltr" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin:6px 0"></div><div id="MN" style="display:flex;gap:6px;justify-content:center;margin:8px 0"></div><p id="MS" class="sub2" style="text-align:center"></p><p class="sub2" style="text-align:center">الرقعة بتلعب أحسن خط للمحرك من الوضع ده (ستوكفيش، عمق 12). اضغط على أي فكرة تحت عشان تتعلّم على الرقعة (مربعات وأسهم)، والفكرة نفسها شرح مدرب عام مش مخرجات محرك.</p><div class="list" id="MI">'+x.c.i.map(function(z,k){return '<button class="res idea" data-k="'+k+'"><b>\u25B6 فكرة '+(k+1)+'</b><span>'+z.t+'</span></button>'}).join('')+'</div>';
var ms='';
if(a&&a.mis.length){ms+='<p><b>من المحرك:</b> نقلات تبان طبيعية هنا وبتخسّر:</p><div class="list">'+a.mis.map(function(z){return '<div class="res"><b><bdi dir="ltr">'+esc(z.s)+'</bdi></b><span>بتخسّر حوالي '+pawns(z.loss)+' بيدق. بعدها: <bdi dir="ltr">'+esc(z.ref.join(' '))+'</bdi></span></div>'}).join('')+'</div>'}
else if(a)ms+='<p>المحرك ما لقاش في أحسن 16 نقلة هنا نقلة بتخسّر ≥ 1.5 بيدق. الغلطات هنا غالبًا خطة مش نقلة واحدة.</p>';
ms+='<ul>'+x.c.m.map(function(z){return '<li>'+z+'</li>'}).join('')+'</ul><p class="sub2">النقاط دي شرح مدرب عام، مش مخرجات محرك.</p>';
h+=eoSec(1,'تعلّم: النقلات والأفكار',learn,true)+eoSec(2,'الأفخاخ الموجودة',tr,true)+eoSec(3,'أفكار الميدل جيم',ideas,true)+eoSec(4,'غلطات لازم تتجنبها',ms,true);
if(isHome){h+='<h2 class="h">أدوات تانية</h2><div class="list" id="XL"></div>'}
d.innerHTML=h;
var SAY={};
SAY[1]=x.c.t+(a?' تقييم المحرك: '+evPhrase(a.ev,0)+'. الدور على '+(a.turn==='w'?'الأبيض':'الأسود')+'.':'');
SAY[2]=(m&&T&&T.length)?'فيه '+T.length+' فخ في الخطوط تحت التفريعة دي. افتحهم من القائمة.':'ستوكفيش ما لقاش فخ حقيقي في التفريعة دي. الافتتاح الإنجليزي صلب، وما بنخترعش أفخاخ.';
SAY[3]=x.c.i.map(function(z,k){return 'الفكرة '+(k+1)+': '+z.t}).join(' ');
SAY[4]=(a&&a.mis.length?'المحرك لقى '+a.mis.length+' نقلة بتبان طبيعية وبتخسّر. ':'')+x.c.m.join(' ');
eoVoiceInit(d,SAY);
(function(){var START=parse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR');
eoStep(d,'E',START,x.u||[],x.s||[],0,null);
if(a&&a.pu&&a.pu.length&&d.querySelector('#MB')){var ov={i:0};var st=eoStep(d,'M',x.f?parseFull(x):START,a.pu,a.best[0].pv.slice(0,a.pu.length),(x.s||[]).length,function(){var z=x.c.i[ov.i];return z?{h:z.h,a:z.a}:null});
d.querySelectorAll('.idea').forEach(function(bt){bt.onclick=function(){ov.i=+bt.getAttribute('data-k');d.querySelectorAll('.idea').forEach(function(q){q.style.outline=''});bt.style.outline='2px solid #e6b84a';st.draw();eoSpeak(x.c.i[ov.i].t)}});var f0=d.querySelector('.idea');if(f0){f0.style.outline='2px solid #e6b84a'}}
else{var mb=d.querySelector('#MB');if(mb)mb.innerHTML='<p class="sub2">مفيش خط محرك هنا.</p>'}})();
var bk=d.querySelector('#bk');if(bk)bk.onclick=function(){var pr=EOBY[x.p];if(!pr||pr===EOROOT){go('home',{})}else{S.eo=pr.o;go('eol',{})}};
var TXC=d.querySelector('#TXC');if(TXC&&TX.length){var tc=$('<button class="card gold"><span class="ic">\u265F\uFE0E</span><span class="ct"><b>الألغاز والتكتيكات</b><span>'+TX.length+' لغز بمواضيع ومستويات، وبنقيس تقدّمك</span></span><span class="go">\u2039</span></button>');tc.onclick=function(){go('tactmenu',{})};TXC.appendChild(tc)}
var KL=d.querySelector('#KL');if(KL)kids.forEach(function(c){KL.appendChild(eoCard(c))});
if(m){var ob=d.querySelector('#OB');if(ob){var bt=$('<button class="card"><span class="ic">\u2699</span><span class="ct"><b>افتح على الرقعة (شجرة المحرك)</b><span>كل رد معقول للخصم وتقييمه</span></span><span class="go">\u2039</span></button>');bt.onclick=function(){S.st=stIni(m.side,m.id,m.node);go('study',{})};ob.appendChild(bt)}
if(m&&T){d.querySelectorAll('.trap.lnk').forEach(function(b){b.onclick=function(){var z=T[+b.getAttribute('data-k')];S.st=stIni(m.side,m.id,z.i);go('study',{})}})}}
if(isHome){var XL=d.querySelector('#XL');[['\u2654','شجرة المحرك: بالأبيض 1.c4','w','en'],['\u265A','شجرة المحرك: بالأسود ضد 1.c4 e5','b','er']].forEach(function(a2){var c=$('<button class="card"><span class="ic">'+a2[0]+'</span><span class="ct"><b>'+a2[1]+'</b></span><span class="go">\u2039</span></button>');c.onclick=function(){S.st=stIni(a2[2],a2[3],0);go('study',{})};XL.appendChild(c)});
[['\u26A0','الأفخاخ','traps'],['\u265F','الألغاز','puzzles'],['\u2699','المفاهيم','concepts'],['\u2315','بحث في كل الافتتاحات','search']].forEach(function(a3){var c=$('<button class="card"><span class="ic">'+a3[0]+'</span><span class="ct"><b>'+a3[1]+'</b></span><span class="go">\u2039</span></button>');c.onclick=function(){go(a3[2],{q:'',eco:null,tr:null})};XL.appendChild(c)});
var bk2=$('<button class="card"><span class="ic">\u2302</span><span class="ct"><b>كتاب كل الافتتاحات</b></span><span class="go">\u2039</span></button>');bk2.onclick=function(){S.hubAll=1;go('home',{})};XL.appendChild(bk2)}}

/* ---------- TACTICS TRAINER (Lichess CC0 puzzles) ---------- */
var TX=window.PUZ2||[],TXL=['سهل','متوسط','صعب','خبير'],TXR=['أقل من 1200','1200 \u2013 1599','1600 \u2013 1999','2000 وفوق'];
function txGet(){try{var o=JSON.parse(localStorage.getItem('tx')||'{}');o.elo=o.elo||1000;o.done=o.done||{};o.n=o.n||0;return o}catch(e){return {elo:1000,done:{},n:0}}}
function txPut(o){try{localStorage.setItem('tx',JSON.stringify(o))}catch(e){}}
function txKey(z){return z.f.split(' ')[0]+z.s[0]}
function txElo(z,win){var o=txGet(),ex=1/(1+Math.pow(10,(z.r-o.elo)/400)),K=24;o.elo=Math.max(400,Math.round(o.elo+(win?K*(1-ex):-K*ex)));o.n++;txPut(o);return o.elo}
function txList(){var tk=S.tk||'',tl=(S.tl===undefined||S.tl===''||S.tl===null)?'':+S.tl;return TX.map(function(z,i){return i}).filter(function(i){var z=TX[i];return (!tk||z.k===tk)&&(tl===''||z.l===tl)}).sort(function(a,b){return TX[a].r-TX[b].r})}
function tactMenu(d){var o=txGet(),th={},nd=0;TX.forEach(function(z){th[z.k]=th[z.k]||[z.t,0];th[z.k][1]++;if(o.done[txKey(z)])nd++});
var tl=(S.tl===undefined||S.tl===''||S.tl===null)?'':+S.tl;
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">الألغاز والتكتيكات</h2><div class="stats"><div><b>'+o.elo+'</b><span>تقدير مستواك</span></div><div><b>'+nd+'</b><span>حليت من '+TX.length+'</span></div><div><b>'+o.n+'</b><span>محاولات</span></div></div>'+
'<p class="sub">الألغاز من قاعدة Lichess المفتوحة (CC0) بتقييمها الحقيقي، وكل لغز اتراجع عليه بستوكفيش (عمق 12): نقلة الحل الأولى هي الأفضل أو قريبة جدًا منها. التقدير بتاعك بيزيد لما تحل من أول محاولة وبينقص لما تغلط، وده تقدير تقريبي بيتحسب على جهازك، مش تصنيف رسمي.</p>'+
'<h2 class="h">الموضوع</h2><div class="chips" id="tk"><button class="chip'+(S.tk?'':' on')+'" data-t="">الكل ('+TX.length+')</button>'+Object.keys(th).map(function(k){return '<button class="chip'+(S.tk===k?' on':'')+'" data-t="'+k+'">'+th[k][0]+' ('+th[k][1]+')</button>'}).join('')+'</div>'+
'<h2 class="h">المستوى</h2><div class="chips" id="tl"><button class="chip'+(tl===''?' on':'')+'" data-l="">الكل</button>'+TXL.map(function(n,k){return '<button class="chip'+(tl===k?' on':'')+'" data-l="'+k+'">'+n+' <span class="sub2">('+TXR[k]+')</span></button>'}).join('')+'</div>'+
'<div class="list" id="L"></div>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('home',{})};
d.querySelectorAll('#tk button').forEach(function(b){b.onclick=function(){S.tk=b.dataset.t;render()}});
d.querySelectorAll('#tl button').forEach(function(b){b.onclick=function(){S.tl=b.dataset.l;render()}});
var L=d.querySelector('#L'),lst=txList();
var un=lst.filter(function(i){return !o.done[txKey(TX[i])]});
if(un.length){var best=un.slice().sort(function(a,b){return Math.abs(TX[a].r-o.elo)-Math.abs(TX[b].r-o.elo)})[0];var st=$('<button class="card gold"><span class="ic">\u265F\uFE0E</span><span class="ct"><b>ابدأ لغز مناسب لمستواك</b><span>'+lst.length+' لغز في الاختيار الحالي \u00B7 '+un.length+' لسه ما اتحلّوش</span></span><span class="go">\u2039</span></button>');st.onclick=function(){S.xi=best;S.xm=null;go('tact',{})};L.appendChild(st)}
else L.appendChild($('<p class="sub">'+(lst.length?'حليت كل الألغاز في الاختيار ده، برافو!':'مفيش ألغاز في الاختيار ده.')+'</p>'));
lst.slice(0,80).forEach(function(i){var z=TX[i];var r=$('<button class="card"><span class="ic">'+(o.done[txKey(z)]?'\u2713':'\u265F\uFE0E')+'</span><span class="ct"><b>'+esc(z.t)+' \u00B7 '+TXL[z.l]+'</b><span>تقييم اللغز '+z.r+' \u00B7 دور '+(z.w?'الأبيض':'الأسود')+'</span></span><span class="go">\u2039</span></button>');r.onclick=function(){S.xi=i;S.xm=null;go('tact',{})};L.appendChild(r)});
if(lst.length>80)L.appendChild($('<p class="sub">معروض أول 80 لغز. ضيّق الاختيار بالموضوع والمستوى.</p>'));
var old=$('<button class="card"><span class="ic">\u26A0</span><span class="ct"><b>ألغاز الأفخاخ (من تحليلنا)</b><span>'+(window.PUZ?PUZ.length:0)+' لغز من أفخاخ شجرة المحرك</span></span><span class="go">\u2039</span></button>');old.onclick=function(){go('puzzles',{})};L.appendChild(old)}
function tactPlay(d){var i=S.xi||0,z=TX[i];if(!z){go('tactmenu',{});return}
if(!S.xm||S.xm.i!==i)S.xm={i:i,step:0,sel:null,msg:'',fail:false,hint:false,solved:false,shown:false,lock:false,elo:null};
var M=S.xm,b=parse(z.f.split(' ')[0]),last=[];
for(var k=0;k<M.step;k++){var u=z.s[k];b=applyU(b,u);last=[u.slice(0,2),u.slice(2,4)]}
var W=z.w,flip=!W,sug=null;
if(M.hint&&!M.solved&&M.step%2===0&&M.step<z.s.length)sug=[z.s[M.step].slice(0,2),z.s[M.step].slice(2,4)];
var o=txGet();
var h='<button class="back" id="bk">\u203A رجوع للألغاز</button><h2 class="h">'+esc(z.t)+' \u00B7 '+TXL[z.l]+'</h2><p class="sub">تقييم اللغز '+z.r+' \u00B7 تقديرك '+o.elo+(M.elo!==null?' (بعد اللغز ده: '+M.elo+')':'')+'</p>';
h+='<div class="board" id="bd">'+drawB(b,last,flip,M.sel,null,W,sug)+'</div>';
var nm=Math.ceil(z.s.length/2);
h+='<div class="info"><span class="turn">'+(M.solved?'\u2713 حليته'+(M.fail||M.shown?' (بعد غلطة أو مساعدة)':' من أول مرة!'):'دور '+(W?'الأبيض':'الأسود')+': النقلة '+(Math.floor(M.step/2)+1)+' من '+nm)+'</span>'+(M.msg?'<span class="idea">'+M.msg+'</span>':'')+'</div>';
h+='<div class="ctrl">';
if(!M.solved)h+='<button id="hn">تلميح</button><button id="sh">اعرض الحل</button>';
else h+='<button id="nxp" class="pri">اللغز اللي بعده \u203A</button>';
h+='<button id="rs">من الأول</button></div>';
if(M.solved)h+='<p class="sub">الحل: <b dir="ltr">'+esc(fmtSeq(z.n,z.w?0:1))+'</b></p>';
d.innerHTML=h;var $b=function(q){return d.querySelector(q)};
$b('#bk').onclick=function(){go('tactmenu',{})};
$b('#rs').onclick=function(){S.xm=null;render()};
if($b('#hn'))$b('#hn').onclick=function(){M.hint=true;if(!M.fail){M.fail=true;M.elo=txElo(z,false)}M.msg='تلميح: حرّك القطعة اللي على '+z.s[M.step].slice(0,2)+'.';render()};
if($b('#sh'))$b('#sh').onclick=function(){if(!M.fail){M.fail=true;M.elo=txElo(z,false)}M.shown=true;M.solved=true;M.step=z.s.length;M.msg='';render()};
if($b('#nxp'))$b('#nxp').onclick=function(){var lst=txList(),o2=txGet();var un=lst.filter(function(j){return !o2.done[txKey(TX[j])]&&j!==i});var nx=un.length?un.slice().sort(function(a,c){return Math.abs(TX[a].r-o2.elo)-Math.abs(TX[c].r-o2.elo)})[0]:null;if(nx===null){go('tactmenu',{});return}S.xi=nx;S.xm=null;render()};
$b('#bd').onclick=function(e){if(M.solved||M.lock||M.step%2!==0)return;var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
var p=b[s],mine=p&&((p===p.toUpperCase())===W);
if(M.sel&&!(mine&&s!==M.sel)){var u=M.sel+s;
if(u===z.s[M.step].slice(0,4)){M.step++;M.sel=null;M.hint=false;
if(M.step>=z.s.length){M.solved=true;M.msg='\u2713 صح!';var oo=txGet();oo.done[txKey(z)]=1;txPut(oo);if(!M.fail)M.elo=txElo(z,true);else{oo=txGet();txPut(oo)}render();return}
M.msg='\u2713 صح، الخصم بيرد...';M.lock=true;render();setTimeout(function(){if(S.xm!==M)return;M.step++;M.lock=false;M.msg='كمّل: دورك تاني.';render()},650);return}
M.sel=null;if(!M.fail){M.fail=true;M.elo=txElo(z,false)}M.msg='مش دي. جرّب تاني أو اضغط تلميح.';render();var bb=document.getElementById('bd');if(bb)bb.classList.add('bad');return}
M.sel=mine?s:null;render()}}
function hubView(d){
var Tw=tree('en_w'),Tb=tree('er_b');
function cnt(T){var t=0,tr=0;if(!T)return [0,0];T.n.forEach(function(x){t++;if(x[3])tr++});return [t,tr]}
var cw=cnt(Tw),cb=cnt(Tb);
var h='<div class="hero"><div class="logo">\u265E\uFE0E</div><h1>الافتتاح الإنجليزي</h1><p><bdi dir="ltr">1.c4</bdi> ، افتتاح مرن بيسيطر على d5 من الجناح</p></div>';
h+='<div class="warn"><b>الفكرة:</b> بدل ما تحتل المركز ببيدق، بتتحكم فيه من بعيد (c4 وNc3 وg3 وBg2). تقدر تتحول لبنية d4 أو تفتح e4 في الوقت المناسب. النقلات والتقييمات من تحليل Stockfish، والشرح كلام مدرب عام.</div>';
h+='<h2 class="h">اختار جهتك</h2><div class="list" id="HL"></div>';
d.innerHTML=h;var L=d.querySelector('#HL');
[['\u2654','بالأبيض: 1.c4','ردود الأسود المعقولة وإزاي ترد على كل واحد ('+cw[0]+' وضع)','w','en'],['\u265A','بالأسود: ضد 1.c4 e5','الصقلية العكسية: ردود الأبيض وخطتك ('+cb[0]+' وضع)','b','er']].forEach(function(a){
var c=$('<button class="card gold"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b><span>'+a[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){S.st=stIni(a[3],a[4],0);go('study',{})};L.appendChild(c)});
if(Tw){var r=Tw.n[0][5];var h2='<h2 class="h">ردود الأسود على 1.c4</h2><div class="list">';
r.forEach(function(ci){var x=Tw.n[ci];h2+='<button class="res hubr" data-n="'+ci+'"><b><bdi dir="ltr">1.c4 '+esc(x[1])+'</bdi></b><span>التقييم: '+evW(x[2],x[4])+' \u00B7 '+(x[5].length)+' رد تاني للأبيض</span></button>'});
h2+='</div>';var w=$('<div>'+h2+'</div>');d.appendChild(w);
w.querySelectorAll('.hubr').forEach(function(b){b.onclick=function(){S.st=stIni('w','en',+b.getAttribute('data-n'));go('study',{})}})}
var pl=PLANS.en;if(pl){var q=$('<details class="plan" open><summary>\u265E خطط الأبيض في الإنجليزي</summary>'+pl.map(function(x){return '<p>'+x+'</p>'}).join('')+'<p class="sub2">الخطط دي شرح مدرب عام، مش مخرجات محرك.</p></details>');d.appendChild(q)}
var nav=$('<div class="list"></div>');[['\u26A0','الأفخاخ','traps'],['\u265F','الألغاز','puzzles'],['\u2699','المفاهيم','concepts']].forEach(function(a){var c=$('<button class="card"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b></span><span class="go">\u2039</span></button>');c.onclick=function(){go(a[2],{q:'',eco:null,tr:null})};nav.appendChild(c)});d.appendChild(nav);
var bk=$('<button class="card"><span class="ic">\u2302</span><span class="ct"><b>كل الافتتاحات</b></span><span class="go">\u2039</span></button>');bk.onclick=function(){S.hubAll=1;go('home',{})};d.appendChild(bk)}
function home(d){if(CFG.hub&&!S.hubAll&&EOROOT){return eolView(d,EOROOT,true)}
d.innerHTML=hero()+'<div class="stats"><div><b>'+O.length+'</b><span>افتتاح وتفرّع</span></div><div><b>'+(N.length-1)+'</b><span>وضع على الرقعة</span></div><div><b>5</b><span>مجموعات ECO</span></div></div>'+
'<h2 class="h">ابدأ</h2><div class="list" id="L"></div>'+
'<div class="warn">فيه نوعين من المحتوى: (1) <b>شجرة المحرك</b> لـ 28 افتتاح رئيسي: كل نقلة وكل رد معقول اتحسب بـ Stockfish وفيها الأفخاخ. (2) <b>الكتاب الكامل</b> (3865 افتتاح وتفرّع): أسماء ونقلات من قاعدة lichess المفتوحة (CC0) تأكدت قانونيتها بس، <b>مش مفحوصة بالمحرك</b>. الأسماء العربية في الغالب مترجمة آليًا.</div>';
var L=d.querySelector('#L');
if(TX.length){var tc2=$('<button class="card gold"><span class="ic">\u265F\uFE0E</span><span class="ct"><b>الألغاز والتكتيكات</b><span>'+TX.length+' لغز بمواضيع ومستويات، وبنقيس تقدّمك</span></span><span class="go">\u2039</span></button>');tc2.onclick=function(){go('tactmenu',{})};L.appendChild(tc2)}
(CFG.feat||[]).forEach(function(ft){var f=famById[ft[0]+ft[1]];if(!f||!E[eKey(ft[0],ft[1])])return;var c=$('<button class="card gold"><span class="ic">\u2699</span><span class="ct"><b>'+f[1]+' (شجرة المحرك)</b><span>'+(ft[0]==='w'?'بالأبيض':'بالأسود')+' \u00B7 كل الردود والأفخاخ من ستوكفيش</span></span><span class="go">\u2039</span></button>');c.onclick=function(){S.st=stIni(ft[0],ft[1],0);go('study',{})};L.appendChild(c)});
[['\u2654','العب كأبيض','كل بدايات الأبيض ثم الردود المحتملة من الأسود','w','play'],['\u265A','العب كأسود','اختار رد الأبيض اللي عايز تواجهه وشوف دفاعاتك','b','play']].forEach(function(a){
var c=$('<button class="card gold"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b><span>'+a[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go('list',{side:a[3],node:0,sel:null})};L.appendChild(c)});
[['\u2315','ابحث باسم الافتتاح','بالعربي أو الإنجليزي أو كود ECO زي B90','search'],['\u265F','تدريب','العب الافتتاحات من الكتاب ضد حركات عشوائية','train'],['\u2630','فهرس ECO','A إلى E: كل المجموعات','eco'],['\u26A0','الأفخاخ (من المحرك)','كل فخ لقاه ستوكفيش، بنصبه للخصم أو بتتجنبه','traps'],['\u265F','خانة الألغاز',(window.PUZ?PUZ.length:0)+' لغز تكتيكي محقّق بستوكفيش، من الأفخاخ والمفاهيم','puzzles'],['\u2699','المفاهيم والأفكار','اختراق، البيدق المسموم، تثبيت، شوكة وغيرهم بأمثلة محققة','concepts'],['\u2654','نهايات الأدوار','لوسينا، فيليدور، المات الأساسي (محققة بستوكفيش)','endgames'],['\u2630','جدول تدريب لرفع الإيلو','خطة 8 أسابيع','schedule'],['\u2605','المفضلة',FAV.length+' افتتاح محفوظ','fav']].forEach(function(a){
var c=$('<button class="card"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b><span>'+a[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go(a[3],{q:'',eco:null,tr:null})};L.appendChild(c)});
d.appendChild($('<p class="foot">البيانات: lichess-org/chess-openings (CC0). التطبيق مستقل ومجاني.</p>'))}

function list(d){
var side=S.side,F=FAMS[side],done=F.filter(function(f){return isDone(side,f[0])}).length,pct=Math.round(done*100/F.length);
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">'+(side==='w'?'افتتاحاتك كأبيض':'دفاعاتك كأسود')+'</h2>'+
'<div class="info"><span class="turn">التقدم: <b class="gold">'+done+' / '+F.length+'</b> مكتمل</span><div class="bar"><div style="width:'+pct+'%"></div></div></div>'+
'<h2 class="h" style="font-size:17px;margin:14px 0 8px">تدرّب وطوّر لعبك</h2><div class="list" id="tr"></div>'+'<h2 class="h" style="font-size:17px;margin:14px 0 8px">\u2605 5 مقترحات ليك</h2><p class="sub" style="font-size:13px">اختياري أنا (مناسبة للتعلم وسهلة تبدأ بيها) مش ترتيب محرك.</p><div class="list" id="sg"></div>'+
'<h2 class="h" style="font-size:17px;margin:18px 0 8px">كل الافتتاحات الرئيسية</h2><div class="list" id="al"></div>'+
'<button class="card" id="all"><span class="ic">\u265F</span><span class="ct"><b>استعرض كل ال'+O.length+' افتتاح</b><span>من أول نقلة على الرقعة</span></span><span class="go">\u2039</span></button>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('home',{})};
[['\u265F\uFE0E','خانة الألغاز',(window.PUZ?PUZ.length:0)+' لغز تكتيكي محقّق بستوكفيش','puzzles'],['\u2699','تكتيكات الميدل جيم وأفكاره','البيدق المسموم، تثبيت، شوكة، اختراق وغيرهم + خطط الميدل جيم','concepts'],['\u2654','نهايات الأدوار','لوسينا، فيليدور، مات بالملكة والرخ والفيلين (محققة)','endgames'],['\u2630','جدول تدريب لرفع الإيلو','خطة 8 أسابيع (شرح مدرب مش محرك)','schedule']].forEach(function(t){var c=$('<button class="card gold"><span class="ic">'+t[0]+'</span><span class="ct"><b>'+t[1]+'</b><span>'+t[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go(t[3],{})};d.querySelector('#tr').appendChild(c)});
d.querySelector('#all').onclick=function(){go('play',{node:0,sel:null})};
F.forEach(function(f){var dn=isDone(side,f[0]);var box=d.querySelector(f[4]?'#sg':'#al');
var r=$('<div class="fam'+(f[4]?' sug':'')+(dn?' dn':'')+'"><button class="fo"><span class="ct"><b>'+(f[4]?'\u2605 ':'')+f[1]+'</b><span class="ltr" style="direction:ltr;text-align:left">'+esc(f[2])+' \u00B7 '+f[3].split(' ').map(function(m,k){return (k%2==0?(k/2+1)+'.':'')+m}).join(' ')+'</span><span>'+cnt[f.node]+' خط في الكتاب</span></span></button><button class="ck">'+(dn?'\u2713 مكتمل':'\u25CB علّم مكتمل')+'</button></div>');var eb=r.querySelector('.fo');if(E[eKey(side,f[0])]){var sb=$('<button class="ck eb">\u2699 شجرة<br>المحرك</button>');sb.onclick=function(){S.st=stIni(side,f[0],0);go('study',{})};r.insertBefore(sb,r.querySelector('.ck'))}
r.querySelector('.fo').onclick=function(){if(E[eKey(side,f[0])]){S.st=stIni(side,f[0],0);go('study',{})}else go('play',{node:f.node,sel:null})};
r.querySelector('.ck').onclick=function(){toggleDone(side,f[0]);var y=window.scrollY;render();window.scrollTo(0,y)};
box.appendChild(r)})}
function play(d){
var i=S.node,side=S.side,flip=side==='b',nm=nameAt(i),ch=N[i][4],sg=sugOf(i),myTurn=turnOf(i)===side;
var hints={to:[],sug:null};var from=S.sel;ch.forEach(function(c){var u=N[c][1];if(from&&u.slice(0,2)===from)hints.to.push(u.slice(2,4))});
if(sg>0){var u=N[sg][1];hints.sug=[u.slice(0,2),u.slice(2,4)]}
var h='<button class="back" id="bk">\u203A رجوع لقايمة الافتتاحات</button><div class="tabs"><button data-s="w" class="'+(side==='w'?'on':'')+'">أنا الأبيض</button><button data-s="b" class="'+(side==='b'?'on':'')+'">أنا الأسود</button></div>';
h+='<div class="board" id="bd">'+boardSVG(i,flip,S.sel,hints)+'</div>';
h+='<div class="info">'+(nm?'<span class="nm"><span class="eco ltr">'+nm[0]+'</span>'+nm[2]+'</span><span class="en">'+esc(nm[1])+'</span>':'<span class="nm">بداية اللعبة</span>')+(ideaAt(i)?'<span class="idea">'+ideaAt(i)+'</span>':'')+
'<span class="turn">'+(ch.length?(myTurn?'دورك: اختار نقلتك من الكتاب':'دور الخصم: الردود الممكنة'):'آخر الخط في الكتاب')+'</span></div>';
h+='<div class="path" id="pt"><button data-n="0" class="'+(i===0?'cur':'')+'">البداية</button>';
pathOf(i).forEach(function(n,k){h+=(k%2==0?'<span class="mn">'+(k/2+1)+'.</span>':'')+'<button data-n="'+n+'" class="'+(n===i?'cur':'')+'">'+esc(N[n][0])+'</button>'});h+='</div>';
h+='<div class="ctrl"><button id="u"'+(i?'':' disabled')+'>\u2039 نقلة للخلف</button><button id="fv" class="">'+(FAV.indexOf(i)>=0?'\u2605 محفوظ':'\u2606 احفظ')+'</button><button id="rs"'+(i?'':' disabled')+'>من الأول</button></div>';
var fm=famOf(side,i);if(fm){var fd=isDone(side,fm[0]);h+='<div class="ctrl"><button id="dn" class="'+(fd?'pri':'')+'">'+(fd?'\u2713 '+fm[1]+': مكتمل':'علّم "'+fm[1]+'" مكتمل')+'</button></div>'}
if(ch.length){h+='<h2 class="h" style="font-size:17px;margin:14px 0 8px">'+(myTurn?'نقلاتك الممكنة':'ردود الخصم')+'</h2><div class="list" id="ml"></div>'}
var fm0=famOf(side,i);h+='<div class="warn" style="margin-top:14px">ده <b>الكتاب</b>: أسماء ونقلات من قاعدة lichess بس، مش مفحوصة بالمحرك.'+(fm0&&E[eKey(side,fm0[0])]?'<br>للتحليل الفعلي بـ Stockfish والأفخاخ افتح شجرة المحرك لـ "'+fm0[1]+'".':'')+'</div>'+(fm0&&E[eKey(side,fm0[0])]?'<div class="ctrl"><button id="toE" class="pri">\u2699 شجرة المحرك: '+fm0[1]+'</button></div>':'');h+='<p class="foot">\u2605 والإطار الذهبي = أكتر نقلة ليها تفرعات في القاعدة (مش تقييم محرك).</p>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('list',{})};
d.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){S.side=b.dataset.s;S.sel=null;render()}});
d.querySelectorAll('#pt button').forEach(function(b){b.onclick=function(){S.node=+b.dataset.n;S.sel=null;render()}});
d.querySelector('#u').onclick=function(){S.node=par[i];S.sel=null;render()};
d.querySelector('#rs').onclick=function(){S.node=0;S.sel=null;render()};
var teb=d.querySelector('#toE');if(teb)teb.onclick=function(){S.st=stIni(side,fm0[0],0);go('study',{})};var dnb=d.querySelector('#dn');if(dnb)dnb.onclick=function(){toggleDone(side,fm[0]);render()};
d.querySelector('#fv').onclick=function(){var k=FAV.indexOf(i);if(k>=0)FAV.splice(k,1);else FAV.push(i);saveFav();render()};
var L=d.querySelector('#ml');
if(L)ch.slice().sort(function(a,b){return cnt[b]-cnt[a]}).forEach(function(c){var o=N[c][3]>=0?O[N[c][3]]:nameAt(c);
var r=$('<button class="mv'+(c===sg?' sug':'')+'"><span class="san">'+esc(N[c][0])+'</span><span class="d"><b>'+(o?o[2]:'')+'</b><span class="ltr">'+(o?esc(o[1]):'')+'</span></span>'+(c===sg?'<span class="star">\u2605</span>':'')+'<span class="cnt">'+cnt[c]+' خط</span></button>');
r.onclick=function(){S.node=c;S.sel=null;render()};L.appendChild(r)});
d.querySelector('#bd').onclick=function(e){var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
if(S.sel){var m=ch.filter(function(c){return N[c][1].slice(0,4)===S.sel+s})[0];if(m){S.node=m;S.sel=null;render();return}}
var ok=ch.some(function(c){return N[c][1].slice(0,2)===s});S.sel=ok?s:null;render()}}
function lst(d,items,backTo,title,sub){
d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">'+title+'</h2>'+(sub?'<p class="sub">'+sub+'</p>':'')+'<div class="list" id="L"></div>';
d.querySelector('#bk').onclick=backTo;var L=d.querySelector('#L');
items.forEach(function(oi){var o=O[oi];var r=$('<button class="res"><b><span class="eco ltr" style="display:inline-block;background:var(--p3);color:var(--g);border-radius:8px;padding:0 8px;font-size:13px;margin-inline-end:6px">'+o[0]+'</span>'+o[2]+'</b><span>'+esc(o[1])+'</span></button>');
r.onclick=function(){go('play',{node:nodeOf[oi],sel:null})};L.appendChild(r)});return L}
function norm(s){return s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064A')}
function search(d){
d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">بحث</h2><input class="search" id="q" placeholder="مثلاً: صقلي، Najdorf، B90" value="'+esc(S.q)+'"><div class="list" id="L"></div><p class="foot" id="ct"></p>';
d.querySelector('#bk').onclick=function(){go('home',{})};
var q=d.querySelector('#q'),L=d.querySelector('#L'),ct=d.querySelector('#ct');
var idx=O.map(function(o){return norm(o[0]+' '+o[1]+' '+o[2])});
function run(){S.q=q.value;var t=norm(q.value.trim()).split(/\s+/).filter(Boolean);L.innerHTML='';if(!t.length){ct.textContent='اكتب اسم أو كود. في '+O.length+' افتتاح.';return}
var res=[];for(var k=0;k<O.length;k++){var ok=true;for(var j=0;j<t.length;j++)if(idx[k].indexOf(t[j])<0){ok=false;break}if(ok)res.push(k)}
ct.textContent=res.length+' نتيجة'+(res.length>60?' (أول 60)':'');
res.slice(0,60).forEach(function(oi){var o=O[oi];var r=$('<button class="res"><b><span class="eco ltr" style="display:inline-block;background:var(--p3);color:var(--g);border-radius:8px;padding:0 8px;font-size:13px;margin-inline-end:6px">'+o[0]+'</span>'+o[2]+'</b><span>'+esc(o[1])+'</span></button>');r.onclick=function(){go('play',{node:nodeOf[oi],sel:null})};L.appendChild(r)})}
q.oninput=run;run()}
var ECO={A:['A','افتتاحات الجناح وأنظمة غير تقليدية','إنجليزي، ريتي، بيرد، دفاع هولندي، هندي بدون c4... وكل بدايات الأبيض غير e4 وd4 التقليدية'],B:['B','دفاعات 1.e4 غير e5','صقلي، كارو-كان، اسكندنافي، ألخين، بيرك'],C:['C','1.e4 e5 والدفاع الفرنسي','روي لوبيز، إيطالي، اسكتلندي، مناورة الملك، الفرنسي'],D:['D','1.d4 d5 ومناورات الوزير','مناورة الوزير، سلافي، جرونفلد'],E:['E','دفاعات الهندي','هندي ملكي، نيمزو، هندي وزيري، كتالاني']};
function eco(d){
if(!S.eco){d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">فهرس ECO</h2><div class="list" id="L"></div>';d.querySelector('#bk').onclick=function(){go('home',{})};
Object.keys(ECO).forEach(function(k){var n=0;O.forEach(function(o){if(o[0][0]===k)n++});var c=$('<button class="card"><span class="ic ltr">'+k+'</span><span class="ct"><b>'+ECO[k][1]+'</b><span>'+ECO[k][2]+' · '+n+' خط</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go('eco',{eco:k})};d.querySelector('#L').appendChild(c)});return}
var items=[];O.forEach(function(o,k){if(o[0][0]===S.eco)items.push(k)});
lst(d,items,function(){go('eco',{eco:null})},'مجموعة '+S.eco,ECO[S.eco][1])}
function fav(d){var items=FAV.map(function(n){return N[n][3]>=0?N[n][3]:-1});
d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">المفضلة</h2><div class="list" id="L"></div>';d.querySelector('#bk').onclick=function(){go('home',{})};var L=d.querySelector('#L');
if(!FAV.length)L.innerHTML='<p class="sub">لسه مفيش حاجة محفوظة. افتح أي وضع واضغط "احفظ".</p>';
FAV.forEach(function(n){var o=nameAt(n);var r=$('<button class="res"><b>'+(o?'<span class="eco ltr" style="display:inline-block;background:var(--p3);color:var(--g);border-radius:8px;padding:0 8px;font-size:13px;margin-inline-end:6px">'+o[0]+'</span>'+o[2]:'بداية')+'</b><span>'+esc(fmtPath(n))+'</span></button>');r.onclick=function(){go('play',{node:n,sel:null})};L.appendChild(r)})}
function train(d){
var T=S.tr;
if(!T){d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">تدريب</h2><p class="sub">الخصم بيلعب من الكتاب عشوائيًا، وإنت لازم تلعب نقلة من الكتاب. اضغط على القطعة وبعدين المربع.</p><div class="list" id="L"></div>';
d.querySelector('#bk').onclick=function(){go('home',{})};
[['w','\u2654','تدرب كأبيض'],['b','\u265A','تدرب كأسود']].forEach(function(a){var c=$('<button class="card gold"><span class="ic">'+a[1]+'</span><span class="ct"><b>'+a[2]+'</b></span><span class="go">\u2039</span></button>');c.onclick=function(){S.tr={side:a[0],node:0,ok:0,bad:0,msg:'',sel:null,done:false};opp();render()};d.querySelector('#L').appendChild(c)});return}
var i=T.node,ch=N[i][4],nm=nameAt(i),mine=turnOf(i)===T.side;
var hints={to:[],sug:null};ch.forEach(function(c){var u=N[c][1];if(T.sel&&u.slice(0,2)===T.sel)hints.to.push(u.slice(2,4))});
var h='<button class="back" id="bk">\u203A خروج من التدريب</button><div class="board" id="bd">'+boardSVG(i,T.side==='b',T.sel,hints)+'</div>';
h+='<div class="info">'+(nm?'<span class="nm"><span class="eco ltr">'+nm[0]+'</span>'+nm[2]+'</span><span class="en">'+esc(nm[1])+'</span>':'<span class="nm">بداية اللعبة</span>')+
'<span class="turn">'+(T.done?'خلص الخط. نقلات صح: <b class="ok">'+T.ok+'</b>، غلط: <b class="badt">'+T.bad+'</b>':'دورك. نقلات صح: <b class="ok">'+T.ok+'</b> · غلط: <b class="badt">'+T.bad+'</b>')+'</span>'+(T.msg?'<span class="idea">'+T.msg+'</span>':'')+'</div>';
h+='<div class="ctrl">'+(T.done?'':'<button id="hn">تلميح</button>')+'<button id="nw" class="pri">'+(T.done?'خط جديد':'ابدأ من جديد')+'</button></div>';d.innerHTML=h;
d.querySelector('#bk').onclick=function(){S.tr=null;go('home',{})};
d.querySelector('#nw').onclick=function(){S.tr={side:T.side,node:0,ok:T.ok,bad:T.bad,msg:'',sel:null,done:false};opp();render()};
var hn=d.querySelector('#hn');if(hn)hn.onclick=function(){var s=sugOf(i);if(s>0){var u=N[s][1];T.msg='تلميح: النقلة الأكتر تفرعًا هي <b class="gold ltr">'+esc(N[s][0])+'</b>'}render()};
d.querySelector('#bd').onclick=function(e){if(T.done||!mine)return;var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
if(T.sel){var m=ch.filter(function(c){return N[c][1].slice(0,4)===T.sel+s})[0];if(m){T.node=m;T.sel=null;T.ok++;T.msg='';opp();render();return}
var any=ch.some(function(c){return N[c][1].slice(0,2)===s});if(!any){T.bad++;T.msg='النقلة دي مش في الكتاب. جرّب نقلة تانية أو اضغط تلميح.';T.sel=null;render();var b=document.getElementById('bd');if(b){b.classList.add('bad')}return}}
var own=false;var pcs=parse(N[i][2])[s];if(pcs&&((pcs===pcs.toUpperCase())===(T.side==='w')))own=true;T.sel=own?s:null;render()}}
function opp(){var T=S.tr;var i=T.node;
while(true){var ch=N[i][4];if(!ch.length){T.done=true;break}
if(turnOf(i)===T.side)break;
var tot=0;ch.forEach(function(c){tot+=cnt[c]});var r=Math.random()*tot,pick=ch[0];for(var k=0;k<ch.length;k++){r-=cnt[ch[k]];if(r<=0){pick=ch[k];break}}i=pick}
T.node=i;if(!N[i][4].length)T.done=true}
/* ===== STUDY: Stockfish-built variation trees, traps, concepts ===== */
var E=window.E||{},CX=window.CX||[],PLANS=window.PLANS||{},META=window.EMETA||{depth:14,mpv:10};
var famById={};FAMS.w.forEach(function(f){famById['w'+f[0]]=f});FAMS.b.forEach(function(f){famById['b'+f[0]]=f});
function eKey(side,id){return id+'_'+side}
var TC={};/* per tree cache */
function tree(key){
var t=E[key];if(!t)return null;if(TC[key])return TC[key];
var n=t.n,par=new Array(n.length).fill(-1),dep=new Array(n.length).fill(0);
for(var i=0;i<n.length;i++){var ch=n[i][5];for(var k=0;k<ch.length;k++){par[ch[k]]=i;dep[ch[k]]=dep[i]+1}}
var rt=t.r.split(' ')[1]||'w';
var o={key:key,t:t,n:n,par:par,dep:dep,rt:rt,boards:{},sub:{}};TC[key]=o;return o}
function turnAt(T,i){return (T.dep[i]%2==0)?T.rt:(T.rt==='w'?'b':'w')}
function copyB(b){var c={};for(var k in b)c[k]=b[k];return c}
function applyU(b,u){var c=copyB(b),f=u.slice(0,2),t=u.slice(2,4),p=c[f];
if(!p)return c;
if((p==='K'||p==='k')&&Math.abs(f.charCodeAt(0)-t.charCodeAt(0))===2){var r=f[1];if(t[0]==='g'){c['f'+r]=c['h'+r];delete c['h'+r]}else{c['d'+r]=c['a'+r];delete c['a'+r]}}
if((p==='P'||p==='p')&&f[0]!==t[0]&&!c[t])delete c[t[0]+f[1]];
delete c[f];c[t]=p;if(u.length>4){c[t]=(p==='P')?u[4].toUpperCase():u[4].toLowerCase()}
return c}
function boardAt(T,i){if(T.boards[i])return T.boards[i];var b;if(i===0)b=parse(T.t.r.split(' ')[0]);else b=applyU(boardAt(T,T.par[i]),T.n[i][0]);T.boards[i]=b;return b}
function pathSan(T,i){var o=[];while(i>0){o.push(T.n[i][1]);i=T.par[i]}return o.reverse()}
function evW(e,m){if(m||Math.abs(e)>=3000)return (e>0?'مات للأبيض':'مات للأسود');var v=(e/100).toFixed(2);return '<bdi dir="ltr">'+(e>0?'+':'')+v+'</bdi>'}
function evPhrase(e,m){if(m||Math.abs(e)>=3000)return e>0?'مات للأبيض':'مات للأسود';var a=Math.abs(e);if(a<25)return 'متعادل تقريبًا';var who=e>0?'للأبيض':'للأسود';if(a<80)return 'أفضلية بسيطة '+who;if(a<200)return 'أفضلية واضحة '+who;if(a<500)return 'أفضلية كبيرة '+who;return 'كسبان '+who}
function lossLbl(l){if(l<=8)return['الأفضل','top'];if(l<=30)return['جيدة','good'];if(l<=60)return['مقبولة','ok'];return['أضعف','weak']}
function pawns(c){return (c/100).toFixed(1)}
function drawB(b,last,flip,sel,to,W,sug){
var s='<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">';
var DK=W?'#3d6591':'#2c6b43',LT=W?'#c9d7e8':'#aecdb7';
for(var r=0;r<8;r++)for(var f=0;f<8;f++){var file=flip?7-f:f,rank=flip?r:7-r,name=sq(file,rank),dark=(file+rank)%2==0,x=f*10,y=r*10;
s+='<rect data-s="'+name+'" x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(dark?DK:LT)+'"/>';
if(last&&last.indexOf(name)>=0)s+='<rect x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(W?'#8cc4ee':'#46c06a')+'" opacity=".45" pointer-events="none"/>';
if(sug&&(sug[0]==name||sug[1]==name))s+='<rect x="'+(x+.6)+'" y="'+(y+.6)+'" width="8.8" height="8.8" fill="none" stroke="'+(W?'#ffffff':'#e6b84a')+'" stroke-width="1.2" pointer-events="none"/>';
if(sel===name)s+='<rect x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(W?'#ffffff':'#e6b84a')+'" opacity=".5" pointer-events="none"/>';
if(to&&to.indexOf(name)>=0)s+='<circle cx="'+(x+5)+'" cy="'+(y+5)+'" r="1.7" fill="#04140a" opacity=".5" pointer-events="none"/>';
var p=b[name];if(p){var w=p===p.toUpperCase();s+='<text class="pc" x="'+(x+5)+'" y="'+(y+8)+'" font-size="9" text-anchor="middle" fill="'+(w?'#ffffff':'#0a0a0a')+'" stroke="'+(w?'#0a0a0a':'#d6efdc')+'" stroke-width=".6" style="paint-order:stroke">'+PC[p.toUpperCase()]+'\uFE0E</text>'}
if(f==0)s+='<text x="'+(x+.7)+'" y="'+(y+3)+'" font-size="2.6" fill="'+(dark?LT:DK)+'" pointer-events="none">'+(flip?r+1:8-r)+'</text>';
if(r==7)s+='<text x="'+(x+9.3)+'" y="'+(y+9.3)+'" font-size="2.6" text-anchor="end" fill="'+(dark?LT:DK)+'" pointer-events="none">'+'abcdefgh'[file]+'</text>'}
return s+'</svg>'}
function moveNo(T,i){/* label like 5.Nf3 or 5...Nc6 for node i */
var ply=T.dep[i];var rootPly=T.t.p||0;var tot=rootPly+ply;var white=(tot%2==1);var num=Math.floor((tot+1)/2);return num+(white?'.':'...')}
function fmtSeq(sans,ply0){var o=[];for(var k=0;k<sans.length;k++){var p=ply0+k,n=Math.floor(p/2)+1;if(p%2==0)o.push(n+'.'+sans[k]);else o.push((k==0?n+'...':'')+sans[k])}return o.join(' ')}
function subTraps(T,i){/* traps in subtree of i (including node i itself): [{node,tr}] */
if(T.sub[i])return T.sub[i];var out=[];(function rec(j){var tr=T.n[j][6];for(var k=0;k<tr.length;k++)out.push({node:j,tr:tr[k]});var ch=T.n[j][5];for(var q=0;q<ch.length;q++)rec(ch[q])})(i);
out.sort(function(a,b){return (T.dep[a.node]-T.dep[b.node])||(b.tr[2]-a.tr[2])});T.sub[i]=out;return out}
function trapText(T,node,tr){
var mover=turnAt(T,node),by=tr[6];
var u=tr[0],s=tr[1],loss=tr[2],pv=tr[3],e=tr[4],mat=tr[5];
var seq=pv?pv.split(' ').slice(0,5).join(' '):'';
var h='';
if(by==='o'){h+='<b>فخ ليك تنصبه:</b> لو الخصم لعب <span class="ltr"><b>'+esc(s)+'</b></span> (نقلة بتبان سليمة في الحسبة السريعة) المحرك بيقيّم الموقف بعدها <b>'+evPhrase(e)+'</b> ('+evW(e)+').'}
else{h+='<b>فخ تتجنبه:</b> نقلة <span class="ltr"><b>'+esc(s)+'</b></span> بتبان سليمة في الحسبة السريعة لكن المحرك بيقيّم الموقف بعدها <b>'+evPhrase(e)+'</b> ('+evW(e)+') يعني بتخسر حوالي '+pawns(loss)+' بيدق.'}
if(mat<=-2)h+=' الخسارة المادية في الخط ~'+Math.abs(mat)+' نقاط.';
if(seq)h+='<br><span class="ltr" style="direction:ltr">'+esc(seq)+'</span> <span class="sub2">(الرد الأقوى بعد '+esc(s)+')</span>';
return h}
/* ---------- STUDY VIEW ---------- */
function bestRank(T,i){/* sorted children for display */
var ch=T.n[i][5].slice();ch.sort(function(a,b){return T.n[a][3]-T.n[b][3]});return ch}
function stIni(side,id,node){var T=tree(eKey(side,id));return {side:side,id:id,node:node||0,sel:null,train:false,tmsg:'',tok:0,tbad:0,pend:null}}
function study(d){
var X=S.st,T=tree(eKey(X.side,X.id)),f=famById[X.side+X.id];
if(!T){d.innerHTML='<button class="back" id="bk">\u203A رجوع</button><p class="sub">مفيش شجرة محرك للافتتاح ده.</p>';d.querySelector('#bk').onclick=function(){go('list',{})};return}
var i=X.node,b=boardAt(T,i),flip=X.side==='b',W=X.side==='w',myTurn=turnAt(T,i)===X.side,ch=bestRank(T,i),nd=T.n[i];
var last=i?[nd[0].slice(0,2),nd[0].slice(2,4)]:[];
var h='<button class="back" id="bk">\u203A رجوع لقايمة الافتتاحات</button>';
h+='<h2 class="h" style="margin:6px 0 4px">'+f[1]+'</h2><div class="en2 ltr">'+esc(f[2])+'</div>';
h+='<div class="vbadge">فحص ستوكفيش '+META.ver+' \u00B7 عمق '+META.depth+' \u00B7 '+META.mpv+' خطوط تحليل لكل موقف</div>';
var hints=null,to=[];if(X.sel){ch.forEach(function(c){var u=T.n[c][0];if(u.slice(0,2)===X.sel)to.push(u.slice(2,4))})}
var sugU=null;if(!X.train&&myTurn&&ch.length){var u0=T.n[ch[0]][0];sugU=[u0.slice(0,2),u0.slice(2,4)]}
h+='<div class="board" id="bd">'+drawB(b,last,flip,X.sel,to,W,sugU)+'</div>';
/* eval + status */
var pth=pathSan(T,i),pre=(T.t.pre||'');
h+='<div class="info"><span class="nm">'+(i?esc(nd[1])+' <span class="ev">'+evW(nd[2],nd[4])+'</span>':'الموقف الأساسي للافتتاح')+'</span>';
h+='<span class="en">'+(i?'':'')+'</span>';
h+='<span class="turn">تقييم المحرك: <b class="gold">'+evPhrase(nd[2],nd[4])+'</b> ('+evW(nd[2],nd[4])+')</span>';
if(i){var lb=lossLbl(nd[3]);h+='<span class="idea">النقلة '+esc(nd[1])+' عند ستوكفيش: <b>'+lb[0]+'</b>'+(nd[3]>8?' (أقل من الأفضل بـ '+pawns(nd[3])+' بيدق)':'')+'.</span>'}
h+='<span class="turn">'+(ch.length?(myTurn?'دورك: '+(X.train?'العب نقلتك على الرقعة':'النقلات اللي بيرشحها المحرك'):'دور الخصم: الردود المعقولة'):(nd[8]?'الشجرة وقفت هنا (حد العمق المفحوص).':'نهاية الخط.'))+'</span></div>';
h+='<div class="path" id="pt"><button data-n="0" class="'+(i===0?'cur':'')+'">الأساس</button>';
var chain=[];var q=i;while(q>0){chain.push(q);q=T.par[q]}chain.reverse();
chain.forEach(function(n){h+='<span class="mn">'+moveNo(T,n)+'</span><button data-n="'+n+'" class="'+(n===i?'cur':'')+'">'+esc(T.n[n][1])+'</button>'});h+='</div>';
h+='<div class="ctrl"><button id="u"'+(i?'':' disabled')+'>\u2039 نقلة للخلف</button><button id="tg" class="'+(X.train?'pri':'')+'">'+(X.train?'وضع التدريب: شغّال':'وضع التدريب')+'</button><button id="rs"'+(i?'':' disabled')+'>من الأول</button></div>';
if(X.tmsg)h+='<div class="tmsg">'+X.tmsg+'</div>';
/* traps for this variation */
var tr=subTraps(T,i),here=nd[6];
h+='<h2 class="h" style="font-size:18px;margin:16px 0 8px">\u26A0 الأفخاخ في الخط ده</h2>';
if(!tr.length){h+='<div class="trap none">ستوكفيش ما لقاش فخ واضح هنا لحد العمق اللي اتفحص. يعني مفيش نقلة بتبان سليمة في الحسبة السريعة وبتخسّر ≥ '+pawns(META.trap)+' بيدق في الشجرة دي. ده مش معناه إن الخط مفيهوش أي فخ أبدًا، معناه إن المحرك ما رصدش.</div>'}
else{
if(here.length){here.forEach(function(t){h+='<div class="trap'+(t[6]==='u'?' warn2':'')+'">'+trapText(T,i,t)+'</div>'})}
var rest=tr.filter(function(x){return x.node!==i});
if(rest.length){h+='<p class="sub" style="font-size:13.5px;margin:6px 0">أفخاخ أعمق في نفس الخط ('+rest.length+'):</p>';
rest.slice(0,6).forEach(function(x,k){var sp=pathSan(T,x.node).slice(i?pathSan(T,i).length:0);var lab=fmtSeq(sp,(T.t.p||0)+T.dep[i]);
h+='<button class="trap lnk" data-jn="'+x.node+'"><span class="ltr">'+esc(lab)+'</span><br>'+(x.tr[6]==='o'?'فخ بتنصبه: ':'فخ تتجنبه: ')+'<span class="ltr"><b>'+esc(x.tr[1])+'</b></span> ('+evW(x.tr[4])+') \u203A</button>'});
if(rest.length>6)h+='<p class="sub" style="font-size:13px">وفي '+(rest.length-6)+' فخ تاني في الشجرة تحت.</p>'}}
/* children */
var showList=ch.length&&!(X.train&&myTurn);
if(showList){h+='<h2 class="h" style="font-size:18px;margin:16px 0 8px">'+(myTurn?'نقلاتك (ستوكفيش)':'كل ردود الخصم المعقولة ('+ch.length+')')+'</h2><div class="list" id="ml"></div>';}
else if(ch.length&&X.train&&myTurn){h+='<p class="sub">فكّر وعلّم نقلتك على الرقعة. المحرك هيقولك لو النقلة مش من اللي بيرشحها.</p><div class="ctrl"><button id="hint">تلميح</button></div>'}
if(nd[7]&&nd[7].length&&!(X.train&&myTurn)){h+='<details class="bad"><summary>ردود ضعيفة المحرك مش بيرشحها ('+nd[7].length+')</summary>';nd[7].forEach(function(x){h+='<div class="badmv"><span class="ltr"><b>'+esc(x[1])+'</b></span> بتخسر حوالي '+pawns(x[2])+' بيدق</div>'});h+='</details>'}
/* plans */
var mlh='';(function(){var j=0,sq=[],g=0;while(g++<14){var c0=T.n[j][5];if(!c0.length)break;var pick=c0[0];if(turnAt(T,j)!==X.side){/* opponent: most likely = best */}j=pick;sq.push(T.n[j][1])}
if(sq.length>=4)mlh='<p><b>خط المحرك لحد الميدل جيم</b> (أفضل نقلة للطرفين، '+sq.length+' نقلة): <span class="ltr" dir="ltr"><b>'+esc(fmtSeq(sq,0))+'</b></span><br>التقييم في آخره: '+evW(T.n[j][2],T.n[j][4])+' ('+evPhrase(T.n[j][2],T.n[j][4])+'). ده فحص ستوكفيش بعمق '+META.depth+'.</p>'})();
var pl=PLANS[X.id];if(pl){h+='<details class="plan"'+(i===0?' open':'')+'><summary>\u265E أفكار وخطط الميدل جيم في الافتتاح ده</summary>'+pl.map(function(x){return '<p>'+x+'</p>'}).join('')+'<p class="sub2">الخطط دي شرح مدرب عام، مش مخرجات محرك.</p></details>'}
h+='<p class="foot">كل الأرقام من Stockfish '+META.ver+' بعمق '+META.depth+'، النقلات "المعقولة" = اللي بتخسر أقل من '+pawns(META.thr)+' بيدق عن الأفضل (حد أقصى '+META.omax+' ردود). التقييم بالبيدق من وجهة نظر الأبيض. التحليل بعمق محدود مش مضمون في كل تفصيلة.</p>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('list',{})};
d.querySelector('#u').onclick=function(){S.st.node=T.par[i];S.st.sel=null;S.st.tmsg='';render()};
d.querySelector('#rs').onclick=function(){S.st.node=0;S.st.sel=null;S.st.tmsg='';render()};
d.querySelector('#tg').onclick=function(){S.st.train=!S.st.train;S.st.tmsg='';S.st.sel=null;if(S.st.train)stAuto(T);render()};
d.querySelectorAll('#pt button').forEach(function(bt){bt.onclick=function(){S.st.node=+bt.dataset.n;S.st.sel=null;S.st.tmsg='';render()}});
d.querySelectorAll('[data-jn]').forEach(function(bt){bt.onclick=function(){S.st.node=+bt.dataset.jn;S.st.sel=null;S.st.tmsg='';render()}});
var hb=d.querySelector('#hint');if(hb)hb.onclick=function(){var u=T.n[ch[0]][0];S.st.tmsg='تلميح: حرّك القطعة اللي على '+u.slice(0,2)+'.';render()};
var L=d.querySelector('#ml');
if(L)ch.forEach(function(c,k){var n=T.n[c],lb=lossLbl(n[3]),trc=subTraps(T,c).length;
var r=$('<button class="mv'+(k===0&&myTurn?' sug':'')+'"><span class="san">'+esc(n[1])+'</span><span class="d"><b>'+lb[0]+' \u00B7 '+evW(n[2],n[4])+'</b><span>'+(n[3]>8?'أقل من الأفضل بـ '+pawns(n[3]):'مساوية للأفضل')+(trc?' \u00B7 \u26A0 '+trc+' فخ تحتها':'')+'</span></span>'+(k===0&&myTurn?'<span class="star">\u2605</span>':'')+(n[8]?'<span class="cnt">متفرعة</span>':'')+'</button>');
r.onclick=function(){S.st.node=c;S.st.sel=null;S.st.tmsg='';if(S.st.train)stAuto(T);render()};L.appendChild(r)});
d.querySelector('#bd').onclick=function(e){
var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
if(!(X.train&&myTurn)){if(X.sel){var m=ch.filter(function(c){return T.n[c][0].slice(0,4)===X.sel+s})[0];if(m){S.st.node=m;S.st.sel=null;if(S.st.train)stAuto(T);render();return}}
var ok=ch.some(function(c){return T.n[c][0].slice(0,2)===s});S.st.sel=ok?s:null;render();return}
if(X.sel){var m2=ch.filter(function(c){return T.n[c][0].slice(0,4)===X.sel+s})[0];
if(m2){var n2=T.n[m2];S.st.node=m2;S.st.sel=null;S.st.tok++;S.st.tmsg='صح: '+esc(n2[1])+' ('+lossLbl(n2[3])[0]+' عند المحرك).';stAuto(T);render();return}
var mine=b[s]&&((b[s]===b[s].toUpperCase())===(X.side==='w'));if(!mine){S.st.tbad++;S.st.tmsg='النقلة دي مش من اللي بيرشحها المحرك في الشجرة. جرّب تاني أو اضغط تلميح.';S.st.sel=null;render();var bb=document.getElementById('bd');if(bb)bb.classList.add('bad');return}}
var own=b[s]&&((b[s]===b[s].toUpperCase())===(X.side==='w'));S.st.sel=own?s:null;render()}}
function stAuto(T){/* in train mode: opponent auto-plays weighted by quality until my turn */
var X=S.st,g=0;while(g++<4){var i=X.node,ch=T.n[i][5];if(!ch.length)break;if(turnAt(T,i)===X.side)break;
var w=ch.map(function(c){return Math.exp(-T.n[c][3]/35)}),tot=w.reduce(function(a,b){return a+b},0),r=Math.random()*tot,pick=ch[0];
for(var k=0;k<ch.length;k++){r-=w[k];if(r<=0){pick=ch[k];break}}
X.node=pick;X.tmsg=(X.tmsg?X.tmsg+' ':'')+'الخصم لعب '+esc(T.n[pick][1])+'.'}}
/* ---------- ALL TRAPS VIEW ---------- */
function allTraps(){var out=[];Object.keys(E).forEach(function(k){var T=tree(k);if(!T)return;var id=k.split('_')[0],side=k.split('_')[1];T.n.forEach(function(n,i){n[6].forEach(function(t){out.push({k:k,id:id,side:side,node:i,tr:t,T:T})})})});out.sort(function(a,b){return b.tr[2]-a.tr[2]});return out}
function trapsView(d){
var all=allTraps(),mode=S.tm||'o',list=all.filter(function(x){return x.tr[6]===mode});
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">الأفخاخ اللي لقاها المحرك</h2>'+
'<p class="sub">فخ = نقلة بتبان سليمة في التحليل السريع (بعمق 6 المحرك شايفها من أحسن 5 نقلات وفرقها عن الأفضل ≤ 0.8 بيدق، وفي فحص إضافي لأول 40 موقف للخصم في كل شجرة: أحسن 8 نقلات وفرقها ≤ 1.2 بيدق) بس لما يفحصها بعمق '+META.depth+' بتخسّر صاحبها ≥ '+pawns(META.trap)+' بيدق (الفحص الإضافي ≥ 2.0). الأفخاخ قليلة لأن الافتتاحات الأساسية سليمة، وده طبيعي: لو الشجرة مفيهاش فخ هتلاقي ده مكتوب صراحة. اتفحصوا من '+Object.keys(E).length+' شجرة افتتاح.</p>'+
'<div class="tabs"><button data-m="o" class="'+(mode==='o'?'on':'')+'">بتنصبها للخصم ('+all.filter(function(x){return x.tr[6]==='o'}).length+')</button><button data-m="u" class="'+(mode==='u'?'on':'')+'">بتتجنبها ('+all.filter(function(x){return x.tr[6]==='u'}).length+')</button></div><div class="list" id="L"></div>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('home',{})};
d.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){S.tm=b.dataset.m;render()}});
var L=d.querySelector('#L');
list.slice(0,150).forEach(function(x){var f=famById[x.side+x.id];var full=f[3].split(' ').concat(pathSan(x.T,x.node));var st=Math.max(0,full.length-10);
var r=$('<button class="trap lnk"><b>'+f[1]+'</b> <span class="sub2">('+(x.side==='w'?'أبيض':'أسود')+')</span><br><span class="ltr">'+esc(fmtSeq(full.slice(st),st))+'</span><br>'+(x.tr[6]==='o'?'الفخ: ':'تحذير: ')+'<span class="ltr"><b>'+esc(x.tr[1])+'</b></span> \u00B7 '+evW(x.tr[4])+' \u203A</button>');
r.onclick=function(){S.st=stIni(x.side,x.id,x.node);go('study',{})};L.appendChild(r)});
if(list.length>150)L.appendChild($('<p class="sub">معروض أقوى 150 فخ. الباقي بتلاقيه جوه شجرة كل افتتاح.</p>'))}
/* ---------- CONCEPTS ---------- */
function conceptsView(d){
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">المفاهيم والأفكار</h2><p class="sub">أهم الأفكار التكتيكية والموضعية. كل مثال موضع حقيقي ستوكفيش اتأكد إن الحل هو الأفضل (والتقييم مكتوب). فيه أمثلة معلّمة "شرح فقط" لأنها خطط مش حسابات.</p><div class="list" id="L"></div>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('home',{})};var L=d.querySelector('#L');
CX.forEach(function(c,k){var r=$('<button class="card"><span class="ic">'+c.ic+'</span><span class="ct"><b>'+c.t+'</b><span>'+c.sub+(c.v?' \u00B7 \u2713 محقّق':' \u00B7 شرح فقط')+'</span></span><span class="go">\u2039</span></button>');
r.onclick=function(){S.cx=k;S.cs=0;go('concept',{})};L.appendChild(r)})}
function conceptView(d){
var c=CX[S.cx],step=S.cs||0;
var h='<button class="back" id="bk">\u203A رجوع للمفاهيم</button><h2 class="h">'+c.ic+' '+c.t+'</h2><p class="sub" style="color:var(--ink3)">'+c.x+'</p>';
if(c.fen){var b=parse(c.fen),turn=c.fen.split(' ')[1]||'w',W=turn==='w',last=[];
var sol=c.sol||[];for(var k=0;k<step&&k<sol.length;k++){var u=sol[k][0];b=applyU(b,u);last=[u.slice(0,2),u.slice(2,4)]}
h+='<div class="board">'+drawB(b,last,turn==='b',null,null,W,null)+'</div>';
h+='<div class="info"><span class="turn">'+(step===0?(c.v?'الدور على '+(W?'الأبيض':'الأسود')+'. شوف الحل الأول وبعدين اضغط "الحل".':'الموضع'):'')+'</span>';
if(step>0&&sol[step-1])h+='<span class="idea">'+(sol[step-1][1]||'')+'</span>';
if(c.v)h+='<span class="en" style="direction:rtl;text-align:start">فحص المحرك: '+c.ev+'</span>';
h+='</div>';
if(sol.length)h+='<div class="ctrl"><button id="pv"'+(step?'':' disabled')+'>\u2039 رجوع</button><button id="nx" class="pri"'+(step<sol.length?'':' disabled')+'>'+(step===0?'الحل':'النقلة التالية')+'</button><button id="rs">من الأول</button></div>'}
if(c.pts)h+='<ul class="mt">'+c.pts.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('concepts',{})};
var nx=d.querySelector('#nx');if(nx)nx.onclick=function(){S.cs=(S.cs||0)+1;render()};
var pv=d.querySelector('#pv');if(pv)pv.onclick=function(){S.cs=Math.max(0,(S.cs||0)-1);render()};
var rs=d.querySelector('#rs');if(rs)rs.onclick=function(){S.cs=0;render()}}


var EG=window.EG||[];
function endgamesView(d){
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">نهايات الأدوار (Endgames)</h2><p class="sub">أهم النهايات اللي لازم تعرفها. كل موضع ستوكفيش (عمق 24) قيّمه واتأكدت إن النتيجة المكتوبة (كسب أو تعادل) صح. وفيه مواضع جربتها وطلعت مش مظبوطة عند المحرك فشلتها من القايمة بدل ما أعرضها.</p><div class="list" id="L"></div>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('home',{})};var L=d.querySelector('#L');
EG.forEach(function(c,k){var r=$('<button class="card"><span class="ic">'+c.ic+'</span><span class="ct"><b>'+c.t+'</b><span>'+c.sub+(c.v?' \u00B7 \u2713 محقّق':' \u00B7 شرح فقط')+'</span></span><span class="go">\u2039</span></button>');
r.onclick=function(){S.cx=k;S.cs=0;go('endgame',{})};L.appendChild(r)})}
function endgameView(d){
var c=EG[S.cx],step=S.cs||0;
var h='<button class="back" id="bk">\u203A رجوع للنهايات</button><h2 class="h">'+c.ic+' '+c.t+'</h2><p class="sub" style="color:var(--ink3)">'+c.x+'</p>';
if(c.fen){var b=parse(c.fen),turn=c.fen.split(' ')[1]||'w',W=turn==='w',last=[];
var sol=c.sol||[];for(var k=0;k<step&&k<sol.length;k++){var u=sol[k][0];b=applyU(b,u);last=[u.slice(0,2),u.slice(2,4)]}
h+='<div class="board">'+drawB(b,last,turn==='b',null,null,W,null)+'</div>';
h+='<div class="info"><span class="turn">'+(step===0?(c.v?'الدور على '+(W?'الأبيض':'الأسود')+'. شوف الحل الأول وبعدين اضغط "الحل".':'الموضع'):'')+'</span>';
if(step>0&&sol[step-1])h+='<span class="idea">'+(sol[step-1][1]||'')+'</span>';
if(c.v)h+='<span class="en" style="direction:rtl;text-align:start">فحص المحرك: '+c.ev+'</span>';
h+='</div>';
if(sol.length)h+='<div class="ctrl"><button id="pv"'+(step?'':' disabled')+'>\u2039 رجوع</button><button id="nx" class="pri"'+(step<sol.length?'':' disabled')+'>'+(step===0?'الحل':'النقلة التالية')+'</button><button id="rs">من الأول</button></div>'}
if(c.pts)h+='<ul class="mt">'+c.pts.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('endgames',{})};
var nx=d.querySelector('#nx');if(nx)nx.onclick=function(){S.cs=(S.cs||0)+1;render()};
var pv=d.querySelector('#pv');if(pv)pv.onclick=function(){S.cs=Math.max(0,(S.cs||0)-1);render()};
var rs=d.querySelector('#rs');if(rs)rs.onclick=function(){S.cs=0;render()}}


function scheduleView(d){
var W=[['الأسبوع 1-2','الأساسيات','يوميًا 30 دقيقة: 10 ألغاز سهلة (مات وشوكة)، افتتاح واحد من الاقتراحات بتاعتك (اتعلم أول 6 نقلات والأفخاخ)، وافحص كل لعبة بتلعبها بعد ما تخلص.'],['الأسبوع 3-4','التكتيكات','يوميًا 40 دقيقة: 15 لغز، افتتاحين، ونهاية واحدة (مات بالملكة والرخ). اقرأ مفهوم واحد في اليوم (تثبيت، شوكة، سيخ، إزاحة).'],['الأسبوع 5-6','الميدل جيم والخطط','يوميًا 45 دقيقة: ألغاز + خطط الميدل جيم لافتتاحك + نهايات الرخ (لوسينا وفيليدور).'],['الأسبوع 7-8','تثبيت الأداء','العب 3 ألعاب طويلة في الأسبوع (15+10 أو أطول) وحلل كل لعبة: فين أول غلطة؟ وراجع الأفخاخ في افتتاحاتك.']];
var D=[['السبت','ألعاب طويلة + تحليل'],['الأحد','ألغاز + مفهوم تكتيكي'],['الاتنين','افتتاح جديد من شجرة المحرك'],['التلات','ألغاز + نهاية'],['الأربع','لعبة طويلة + تحليل'],['الخميس','مراجعة أخطاءك وأفخاخ افتتاحاتك'],['الجمعة','راحة أو لعب خفيف']];
var h='<button class="back" id="bk">\u203A رجوع</button><h2 class="h">جدول تدريب لزيادة الإيلو</h2><p class="sub">ده خطة تدريب مني (شرح مدرب عام)، <b>مش مخرجات محرك</b> ومش بتضمن رقم إيلو معين. فكرتها: تكتيك يوميًا + افتتاحين تتقنهم + نهايات أساسية + تحليل ألعابك. اللي بيرفع الإيلو فعلًا هو تحليل غلطاتك.</p>';
W.forEach(function(w){h+='<div class="info"><span class="turn"><b>'+w[0]+' \u00B7 '+w[1]+'</b></span><span class="idea">'+w[2]+'</span></div>'});
h+='<h2 class="h" style="font-size:17px;margin:14px 0 8px">توزيع الأسبوع</h2><div class="list">';
D.forEach(function(x){h+='<div class="card" style="cursor:default"><span class="ct"><b>'+x[0]+'</b><span>'+x[1]+'</span></span></div>'});
h+='</div><h2 class="h" style="font-size:17px;margin:14px 0 8px">روابط سريعة</h2><div class="list" id="L"></div><p class="foot">خلّي بالك: الأرقام (كام لغز، كام دقيقة) اقتراح قابل للتعديل حسب وقتك.</p>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go(S.side?'list':'home',{})};var L=d.querySelector('#L');
[['\u265F\uFE0E','خانة الألغاز','puzzles'],['\u2699','المفاهيم والتكتيكات','concepts'],['\u265F\uFE0E','نهايات الأدوار','endgames'],['\u26A0','أفخاخ الافتتاحات','traps']].forEach(function(a){var r=$('<button class="card"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b></span><span class="go">\u2039</span></button>');r.onclick=function(){go(a[2],{})};L.appendChild(r)})}

/* ---------- PUZZLES ---------- */
var PZ=window.PUZ||[];
function pzDone(){try{return JSON.parse(localStorage.getItem('pz_done')||'{}')}catch(e){return {}}}
function pzMark(k){try{var d=pzDone();d[k]=1;localStorage.setItem('pz_done',JSON.stringify(d))}catch(e){}}
function pzKey(z){return z.f.split(' ').slice(0,2).join(' ')+z.s[0]}
function pzList(){var f=S.pf||'';return PZ.map(function(z,i){return i}).filter(function(i){return !f||PZ[i].t===f})}
function puzzlesView(d){
var done=pzDone(),th={};PZ.forEach(function(z){th[z.t]=(th[z.t]||0)+1});
var nd=PZ.filter(function(z){return done[pzKey(z)]}).length;
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">خانة الألغاز</h2><p class="sub">'+PZ.length+' لغز. كل لغز موضع حقيقي: الحل الصح هو النقلة الوحيدة اللي بتكسّب، وستوكفيش (عمق '+(window.PUZMETA?PUZMETA.depth:16)+') اتأكد إنها أحسن من أي نقلة تانية بفرق '+pawns(window.PUZMETA?PUZMETA.gap:150)+' بيدق على الأقل. اللغز بييجي من أفخاخ الشجرة (الخصم غلط وإنت لازم تعاقبه) ومن أمثلة المفاهيم. وقت التحليل ثابت العمق مش وقت، وده مش بيضمن كل تفصيلة بعد النقلة الأولى (الاستمرار من المحرك بعد النقلة الأولى للعرض بس).</p>';
h+='<p class="sub">حليت <b>'+nd+'</b> من '+PZ.length+'.</p><div class="chips" id="th"><button class="chip'+(S.pf?'':' on')+'" data-t="">الكل</button>';
Object.keys(th).forEach(function(t){h+='<button class="chip'+(S.pf===t?' on':'')+'" data-t="'+esc(t)+'">'+esc(t)+' ('+th[t]+')</button>'});
h+='</div><div class="list" id="L"></div>';
d.innerHTML=h;d.querySelector('#bk').onclick=function(){go('home',{})};
d.querySelectorAll('#th button').forEach(function(b){b.onclick=function(){S.pf=b.dataset.t;render()}});
var L=d.querySelector('#L');pzList().forEach(function(i,k){var z=PZ[i];
var r=$('<button class="card"><span class="ic">'+(done[pzKey(z)]?'\u2713':'\u265F\uFE0E')+'</span><span class="ct"><b>لغز '+(k+1)+' \u00B7 '+esc(z.t)+'</b><span>'+esc(z.src)+' \u00B7 دور '+(z.w?'الأبيض':'الأسود')+'</span></span><span class="go">\u2039</span></button>');
r.onclick=function(){S.pi=i;S.pm=null;go('puzzle',{})};L.appendChild(r)})}
function puzzleView(d){
var i=S.pi||0,z=PZ[i];if(!z){go('puzzles',{});return}
if(!S.pm||S.pm.i!==i)S.pm={i:i,step:0,sel:null,msg:'',bad:0,solved:false,hint:false,shown:false};
var M=S.pm,b=parse(z.f.split(' ')[0]),last=[];
for(var k=0;k<M.step;k++){var u=z.s[k];b=applyU(b,u);last=[u.slice(0,2),u.slice(2,4)]}
var W=z.w,flip=!W,sug=null;
if(M.hint&&M.step===0)sug=[z.s[0].slice(0,2),z.s[0].slice(2,4)];
var lst=pzList(),pos=lst.indexOf(i);
var h='<button class="back" id="bk">\u203A رجوع للألغاز</button><h2 class="h">لغز '+(pos+1)+' من '+lst.length+' \u00B7 '+esc(z.t)+'</h2><p class="sub">'+esc(z.src)+'</p>';
h+='<div class="board'+(M.bad?'':'')+'" id="bd">'+drawB(b,last,flip,M.sel,null,W,sug)+'</div>';
h+='<div class="info"><span class="turn">'+(M.step===0?'دور '+(W?'الأبيض':'الأسود')+': لاقي النقلة اللي بتكسّب':(M.solved?'\u2713 صح!':''))+'</span>'+(M.msg?'<span class="idea">'+M.msg+'</span>':'')+'</div>';
h+='<div class="ctrl">';
if(M.step===0)h+='<button id="hn">تلميح</button><button id="sh">اعرض الحل</button>';
else if(M.step<z.s.length)h+='<button id="nx" class="pri">كمّل الاستمرار</button>';
else h+='<button id="nx" disabled>انتهى الخط</button>';
h+='<button id="rs">من الأول</button></div>';
if(M.step>0){h+='<p class="sub">الخط عند المحرك: <b dir="ltr">'+esc(fmtSeq(z.n,(z.f.split(' ')[1]==='b'?1:0)))+'</b></p><p class="foot">فحص المحرك: التقييم بعد النقلة الصح '+(Math.abs(z.e)>=29000?'مات':'<bdi dir="ltr">+'+(z.e/100).toFixed(2)+'</bdi> للي ماسك الدور')+'، وأقرب نقلة تانية أضعف منها بحوالي '+(z.g>=9999?'(الباقي كلها خسارة)':pawns(z.g)+' بيدق')+'.</p>'}
h+='<div class="ctrl"><button id="pv"'+(pos>0?'':' disabled')+'>\u2039 اللغز اللي قبله</button><button id="nxp"'+(pos<lst.length-1?'':' disabled')+'>اللغز اللي بعده \u203A</button></div>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('puzzles',{})};
var $b=function(s){return d.querySelector(s)};
if($b('#hn'))$b('#hn').onclick=function(){M.hint=true;M.msg='تلميح: حرّك القطعة اللي على '+z.s[0].slice(0,2)+'.';render()};
if($b('#sh'))$b('#sh').onclick=function(){M.step=1;M.shown=true;M.solved=true;M.msg='الحل: <b dir="ltr">'+esc(z.n[0])+'</b>';render()};
if($b('#nx'))$b('#nx').onclick=function(){if(M.step<z.s.length){M.step++;M.msg=''}render()};
$b('#rs').onclick=function(){S.pm=null;render()};
$b('#pv').onclick=function(){if(pos>0){S.pi=lst[pos-1];S.pm=null;render()}};
$b('#nxp').onclick=function(){if(pos<lst.length-1){S.pi=lst[pos+1];S.pm=null;render()}};
$b('#bd').onclick=function(e){if(M.step>0)return;var t=e.target.closest('[data-s]');if(!t)return;var s=t.getAttribute('data-s');
var p=b[s],mine=p&&((p===p.toUpperCase())===W);
if(M.sel&&!(mine&&s!==M.sel)){var u=M.sel+s;
if(u===z.s[0].slice(0,4)){M.step=1;M.sel=null;M.solved=true;M.msg='\u2713 صح! النقلة <b dir="ltr">'+esc(z.n[0])+'</b>.';if(!M.shown)pzMark(pzKey(z));render();return}
M.bad++;M.sel=null;M.msg='مش دي. جرّب تاني'+(M.bad>=2?' أو اضغط تلميح':'')+'.';render();var bb=document.getElementById('bd');if(bb)bb.classList.add('bad');return}
M.sel=mine?s:null;render()}}

window.__back=function(){if(S.v==='home'&&CFG.hub&&S.hubAll){S.hubAll=0;go('home',{});return true}if(S.v==='home')return false;if(CFG.hub&&S.v==='eol'){var xx=EOBY[S.eo],pp=xx&&EOBY[xx.p];if(!pp||pp===EOROOT){S.hubAll=0;go('home',{})}else{S.eo=pp.o;go('eol',{})}return true}if(CFG.hub&&S.v==='study'){S.hubAll=0;go('home',{});return true}if(S.v==='study'){go('list',{});return true}if(S.v==='concept'){go('concepts',{});return true}if(S.v==='puzzle'){go('puzzles',{});return true}if(S.v==='tact'){go('tactmenu',{});return true}if(S.v==='tactmenu'){go('home',{});return true}if(S.v==='endgame'){go('endgames',{});return true}if(S.v==='endgames'||S.v==='schedule'){go(S.side?'list':'home',{});return true}if(S.v==='puzzles'){go('home',{});return true}if(S.v==='concepts'||S.v==='traps'){go('home',{});return true}if(S.v==='play'){go('list',{});return true}if(S.v==='train'&&S.tr){S.tr=null;render();return true}if(S.v==='eco'&&S.eco){go('eco',{eco:null});return true}go('home',{});return true};
var m=/^#(play|list|train|search|eco|fav)\/?(w|b)?\/?(\d+)?/.exec(location.hash);if(m){S.v=m[1];if(m[2])S.side=m[2];if(m[3])S.node=+m[3];if(m[1]==='train'&&m[2]){S.tr={side:m[2],node:0,ok:0,bad:0,msg:'',sel:null,done:false};opp()}}
var hs=/^#study\/(w|b)\/(\w+)\/?(\d+)?/.exec(location.hash);if(hs){S.st=stIni(hs[1],hs[2],+(hs[3]||0));S.v='study';S.side=hs[1]}
var he=/^#eol\/(-?\d+)/.exec(location.hash);if(he){S.eo=+he[1];S.v='eol'}
var hc=/^#concept\/(\d+)\/?(\d+)?/.exec(location.hash);if(hc){S.cx=+hc[1];S.cs=+(hc[2]||0);S.v='concept'}
if(location.hash==='#concepts')S.v='concepts';if(location.hash==='#puzzles')S.v='puzzles';if(location.hash==='#endgames')S.v='endgames';if(location.hash==='#schedule')S.v='schedule';var he=/^#endgame\/(\d+)\/?(\d+)?/.exec(location.hash);if(he){S.cx=+he[1];S.cs=+(he[2]||0);S.v='endgame'}var hp=/^#puzzle\/(\d+)/.exec(location.hash);if(hp){S.pi=+hp[1];S.v='puzzle'}if(location.hash==='#traps')S.v='traps';if(location.hash==='#tactics')S.v='tactmenu';var ht=/^#tact\/(\d+)/.exec(location.hash);if(ht){S.xi=+ht[1];S.v='tact'}
render()})();
