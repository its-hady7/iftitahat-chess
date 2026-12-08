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
['er','الإنجليزي (ردّ الأسود e5)','English: Reversed Sicilian','c4 e5'],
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
function render(){var th=(S.v==='play'?S.side:(S.v==='train'&&S.tr?S.tr.side:'h'));document.body.className=th==='w'?'tw':(th==='h'?'th':'');var mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=th==='w'?'#050a14':(th==='h'?'#000000':'#04140a');root.innerHTML='';var d=$('<div class="shell"></div>');root.appendChild(d);
({home:home,list:list,play:play,search:search,eco:eco,train:train,fav:fav})[S.v](d)}
function hero(){return '<div class="hero"><div class="logo">\u265E\uFE0E</div><h1>كتاب الافتتاحات</h1><p>كل افتتاحات الشطرنج للأبيض والأسود، بالعربي، وبتشتغل من غير نت.</p></div>'}
function home(d){
d.innerHTML=hero()+'<div class="stats"><div><b>'+O.length+'</b><span>افتتاح وتفرّع</span></div><div><b>'+(N.length-1)+'</b><span>وضع على الرقعة</span></div><div><b>5</b><span>مجموعات ECO</span></div></div>'+
'<h2 class="h">ابدأ</h2><div class="list" id="L"></div>'+
'<div class="warn">مهم: الافتتاحات والتفرعات مأخوذة من قاعدة مفتوحة لأسماء الافتتاحات (lichess chess-openings، رخصة CC0)، وكل نقلة اتراجعت إنها قانونية بالبرنامج. لكن مش مفحوصة بمحرك شطرنج، والتمييز بـ ★ معناه "الأكثر تفرّعًا في القاعدة" مش "الأقوى". الأسماء العربية مترجمة آليًا في الغالب والاسم الإنجليزي الأصلي ظاهر تحتها.</div>';
var L=d.querySelector('#L');
[['\u2654','العب كأبيض','كل بدايات الأبيض ثم الردود المحتملة من الأسود','w','play'],['\u265A','العب كأسود','اختار رد الأبيض اللي عايز تواجهه وشوف دفاعاتك','b','play']].forEach(function(a){
var c=$('<button class="card gold"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b><span>'+a[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go('list',{side:a[3],node:0,sel:null})};L.appendChild(c)});
[['\u2315','ابحث باسم الافتتاح','بالعربي أو الإنجليزي أو كود ECO زي B90','search'],['\u265F','تدريب','العب الافتتاحات من الكتاب ضد حركات عشوائية','train'],['\u2630','فهرس ECO','A إلى E: كل المجموعات','eco'],['\u2605','المفضلة',FAV.length+' افتتاح محفوظ','fav']].forEach(function(a){
var c=$('<button class="card"><span class="ic">'+a[0]+'</span><span class="ct"><b>'+a[1]+'</b><span>'+a[2]+'</span></span><span class="go">\u2039</span></button>');c.onclick=function(){go(a[3],{q:'',eco:null,tr:null})};L.appendChild(c)});
d.appendChild($('<p class="foot">البيانات: lichess-org/chess-openings (CC0). التطبيق مستقل ومجاني.</p>'))}

function list(d){
var side=S.side,F=FAMS[side],done=F.filter(function(f){return isDone(side,f[0])}).length,pct=Math.round(done*100/F.length);
var h='<button class="back" id="bk">\u203A رجوع للرئيسية</button><h2 class="h">'+(side==='w'?'افتتاحاتك كأبيض':'دفاعاتك كأسود')+'</h2>'+
'<div class="info"><span class="turn">التقدم: <b class="gold">'+done+' / '+F.length+'</b> مكتمل</span><div class="bar"><div style="width:'+pct+'%"></div></div></div>'+
'<h2 class="h" style="font-size:17px;margin:14px 0 8px">\u2605 5 مقترحات ليك</h2><p class="sub" style="font-size:13px">اختياري أنا (مناسبة للتعلم وسهلة تبدأ بيها) مش ترتيب محرك.</p><div class="list" id="sg"></div>'+
'<h2 class="h" style="font-size:17px;margin:18px 0 8px">كل الافتتاحات الرئيسية</h2><div class="list" id="al"></div>'+
'<button class="card" id="all"><span class="ic">\u265F</span><span class="ct"><b>استعرض كل ال'+O.length+' افتتاح</b><span>من أول نقلة على الرقعة</span></span><span class="go">\u2039</span></button>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('home',{})};
d.querySelector('#all').onclick=function(){go('play',{node:0,sel:null})};
F.forEach(function(f){var dn=isDone(side,f[0]);var box=d.querySelector(f[4]?'#sg':'#al');
var r=$('<div class="fam'+(f[4]?' sug':'')+(dn?' dn':'')+'"><button class="fo"><span class="ct"><b>'+(f[4]?'\u2605 ':'')+f[1]+'</b><span class="ltr" style="direction:ltr;text-align:left">'+esc(f[2])+' \u00B7 '+f[3].split(' ').map(function(m,k){return (k%2==0?(k/2+1)+'.':'')+m}).join(' ')+'</span><span>'+cnt[f.node]+' خط في الكتاب</span></span></button><button class="ck">'+(dn?'\u2713 مكتمل':'\u25CB علّم مكتمل')+'</button></div>');
r.querySelector('.fo').onclick=function(){go('play',{node:f.node,sel:null})};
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
h+='<p class="foot">\u2605 والإطار الذهبي = أكتر نقلة ليها تفرعات في القاعدة (مش تقييم محرك).</p>';
d.innerHTML=h;
d.querySelector('#bk').onclick=function(){go('list',{})};
d.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){S.side=b.dataset.s;S.sel=null;render()}});
d.querySelectorAll('#pt button').forEach(function(b){b.onclick=function(){S.node=+b.dataset.n;S.sel=null;render()}});
d.querySelector('#u').onclick=function(){S.node=par[i];S.sel=null;render()};
d.querySelector('#rs').onclick=function(){S.node=0;S.sel=null;render()};
var dnb=d.querySelector('#dn');if(dnb)dnb.onclick=function(){toggleDone(side,fm[0]);render()};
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
window.__back=function(){if(S.v==='home')return false;if(S.v==='play'){go('list',{});return true}if(S.v==='train'&&S.tr){S.tr=null;render();return true}if(S.v==='eco'&&S.eco){go('eco',{eco:null});return true}go('home',{});return true};
var m=/^#(play|list|train|search|eco|fav)\/?(w|b)?\/?(\d+)?/.exec(location.hash);if(m){S.v=m[1];if(m[2])S.side=m[2];if(m[3])S.node=+m[3];if(m[1]==='train'&&m[2]){S.tr={side:m[2],node:0,ok:0,bad:0,msg:'',sel:null,done:false};opp()}}
render()})();
