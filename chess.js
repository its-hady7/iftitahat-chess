/* minimal chess rules engine: legal moves, SAN, check/checkmate */
window.CHESS=(function(){
var F='abcdefgh';
function isU(p){return p>='A'&&p<='Z'}
function clr(p){return p?(isU(p)?'w':'b'):null}
function s2i(s){return (s.charCodeAt(0)-97)+((s.charCodeAt(1)-49)<<3)}
function i2s(i){return F[i&7]+((i>>3)+1)}
var KN=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
var BD=[[1,1],[1,-1],[-1,1],[-1,-1]],RD=[[1,0],[-1,0],[0,1],[0,-1]];
var KD=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function parse(fen){
  var ps=String(fen).trim().split(/\s+/),rows=ps[0].split('/'),b=new Array(64).fill(null);
  for(var r=0;r<8;r++){var f=0;for(var k=0;k<rows[r].length;k++){var c=rows[r][k];
    if(c>='1'&&c<='8')f+=+c;else{b[(7-r)*8+f]=c;f++}}}
  return {b:b,t:ps[1]==='b'?'b':'w',ca:ps[2]||'-',ep:ps[3]&&ps[3]!=='-'?s2i(ps[3]):-1};
}
function fenOf(p){
  var s='';
  for(var r=7;r>=0;r--){var e=0;for(var f=0;f<8;f++){var x=p.b[r*8+f];
    if(!x)e++;else{if(e){s+=e;e=0}s+=x}}if(e)s+=e;if(r)s+='/'}
  var ca=p.ca;if(!ca)ca='-';
  return s+' '+p.t+' '+ca+' '+(p.ep>=0?i2s(p.ep):'-')+' 0 1';
}
function attacked(p,sq,by){
  var b=p.b,f=sq&7,r=sq>>3;
  for(var k=0;k<8;k++){
    var tf=f+KN[k][0],tr=r+KN[k][1];
    if(tf>=0&&tf<8&&tr>=0&&tr<8){var q=b[tr*8+tf];if(q&&clr(q)===by&&q.toUpperCase()==='N')return true}
  }
  for(var k2=0;k2<8;k2++){
    var tf2=f+KD[k2][0],tr2=r+KD[k2][1];
    if(tf2>=0&&tf2<8&&tr2>=0&&tr2<8){var q2=b[tr2*8+tf2];if(q2&&clr(q2)===by&&q2.toUpperCase()==='K')return true}
  }
  for(var d=0;d<4;d++){
    var df=BD[d][0],dr=BD[d][1],tf3=f+df,tr3=r+dr;
    while(tf3>=0&&tf3<8&&tr3>=0&&tr3<8){var q3=b[tr3*8+tf3];
      if(q3){if(clr(q3)===by){var u=q3.toUpperCase();if(u==='B'||u==='Q')return true}break}
      tf3+=df;tr3+=dr}
  }
  for(var d2=0;d2<4;d2++){
    var df2=RD[d2][0],dr2=RD[d2][1],tf4=f+df2,tr4=r+dr2;
    while(tf4>=0&&tf4<8&&tr4>=0&&tr4<8){var q4=b[tr4*8+tf4];
      if(q4){if(clr(q4)===by){var u4=q4.toUpperCase();if(u4==='R'||u4==='Q')return true}break}
      tf4+=df2;tr4+=dr2}
  }
  var pr=by==='w'?r+1:r-1;
  if(pr>=0&&pr<8){for(var k3=-1;k3<=1;k3+=2){var tf5=f+k3;if(tf5<0||tf5>7)continue;var q5=b[pr*8+tf5];if(q5&&clr(q5)===by&&q5.toUpperCase()==='P')return true}}
  return false;
}
function kingAt(p,c){for(var i=0;i<64;i++){var x=p.b[i];if(x&&x.toUpperCase()==='K'&&clr(x)===c)return i}return -1}
function inCheck(p,c){var k=kingAt(p,c);return k<0?false:attacked(p,k,c==='w'?'b':'w')}
function pseudo(p){
  var out=[],b=p.b,me=p.t,op=me==='w'?'b':'w';
  function add(fr,to,fl){out.push({from:fr,to:to,flags:fl||''})}
  for(var i=0;i<64;i++){
    var pc=b[i];if(!pc||clr(pc)!==me)continue;
    var f=i&7,r=i>>3,u=pc.toUpperCase();
    if(u==='P'){
      var d=me==='w'?8:-8,st=me==='w'?1:6,lr=me==='w'?7:0,one=i+d;
      if(one>=0&&one<64&&!b[one]){
        if((one>>3)===lr){add(i,one,'pQ');add(i,one,'pR');add(i,one,'pB');add(i,one,'pN')}
        else{add(i,one,'');var two=i+2*d;if(r===st&&!b[two])add(i,two,'d')}
      }
      for(var k=-1;k<=1;k+=2){
        var tf=f+k;if(tf<0||tf>7)continue;var tt=i+d+k;if(tt<0||tt>63)continue;
        if(b[tt]&&clr(b[tt])===op){
          if((tt>>3)===lr){add(i,tt,'cQ');add(i,tt,'cR');add(i,tt,'cB');add(i,tt,'cN')}
          else add(i,tt,'c');
        } else if(tt===p.ep) add(i,tt,'e');
      }
    } else if(u==='N'){
      for(var n=0;n<8;n++){var tf2=f+KN[n][0],tr2=r+KN[n][1];if(tf2<0||tf2>7||tr2<0||tr2>7)continue;
        var tt2=tr2*8+tf2;if(b[tt2]&&clr(b[tt2])===me)continue;add(i,tt2,b[tt2]?'c':'')}
    } else if(u==='K'){
      for(var m=0;m<8;m++){var tf3=f+KD[m][0],tr3=r+KD[m][1];if(tf3<0||tf3>7||tr3<0||tr3>7)continue;
        var tt3=tr3*8+tf3;if(b[tt3]&&clr(b[tt3])===me)continue;add(i,tt3,b[tt3]?'c':'')}
      var home=me==='w'?4:60,ck=me==='w'?'K':'k';
      if(i===home&&p.ca.indexOf(ck)>=0&&!attacked(p,home,op)){
        var kside=me==='w'?'K':'k',qside=me==='w'?'Q':'q';
        if(p.ca.indexOf(kside)>=0&&!b[home+1]&&!b[home+2]&&b[home+3]&&b[home+3].toUpperCase()==='R'&&!attacked(p,home+1,op)&&!attacked(p,home+2,op))add(i,home+2,'k');
        if(p.ca.indexOf(qside)>=0&&!b[home-1]&&!b[home-2]&&!b[home-3]&&b[home-4]&&b[home-4].toUpperCase()==='R'&&!attacked(p,home-1,op)&&!attacked(p,home-2,op))add(i,home-2,'q');
      }
    } else {
      var dirs=u==='B'?BD:(u==='R'?RD:BD.concat(RD));
      for(var dd=0;dd<dirs.length;dd++){
        var df=dirs[dd][0],dr=dirs[dd][1],tf4=f+df,tr4=r+dr;
        while(tf4>=0&&tf4<8&&tr4>=0&&tr4<8){
          var tt4=tr4*8+tf4;
          if(b[tt4]){if(clr(b[tt4])===op)add(i,tt4,'c');break}
          add(i,tt4,'');tf4+=df;tr4+=dr;
        }
      }
    }
  }
  return out;
}
function make(p,m){
  var b=p.b.slice(),pc=b[m.from],fl=m.flags.charAt(0);
  b[m.from]=null;
  if(fl==='p'){b[m.to]=p.t==='w'?m.flags.charAt(1):m.flags.charAt(1).toLowerCase()}
  else b[m.to]=pc;
  if(fl==='e')b[m.to+(p.t==='w'?-8:8)]=null;
  if(pc.toUpperCase()==='K'){
    if(m.to-m.from===2){b[m.from+1]=b[m.from+3];b[m.from+3]=null}
    if(m.from-m.to===2){b[m.from-1]=b[m.from-4];b[m.from-4]=null}
  }
  var ca=p.ca;
  function cut(ch){ca=ca.replace(ch,'')}
  if(pc.toUpperCase()==='K'){if(p.t==='w'){cut('K');cut('Q')}else{cut('k');cut('q')}}
  if(pc.toUpperCase()==='R'){
    if(m.from===0)cut('Q');if(m.from===7)cut('K');if(m.from===56)cut('q');if(m.from===63)cut('k');
  }
  if(m.to===0)cut('Q');if(m.to===7)cut('K');if(m.to===56)cut('q');if(m.to===63)cut('k');
  if(ca==='')ca='-';
  return {b:b,t:p.t==='w'?'b':'w',ca:ca,ep:fl==='d'?(m.from+m.to)/2:-1};
}
function legal(p){
  var res=[],ms=pseudo(p),me=p.t,op=me==='w'?'b':'w';
  for(var i=0;i<ms.length;i++){
    var np=make(p,ms[i]);
    var k=kingAt(np,me);
    if(k<0||!attacked(np,k,op))res.push(ms[i]);
  }
  return res;
}
function at(p,sq){return p.b[s2i(sq)]}
function movesFrom(p,sq){
  var i=s2i(sq);return legal(p).filter(function(m){return m.from===i});
}
function findMove(p,from,to){
  var a=s2i(from),b2=s2i(to),ms=legal(p),hit=null;
  for(var i=0;i<ms.length;i++){var m=ms[i];
    if(m.from===a&&m.to===b2){if(!hit||m.flags.charAt(0)!=='p')hit=m}}
  return hit;
}
function san(p,m){
  var pc=p.b[m.from],u=pc.toUpperCase(),s='',fl=m.flags.charAt(0);
  if(u==='K'&&Math.abs(m.to-m.from)===2){s=m.to>m.from?'O-O':'O-O-O'}
  else{
    var cap=fl==='c'||fl==='e';
    if(u!=='P'){
      s=u;
      var others=legal(p).filter(function(x){return x.from!==m.from&&x.to===m.to&&p.b[x.from]===pc});
      if(others.length){
        var sf=others.some(function(x){return (x.from&7)===(m.from&7)});
        var sr=others.some(function(x){return (x.from>>3)===(m.from>>3)});
        if(!sf)s+=i2s(m.from)[0];else if(!sr)s+=i2s(m.from)[1];else s+=i2s(m.from);
      }
    } else if(cap){s+=i2s(m.from)[0]}
    if(cap)s+='x';
    s+=i2s(m.to);
    if(fl==='p')s+='='+m.flags.charAt(1);
  }
  var np=make(p,m);
  if(inCheck(np,np.t))s+=legal(np).length?'+':'#';
  return s;
}
function norm(s){return String(s).replace(/[+#!?]+$/,'').replace(/0-0-0/g,'O-O-O').replace(/0-0/g,'O-O').replace(/[+#!?]+$/,'')}
function fromSAN(p,s){
  var t=norm(s),ms=legal(p);
  for(var i=0;i<ms.length;i++){if(norm(san(p,ms[i]))===t)return ms[i]}
  return null;
}
function status(p){
  var ms=legal(p);
  if(!ms.length)return inCheck(p,p.t)?'checkmate':'stalemate';
  return inCheck(p,p.t)?'check':'play';
}
function uci(m){return i2s(m.from)+i2s(m.to)+(m.flags.charAt(0)==='p'?m.flags.charAt(1).toLowerCase():'')}
return {parse:parse,fen:fenOf,legal:legal,movesFrom:movesFrom,findMove:findMove,make:make,san:san,fromSAN:fromSAN,status:status,inCheck:inCheck,at:at,s2i:s2i,i2s:i2s,uci:uci,clr:clr,START:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'};
})();
