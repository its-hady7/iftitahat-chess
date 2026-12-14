/* v3 app shell: chess.com-style home, free board, puzzle trainer */
(function(){
var CFG=window.APPCFG||{};
function A(){return window.APP}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function nb(el,spec){return window.NBoard.mount(el,spec)}
function C(){return window.CHESS}
function shell(d,h){
  var old=d.querySelector('#bd');
  d.innerHTML=h;
  var ph=d.querySelector('#bd');
  if(old&&ph&&ph!==old){ph.parentNode.replaceChild(old,ph);return old}
  return ph;
}
function ico(p){return '<span class="ti">'+window.PIECES.use(p)+'</span>'}
function TXL(){return A().TXL}

/* ---------- storage ---------- */
function txGet(){return A().txGet()}
function txPut(o){return A().txPut(o)}
function txKey(z){return A().txKey(z)}
function x3(){try{var o=JSON.parse(localStorage.getItem('x3s')||'{}');o.n=o.n||0;o.best=o.best||0;return o}catch(e){return {n:0,best:0}}}
function x3s(o){try{localStorage.setItem('x3s',JSON.stringify(o))}catch(e){}}

/* ---------- demo game on the home board ---------- */
var DEMO_SANS=['e4','e5','Nf3','d6','d4','Bg4','dxe5','Bxf3','Qxf3','dxe5','Bc4','Nf6','Qb3','Qe7','Nc3','c6','Bg5','b5','Nxb5','cxb5','Bxb5+','Nbd7','O-O-O','Rd8','Rxd7','Rxd7','Rd1','Qe6','Bxd7+','Nxd7','Qb8+','Nxb8','Rd8#'];
var DEMO=null,DTIM=null,DIDX=0;
function demoBuild(){
  if(DEMO)return DEMO;
  var p=C().parse(C().START),fens=[C().fen(p)],mvs=[],sans=[];
  for(var k=0;k<DEMO_SANS.length;k++){
    var m=C().fromSAN(p,DEMO_SANS[k]);
    if(!m)break;
    sans.push(C().san(p,m));
    p=C().make(p,m);
    fens.push(C().fen(p));mvs.push(C().uci(m));
  }
  DEMO={fens:fens,mvs:mvs,sans:sans};
  return DEMO;
}
function stopDemo(){if(DTIM){clearInterval(DTIM);DTIM=null}}
function startDemo(){
  stopDemo();
  var b=document.getElementById('hero');if(!b)return;
  var D=demoBuild();
  if(DIDX>=D.fens.length)DIDX=1;
  function paint(){
    var i=DIDX;
    nb(b,{fen:D.fens[i],or:'w',theme:'b',mv:i>0?D.mvs[i-1]:null,last:i>0?D.mvs[i-1]:null,animate:i>0});
    var c=document.getElementById('heroc');
    if(c){
      var s='',half=Math.ceil(i/2);
      for(var k=Math.max(0,half-3);k<half;k++){
        s+='<bdi dir="ltr">'+(k+1)+'.'+D.sans[2*k]+(D.sans[2*k+1]?' '+D.sans[2*k+1]:'')+'</bdi> ';
      }
      c.innerHTML='<span class="pl-n">مورفي · أوبرا باريس ١٨٥٨</span><span class="pl-mv" dir="ltr">'+s+'</span>';
    }
  }
  paint();
  DTIM=setInterval(function(){DIDX++;if(DIDX>=D.fens.length){DIDX=0}if(DIDX===0)DIDX=1;paint()},1200);
}

/* ---------- home ---------- */
function appHome(d){
  var o=txGet(),st=x3();
  var h='';
  h+='<div class="top"><div class="ttl">'+esc(CFG.title||'الشطرنج')+'</div>'+
     '<span class="chip2">سلسلة <b>'+st.n+'</b></span><span class="chip2">تقييم <b>'+o.elo+'</b></span></div>';
  h+='<div class="heroWrap"><div class="board" id="hero"></div></div>';
  h+='<div class="pl" id="heroc"></div>';
  h+='<div class="grid2" style="margin-top:14px">'+
     '<button class="tile pri" id="t1">'+ico('N')+'<b>العب</b><span>رقعة حرة، حرّك القطع بالقوانين</span></button>'+
     '<button class="tile" id="t2">'+ico('Q')+'<b>الألغاز</b><span>'+ (window.PUZ2?window.PUZ2.length:0) +' لغز بمستواك</span></button>'+
     '<button class="tile" id="t3">'+ico('R')+'<b>الافتتاحات</b><span>الشجرة الكاملة بتاعتك</span></button>'+
     '<button class="tile" id="t4">'+ico('B')+'<b>تعلّم</b><span>مفاهيم ومصطلحات</span></button>'+
     '</div>';
  var dz=window.PUZ2?window.PUZ2[new Date().getDate()%window.PUZ2.length]:null;
  if(dz){
    h+='<div class="card gold" id="td" style="margin-top:12px">'+ico('Q')+'<span class="ct"><b>لغز اليوم · تقييم '+dz.r+'</b><span>'+esc(dz.t)+'</span></span><span class="go">‹</span></div>';
  }
  h+='<p class="foot">الحركة بقوانين الشطرنج الكاملة على الجهاز (كش، مات، تبييت، ترقية). الألغاز من قاعدة Lichess المفتوحة (CC0).<br>القطع: مجموعة <b>Cburnett</b> — رخصة CC BY-SA 3.0، ونسختنا المعدّلة منها (الألوان) تحت نفس الرخصة. <a href="https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces" target="_blank" rel="noopener">المصدر على ويكيميديا كومنز</a>.</p>';
  d.innerHTML=h;
  d.querySelector('#t1').onclick=function(){A().go('p2',{})};
  d.querySelector('#t2').onclick=function(){A().go('tactmenu',{})};
  d.querySelector('#t3').onclick=function(){A().go('old',{})};
  d.querySelector('#t4').onclick=function(){A().go('concepts',{})};
  var td=d.querySelector('#td');if(td)td.onclick=function(){var i=window.PUZ2.indexOf(dz);A().go('tact',{xi:i})};
  startDemo();
}

/* ---------- free board ---------- */
function p2state(){
  var S=A().S;
  if(!S.p2)S.p2={moves:[],sel:null,flip:false};
  return S.p2;
}
function p2pos(st){var p=C().parse(C().START);for(var i=0;i<st.moves.length;i++)p=C().make(p,st.moves[i]);return p}
function appPlay(d){
  var st=p2state();
  function draw(){
    var pos=p2pos(st);
    var lastM=st.moves.length?st.moves[st.moves.length-1]:null;
    var lm=lastM?C().uci(lastM).slice(0,4):null;
    var stt=C().status(pos);
    var h='';
    h+='<div class="top"><button class="back" id="bk">› رجوع</button><div class="ttl">رقعة حرة</div><span class="chip2">'+(stt==='check'?'كش!':(stt==='checkmate'?'مات':(stt==='stalemate'?'تعادل':'شغّال')))+'</span></div>';
    h+='<div class="pl"><span class="av">♚</span><b>الأسود</b><span>يلعب من فوق</span></div>';
    h+='<div class="board" id="bd"></div>';
    h+='<div class="pl"><span class="av">♔</span><b>الأبيض</b><span>يلعب من تحت</span></div>';
    h+='<div class="mvline" id="mvline"></div>';
    h+='<div class="ctrl"><button id="un">↶ تراجع</button><button id="rs">من الأول</button><button id="fl">اقلب الرقعة</button></div>';
    shell(d,h);
    d.querySelector('#bk').onclick=function(){A().go('home',{})};
    d.querySelector('#un').onclick=function(){if(st.moves.length){st.moves.pop();st.sel=null;draw()}};
    d.querySelector('#rs').onclick=function(){st.moves=[];st.sel=null;draw()};
    d.querySelector('#fl').onclick=function(){st.flip=!st.flip;draw()};
    var ml=d.querySelector('#mvline');
    var s='';
    for(var k=0;k<st.moves.length;k+=2){
      s+='<bdi dir="ltr">'+(k/2+1)+'.'+C().san(p2pos({moves:st.moves.slice(0,k)}),st.moves[k])+(st.moves[k+1]?' '+C().san(p2pos({moves:st.moves.slice(0,k+1)}),st.moves[k+1]):'')+'</bdi> ';
    }
    ml.innerHTML=s||'<span class="pl-n">لسه مفيش نقلات</span>';
    nb(d.querySelector('#bd'),{
      fen:C().fen(pos),or:st.flip?'b':'w',theme:'b',mv:lm,last:lm,check:stt==='check'||stt==='checkmate'?C().i2s(kingSq(pos,pos.t)):null,
      sel:st.sel,interactive:true,
      getMoves:function(sq){return C().movesFrom(pos,sq).map(function(m){return {sq:C().i2s(m.to)}})},
      onDown:function(sq){
        if(stt==='checkmate'||stt==='stalemate')return;
        if(st.sel&&sq!==st.sel){
          var m=C().findMove(pos,st.sel,sq);
          if(m){st.moves.push(m);st.sel=null;draw();return}
        }
        var p=C().at(pos,sq);
        st.sel=(p&&C().clr(p)===pos.t&&C().movesFrom(pos,sq).length)?sq:null;
        draw();
      },
      onMove:function(f,t){
        var m=C().findMove(pos,f,t);
        if(m){st.moves.push(m);st.sel=null;draw()}
      }
    });
  }
  draw();
}
function kingSq(pos,c){for(var i=0;i<64;i++){var p=pos.b[i];if(p&&p.toUpperCase()==='K'&&C().clr(p)===c)return i}return 0}

/* ---------- puzzle hub ---------- */
function appTactMenu(d){
  var o=txGet(),st=x3(),TX=window.PUZ2||[];
  var th={},solved=0;
  TX.forEach(function(z){th[z.k]=th[z.k]||[z.t,0,0];th[z.k][1]++;if(o.done[txKey(z)]){th[z.k][2]++;solved++}});
  var h='';
  h+='<div class="top"><button class="back" id="bk">› رجوع</button><div class="ttl">الألغاز</div></div>';
  h+='<div class="stats"><div><b>'+o.elo+'</b><span>تقييمك</span></div><div><b>'+st.n+'</b><span>سلسلة</span></div><div><b>'+solved+'</b><span>من '+TX.length+'</span></div></div>';
  h+='<button class="bigbtn" id="go">كمّل التدريب ‹</button>';
  h+='<div class="bar"><div style="width:'+Math.round(solved*100/Math.max(1,TX.length))+'%"></div></div>';
  h+='<h2 class="h">بالموضوع</h2><div class="themegrid" id="tg"></div>';
  h+='<p class="foot">الألغاز من قاعدة Lichess (CC0). أول نقلة في كل لغز اتأكدت بستوكفيش (عمق ١٢)؛ باقي الخط مش متأكد بنفس الشكل. التقييم تقدير محلي على الجهاز، مش حساب على سيرفر.</p>';
  h+='<button class="card" id="tr" style="margin-top:10px"><span class="ic">⚠</span><span class="ct"><b>ألغاز الأفخاخ من شجرتك</b><span>من تحليل ستوكفيش لافتتاحاتك</span></span><span class="go">‹</span></button>';
  d.innerHTML=h;
  d.querySelector('#bk').onclick=function(){A().go('home',{})};
  d.querySelector('#go').onclick=function(){startNext('')};
  d.querySelector('#tr').onclick=function(){A().go('puzzles',{})};
  var g=d.querySelector('#tg');
  Object.keys(th).forEach(function(k){
    var t=th[k],b=mk('button','tg');
    b.innerHTML='<b>'+esc(t[0])+'</b><span><bdi dir="ltr">'+t[2]+' / '+t[1]+'</bdi></span><div class="bar2"><i style="width:'+Math.round(t[2]*100/t[1])+'%"></i></div>';
    b.onclick=function(){startNext(k)};
    g.appendChild(b);
  });
  function startNext(k){
    var oo=txGet(),lst=[];
    TX.forEach(function(z,i){if(k&&z.k!==k)return;if(!oo.done[txKey(z)])lst.push(i)});
    if(!lst.length){lst=[];TX.forEach(function(z,i){if(!k||z.k===k)lst.push(i)});if(!lst.length)return}
    lst.sort(function(a,b){return Math.abs(TX[a].r-oo.elo)-Math.abs(TX[b].r-oo.elo)});
    A().go('tact',{xi:lst[0]});
  }
}

/* ---------- puzzle solver ---------- */
function appTact(d){
  var A1=A(),S=A1.S,TX=window.PUZ2||[],i=S.xi||0,z=TX[i];
  if(!z){A1.go('tactmenu',{});return}
  var start=C().parse(z.f),sol=[];
  var p=start;
  for(var k=0;k<z.s.length;k++){
    var u=z.s[k],m=C().findMove(p,u.slice(0,2),u.slice(2,4));
    if(!m&&z.n&&z.n[k])m=C().fromSAN(p,z.n[k]);
    if(!m)break;
    sol.push(m);p=C().make(p,m);
  }
  var M={pos:start,sol:sol,step:0,sel:null,state:'play',msg:'',fail:false,hint:0,last:null,delta:0,lock:false};
  var elo0=txGet().elo;
  var flip=(start.t==='b');
  var root=d;

  function statusLine(){
    var who=start.t==='w'?'الأبيض':'الأسود';
    if(M.state==='solved')return '✓ حليت اللغز';
    if(M.state==='shown')return 'الحل: '+esc((z.n||[]).join(' '));
    return 'دور '+who+' — اكشف أقوى نقلة';
  }
  function draw(){
    var lm=M.last?M.last.slice(0,4):null;
    var pos=M.pos;
    var stt=C().status(pos);
    var h='';
    h+='<div class="top"><button class="back" id="bk">› رجوع</button><div class="ttl">لغز '+(i+1)+'</div><span class="chip2">تقييم <b>'+(elo0+(M.delta||0))+'</b></span><span class="chip2">سلسلة <b>'+x3().n+'</b></span></div>';
    h+='<div class="pl"><span class="av">'+(start.t==='w'?'♚':'♔')+'</span><b>الخصم</b><span>تقييم '+z.r+'</span></div>';
    h+='<div class="board" id="bd"></div>';
    h+='<div class="pl"><span class="av">'+(start.t==='w'?'♔':'♚')+'</span><b>إنت</b><span>'+(start.t==='w'?'الأبيض':'الأسود')+'</span></div>';
    h+='<div class="fb'+(M.state==='solved'?' ok':(M.state==='no'?' no':''))+'" id="fb">'+statusLine()+'</div>';
    h+='<div class="ctrl">';
    if(M.state==='solved'){
      h+='<button id="nx" class="pri">اللغز اللي بعده ›</button>';
    } else {
      h+='<button id="hn">تلميح</button><button id="sh">الحل</button>';
    }
    h+='<button id="rs">من الأول</button></div>';
    h+='<div class="mvline">'+esc(z.t)+' · '+(TXL()[z.l]||'')+' · '+(M.sol.length?Math.ceil(M.sol.length/2):1)+' نقلات</div>';
    shell(root,h);
    root.querySelector('#bk').onclick=function(){A1.go('tactmenu',{})};
    root.querySelector('#rs').onclick=function(){M.pos=start;M.step=0;M.sel=null;M.state='play';M.msg='';M.last=null;draw()};
    if(root.querySelector('#nx'))root.querySelector('#nx').onclick=function(){nextPuzzle()};
    if(root.querySelector('#hn'))root.querySelector('#hn').onclick=function(){
      M.hint++;
      if(M.hint===1){M.msg='حرّك القطعة اللي على '+C().i2s(M.sol[M.step].from);M.hintSq=C().i2s(M.sol[M.step].from)}
      else {M.arrow={f:C().i2s(M.sol[M.step].from),t:C().i2s(M.sol[M.step].to)}}
      draw();
    };
    if(root.querySelector('#sh'))root.querySelector('#sh').onclick=function(){
      M.state='shown';M.pos=start;
      for(var k=0;k<M.sol.length;k++)M.pos=C().make(M.pos,M.sol[k]);
      M.last=M.sol.length?C().uci(M.sol[M.sol.length-1]):null;
      M.sel=null;draw();
    };
    var checkSq=(stt==='check'||stt==='checkmate')?C().i2s(kingSq(pos,pos.t)):null;
    nb(root.querySelector('#bd'),{
      fen:C().fen(pos),or:flip?'b':'w',theme:start.t==='w'?'b':'b',
      mv:M.last,last:lm,sel:M.sel,check:checkSq,
      dots:M.sel?C().movesFrom(pos,M.sel).map(function(m){return C().i2s(m.to)}):[],
      arrows:M.arrow?[M.arrow]:[],
      interactive:M.state==='play'&&!M.lock,
      getMoves:function(sq){return C().movesFrom(pos,sq).map(function(m){return {sq:C().i2s(m.to)}})},
      onDown:function(sq){tap(sq)},
      onMove:function(f,t){tryMove(f,t)}
    });
  }
  function tap(sq){
    if(M.state!=='play'||M.lock)return;
    if(M.sel&&sq!==M.sel){if(C().findMove(M.pos,M.sel,sq)){tryMove(M.sel,sq);return}}
    var pc=C().at(M.pos,sq);
    var ok=pc&&C().clr(pc)===M.pos.t&&C().movesFrom(M.pos,sq).length;
    M.sel=ok?sq:null;M.arrow=null;draw();
  }
  function tryMove(f,t){
    if(M.state!=='play'||M.lock)return;
    var m=C().findMove(M.pos,f,t);
    if(!m)return;
    var want=M.sol[M.step];
    if(want&&m.from===want.from&&m.to===want.to&&(m.flags.charAt(0)==='p'?m.flags===want.flags:true)){
      M.pos=C().make(M.pos,m);M.step++;M.sel=null;M.last=C().uci(m);M.arrow=null;
      if(M.step>=M.sol.length){solve()}
      else{M.lock=true;draw();setTimeout(function(){if(!document.getElementById('bd'))return;M.pos=C().make(M.pos,M.sol[M.step]);M.last=C().uci(M.sol[M.step]);M.step++;M.lock=false;if(M.step>=M.sol.length)solve();else draw()},420)}
    } else {
      M.state='no';M.fail=true;M.sel=null;M.msg='مش دي';draw();
      setTimeout(function(){if(M.state==='no'){M.state='play';M.msg='';if(document.getElementById('bd'))draw()}},1100);
    }
  }
  function solve(){
    M.state='solved';
    var o=txGet();
    if(!M.fail){o.done[txKey(z)]=1;txPut(o);var before=o.elo;var after=A1.txElo(z,true);M.delta=after-before;var s=x3();s.n++;if(s.n>s.best)s.best=s.n;x3s(s)}
    else {var s2=x3();s2.n=0;x3s(s2)}
    draw();
  }
  function nextPuzzle(){
    var o=txGet(),lst=[];
    TX.forEach(function(zz,k){if(!o.done[txKey(zz)])lst.push(k)});
    if(!lst.length){A1.go('tactmenu',{});return}
    lst.sort(function(a,b){return Math.abs(TX[a].r-o.elo)-Math.abs(TX[b].r-o.elo)});
    A1.go('tact',{xi:lst[0]});
  }
  draw();
}

window.appHome=appHome;
window.appPlay=appPlay;
window.appTactMenu=appTactMenu;
window.appTact=appTact;
window.appStopDemo=stopDemo;
window.appBack=function(v){
  if(v==='p2'||v==='tactmenu'||v==='old'){A().go('home',{});return true}
  if(v==='tact'){A().go('tactmenu',{});return true}
  return false;
};
})();
