/* animated chess board: sliding pieces, highlights, arrows, drag + tap */
window.NBoard=(function(){
var F='abcdefgh';
function s2i(s){return (s.charCodeAt(0)-97)+((s.charCodeAt(1)-49)<<3)}
function i2s(i){return F[i&7]+((i>>3)+1)}
function parseF(fen){
  var rows=String(fen||'').split(' ')[0].split('/'),b={};
  for(var r=0;r<8;r++){var f=0;for(var k=0;k<rows[r].length;k++){var c=rows[r][k];
    if(c>='1'&&c<='8')f+=+c;else{b[F[f]+(8-r)]=c;f++}}}
  return b;
}
function pcEl(p){
  var d=document.createElement('div');
  d.className='nb-p '+(p===p.toUpperCase()?'w':'b');
  d.innerHTML=window.PIECES.use(p);
  return d;
}
function Inst(el){
  this.el=el;
  el.classList.add('nb');
  if(!el.querySelector('.nb-in')){
    var r=document.createElement('div');r.className='nb-in';
    this.sq=document.createElement('div');this.sq.className='nb-sq';
    this.hl=document.createElement('div');this.hl.className='nb-hl';
    this.pc=document.createElement('div');this.pc.className='nb-pc';
    this.ar=document.createElementNS('http://www.w3.org/2000/svg','svg');
    this.ar.setAttribute('class','nb-ar');this.ar.setAttribute('viewBox','0 0 8 8');
    r.appendChild(this.sq);r.appendChild(this.hl);r.appendChild(this.pc);r.appendChild(this.ar);
    el.appendChild(r);
    this.in=r;
  } else {
    this.in=el.querySelector('.nb-in');
    this.sq=this.in.querySelector('.nb-sq');this.hl=this.in.querySelector('.nb-hl');
    this.pc=this.in.querySelector('.nb-pc');this.ar=this.in.querySelector('.nb-ar');
  }
  this.els={};this.board=null;this.or=null;this.fen=null;this.sel=null;this.noAnim=null;
  this.bind();
}
Inst.prototype.cell=function(nm){
  var i=s2i(nm),f=i&7,r=i>>3;
  var vf=this.or==='b'?7-f:f, vr=this.or==='b'?r:7-r;
  return [vf,vr];
};
Inst.prototype.buildSq=function(){
  var h='',o=this.or;
  for(var row=0;row<8;row++)for(var col=0;col<8;col++){
    var file=o==='b'?7-col:col, rank=o==='b'?row:7-row;
    var nm=F[file]+(rank+1), dark=((file+rank)%2===0);
    var lab='';
    if(row===7)lab+='<i class="cf">'+F[file]+'</i>';
    if(col===0)lab+='<i class="cr">'+(rank+1)+'</i>';
    h+='<div class="nb-s '+(dark?'d':'l')+'" data-s="'+nm+'">'+lab+'</div>';
  }
  this.sq.innerHTML=h;
};
Inst.prototype.setPos=function(el,nm,anim){
  var c=this.cell(nm);
  if(!anim)el.style.transition='none';
  el.style.transform='translate('+(c[0]*100)+'%,'+(c[1]*100)+'%)';
  el.dataset.s=nm;
  if(!anim){void el.offsetWidth;el.style.transition=''}
};
Inst.prototype.clear=function(){
  while(this.pc.firstChild)this.pc.removeChild(this.pc.firstChild);
  this.els={};
};
Inst.prototype.snap=function(b){
  this.clear();
  for(var nm in b){
    var el=pcEl(b[nm]);
    this.setPos(el,nm,false);
    this.pc.appendChild(el);this.els[nm]=el;
  }
  this.board=b;
};
Inst.prototype.slide=function(next,mv){
  var from=mv.slice(0,2),to=mv.slice(2,4);
  var el=this.els[from];
  if(!el){this.snap(next);return}
  var moving=this.board[from];
  var capSq=to;
  if(moving&&moving.toUpperCase()==='P'&&!this.board[to]&&from.charAt(0)!==to.charAt(0))capSq=to.charAt(0)+from.charAt(1);
  var capEl=this.els[capSq];
  if(capEl&&capEl!==el){
    capEl.classList.add('gone');
    var dead=capEl;
    setTimeout(function(){if(dead.parentNode)dead.parentNode.removeChild(dead)},210);
  }
  delete this.els[capSq];delete this.els[from];
  this.els[to]=el;
  if(el.parentNode===this.pc)this.pc.appendChild(el);
  var self=this;
  requestAnimationFrame(function(){requestAnimationFrame(function(){self.setPos(el,to,true)})});
  if(moving&&moving.toUpperCase()==='K'&&Math.abs(to.charCodeAt(0)-from.charCodeAt(0))===2){
    var rf=to.charAt(0)==='g'?'h':'a', rt=to.charAt(0)==='g'?'f':'d';
    var rel=this.els[rf+from.charAt(1)];
    if(rel){delete this.els[rf+from.charAt(1)];this.els[rt+from.charAt(1)]=rel;this.setPos(rel,rt+from.charAt(1),true)}
  }
  var np=next[to];
  if(np&&moving&&np.toUpperCase()!==moving.toUpperCase()){
    setTimeout(function(){el.innerHTML=window.PIECES.use(np);el.className='nb-p '+(np===np.toUpperCase()?'w':'b')},160);
  }
  this.board=next;
};
Inst.prototype.update=function(sp){
  sp=sp||{};
  var or=sp.or||'w';
  if(or!==this.or){this.or=or;this.buildSq();this.board=null}
  var theme=sp.theme||'b';
  this.el.className='board nb t-'+theme+(sp.extra||'');
  var fen=sp.fen||window.CHESS.START, next=parseF(fen);
  var anim=sp.animate!==false&&sp.mv&&sp.mv!==this.noAnim;
  if(!this.board){this.snap(next)}
  else if(fen!==this.fen){
    if(anim&&this.board[sp.mv.slice(0,2)]&&(sp.mv.length>=4))this.slide(next,sp.mv);
    else this.snap(next);
  } else if(sp.mv&&sp.mv!==this.fen){} 
  this.fen=fen;this.noAnim=null;
  if(!this.board)this.board=next;
  this.decorate(sp);
};
Inst.prototype.decorate=function(sp){
  var h='',self=this;
  function cell(nm,cls){
    var c=self.cell(nm);
    return '<div class="'+cls+'" style="left:'+(c[0]*12.5)+'%;top:'+(c[1]*12.5)+'%"></div>';
  }
  var lm=sp.last?String(sp.last).replace(/[^a-h1-8]/g,'').match(/.{2}/g):null;
  if(lm)lm.forEach(function(sq){if(sq&&sq.length===2)h+=cell(sq,'lm')});
  if(sp.check&&sp.check.length===2)h+=cell(sp.check,'chk');
  if(sp.sel&&sp.sel.length===2)h+=cell(sp.sel,'sel');
  (sp.dots||[]).forEach(function(sq){h+=cell(sq,self.board[sq]?'ring':'dot')});
  this.hl.innerHTML=h;
  var a='';
  (sp.arrows||[]).forEach(function(ar){
    var f=self.cell(ar.f),t=self.cell(ar.t);
    var x1=f[0]+.5,y1=f[1]+.5,x2=t[0]+.5,y2=t[1]+.5;
    var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1;
    var ex=x2-dx/len*.32,ey=y2-dy/len*.32;
    var c=ar.c||'rgba(230,184,74,.85)';
    a+='<line x1="'+x1+'" y1="'+y1+'" x2="'+ex+'" y2="'+ey+'" stroke="'+c+'" stroke-width=".17" stroke-linecap="round"/>';
    a+='<polygon points="'+[x2+','+y2,(ex-dy/len*.16)+','+(ey+dx/len*.16),(ex+dy/len*.16)+','+(ey-dx/len*.16)].join(' ')+'" fill="'+c+'"/>';
  });
  this.ar.innerHTML=a;
};
Inst.prototype.hit=function(cx,cy){
  var r=this.el.getBoundingClientRect();
  var fw=r.width/8,fh=r.height/8;
  var col=Math.floor((cx-r.left)/fw),row=Math.floor((cy-r.top)/fh);
  if(col<0||col>7||row<0||row>7)return null;
  var file=this.or==='b'?7-col:col,rank=this.or==='b'?row:7-row;
  return F[file]+(rank+1);
};
Inst.prototype.bind=function(){
  var self=this,ds=null;
  function down(ev){
    if(!self.sp||!self.sp.interactive)return;
    var sq=self.hit(ev.clientX,ev.clientY);if(!sq)return;
    self.sp.onDown&&self.sp.onDown(sq,ev);
    ds={from:sq,x0:ev.clientX,y0:ev.clientY,moved:false,el:self.els[sq],targets:(self.sp.getMoves?self.sp.getMoves(sq):[])||[]};
    if(!ds.targets.length)ds=null;
  }
  function move(ev){
    if(!ds)return;
    var dx=ev.clientX-ds.x0,dy=ev.clientY-ds.y0;
    if(!ds.moved&&Math.abs(dx)+Math.abs(dy)>9){
      ds.moved=true;
      if(ds.el){ds.el.classList.add('lift');ds.el.style.transition='none';if(ds.el.parentNode===self.pc)self.pc.appendChild(ds.el)}
    }
    if(ds.moved&&ds.el){
      var c=self.cell(ds.from);
      ds.el.style.transform='translate('+(c[0]*100)+'%,'+(c[1]*100)+'%) translate('+dx+'px,'+dy+'px)';
      ev.preventDefault();
    }
  }
  function up(ev){
    if(!ds)return;
    var st=ds;ds=null;
    if(!st.moved)return;
    if(st.el){st.el.classList.remove('lift');st.el.style.transition='';st.el.style.transform=''}
    var to=self.hit(ev.clientX,ev.clientY);
    if(to&&to!==st.from&&st.targets.some(function(t){return t.sq===to})){
      self.noAnim=st.from+to;
      self.sp.onMove&&self.sp.onMove(st.from,to);
    } else {
      self.setPos(st.el,st.from,true);
    }
  }
  this.el.addEventListener('pointerdown',down);
  this.el.addEventListener('pointermove',move,{passive:false});
  this.el.addEventListener('pointerup',up);
  this.el.addEventListener('pointercancel',up);
};
function mount(el,sp){
  var nb=el._nb||(el._nb=new Inst(el));
  nb.sp=sp||nb.sp;
  nb.update(sp);
  return nb;
}
return {mount:mount};
})();
