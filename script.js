const cv=document.getElementById('c'),ctx=cv.getContext('2d'),t2=document.getElementById('t2');
let W,H,dpr,F,hy,cx,camH,mx=.5,smx=.5,t0=performance.now(),last=t0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var lq=false;
function rs(){dpr=lq?.8:Math.min(devicePixelRatio||1,1.25);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;}
addEventListener('resize',rs);rs();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth});
document.getElementById('rp').onclick=()=>restart();
const rnd=s=>{s=Math.sin(s*127.1+3.7)*43758.5453;return s-Math.floor(s)};
// city turns: road heading by world distance, integrated into a lookup table
let TK=1;try{TK=+localStorage.getItem('tsTrack')||1}catch(e){}
const hd=w=>{w=((w%420)+420)%420;const m=(a,b,u)=>a+(b-a)*u*u*(3-2*u),h=.35*TK;return w<60?0:w<110?m(0,h,(w-60)/50):w<200?h:w<260?m(h,-h,(w-200)/60):w<340?-h:w<390?m(-h,0,(w-340)/50):0};
const TI=[0];for(let i=0;i<420;i++)TI.push(TI[i]+hd(i+.5));
const itg=w=>{const n=Math.floor(w/420),r=w-n*420,i=r|0;return n*TI[420]+TI[i]+(TI[i+1]-TI[i])*(r-i)};
let dist0=0;const bnd=z=>itg(dist0+z)-itg(dist0)-z*hd(dist0);
const strip=(a,b,fill)=>{const L=[],R=[];for(let z=1.5;z<210;z*=1.18){L.push(P(a,0,z));R.push(P(b,0,z))}quad(L.concat(R.reverse()),fill)};
const P=(x,y,z)=>{z=Math.max(z+zoff,1.4);return[cx+(x+bnd(z)-camX)*F/z,hy-(y-camH)*F/z]};
function quad(p,fill){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}}
const WORDS=['BROADWAY LIVE','NOODLE KING','SKYLINE BANK','TICKETS HALF PRICE','CITY COLA','NEW MUSICAL TONIGHT','MEGA PHONE','HOTEL ASTORIA','FRESH SLICE 24/7','GO ELECTRIC','LATE SHOW','SUPER SALE'];
const blocks=[];
for(const side of[-1,1])for(let i=0;i<10;i++){
  const r=k=>rnd(i*7.3+side*13.1+k),z1=3+i*13.5,z2=z1+12.5,h=20+r(1)*42,bb=[];
  const mk=(y0,y1,k,L)=>bb.push({y0,y1,za:z1+1,zb:z2-1,hue:r(k)*360,sp:20+r(k+1)*50,w:WORDS[Math.floor(r(k+2)*WORDS.length)],off:r(k+3)*300,k:Math.floor(r(k+4)*4)});
  const y0=8+r(2)*6,bh=Math.min(8+r(3)*7,h-y0-1.5);mk(y0,y0+bh,10);
  if(h>40)mk(y0+bh+1.2,y0+bh+6,20);
  mk(4.8,7.6,30);mk(.6,4.2,40);
  const win=[];
  for(let c=0;c<5;c++)for(let q=2;q<Math.floor(h/3.4);q++){const v=r(50+c*13+q*3.1);if(v>.5)win.push([z1+1.2+c*2.35,q*3.4+1.2,v>.8?1:0])}
  blocks.push({side,i,z1,z2,h,bb,win,hue:200+r(5)*100,mid:(z1+z2)/2});
}
const cols=['#e94f7a','#2fd3c9','#f5c542','#8a6bff','#f4efe6','#ff8a3d','#4aa3ff','#2a2a33'],skins=['#f1c9a5','#c68e65','#8d5a3b','#5b3a26'];
const people=[];
for(let k=0;k<150;k++){const s=rnd(k*3.3)>.5?1:-1,d=rnd(k*5.1)>.5?1:-1;people.push({x:s*(10.6+rnd(k)*2.4),z:4+rnd(k+.5)*125,v:d*(1+rnd(k+2)*.7),col:cols[k%8],skin:skins[k%4],ph:rnd(k+9)*6.3,h:1.6+rnd(k+4)*.28,um:rnd(k*7.7)>2?['#1b1b24','#c0282d','#2c6fb5','#d8d8de'][k%4]:null})}
const lanes=[{x:-7,d:1,v:8},{x:-4.2,d:1,v:6.5},{x:-1.4,d:1,v:9},{x:1.4,d:1,v:6.5},{x:4.2,d:1,v:8},{x:7,d:1,v:10}],cars=[],LEN=135;
lanes.forEach((l,li)=>{for(let k=0;k<2;k++){const q=rnd(li*9+k);cars.push({x:l.x,d:l.d,v:l.v,cv:l.v,z:14+k*62+q*12,col:q>.45?'#f2b705':['#16161d','#e8e8ee','#a3202f','#2b4a7a'][k%4],taxi:q>.45,ty:q>.45?(q>.8?1:0):Math.floor(rnd(li*17+k*3)*5)})}});
const HY={c:0,g:0};
function hype(b){if(phase!==3){HY.c=0;HY.g=0;return null}if(crashes>HY.c){HY.c=crashes;HY.g=rt+.9}
  if(rt<HY.g)return{off:1};const on=DS.t>.2;if(!on&&!(DS.ct>0&&DS.combo))return null;
  const level=Math.min(1,.45+(on?DS.t*.2:0)+DS.combo*.2);if(Math.abs(Math.sin(b.off*7.3+b.za*0))>level)return null;
  return{msg:on?'x'+dMult(DS.t)+'  '+Math.round(DS.pts):'COMBO '+DS.combo}}
function board(side,b,t){
  const x=side*13.5,A=P(x,b.y1,b.za),B=P(x,b.y1,b.zb),C=P(x,b.y0,b.zb),D=P(x,b.y0,b.za),hue=(b.hue+t*b.sp)%360;
  if(Math.abs(A[0]-B[0])<2)return;
  const g=ctx.createLinearGradient(A[0],0,B[0],0);g.addColorStop(0,`hsl(${hue|0} ${52-dayT*15|0}% ${30+dayT*12|0}%)`);g.addColorStop(1,`hsl(${(hue+70)%360|0} ${50-dayT*15|0}% ${38+dayT*10|0}%)`);
  quad([A,B,C,D],g);
  const H0=hype(b);if(H0){const w=(b.zb-b.za)*20,h=(b.y1-b.y0)*20;ctx.save();quad([A,B,C,D]);ctx.clip();
    quad([A,B,C,D],H0.off?'#050507':(t*8&1?'#ff1fa8':'#e0108f'));ctx.transform((B[0]-A[0])/w,(B[1]-A[1])/w,(D[0]-A[0])/h,(D[1]-A[1])/h,A[0],A[1]);
    if(H0.off){for(let i=0;i<6;i++){ctx.fillStyle=i&1?'#ff2a4d':'#2ff3ff';ctx.fillRect(Math.random()*w,Math.random()*h,w*.4,3)}}
    else{if(B[0]<A[0]){ctx.translate(w,0);ctx.scale(-1,1)}ctx.font=h*.6+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(H0.msg,w/2,h/2,w*.92)}
    ctx.restore();return}
  const L=b.zb-b.za,bw=L*20,bhh=(b.y1-b.y0)*20,sw=Math.hypot(A[0]-B[0],A[1]-B[1]);
  ctx.save();quad([A,B,C,D]);ctx.clip();
  ctx.transform((B[0]-A[0])/bw,(B[1]-A[1])/bw,(D[0]-A[0])/bhh,(D[1]-A[1])/bhh,A[0],A[1]);
  ctx.fillStyle='rgba(255,255,255,.16)';const bandY=((t*60+b.off)%(bhh+40))-20;ctx.fillRect(0,bandY,bw,14);
  if(sw>20)anim(b,bw,bhh,t,hue);if(sw>34&&bhh>60&&b.k!==1){const fs=bhh*.5;ctx.font=fs+'px "Bebas Neue",Impact,sans-serif';ctx.textBaseline='middle';const tw=ctx.measureText(b.w).width;
    const px=bw-((t*70+b.off)%(bw+tw));ctx.fillStyle=rnd(Math.floor(t*6)+b.off)>.96?'#ffd0d0':'#fff';ctx.fillText(b.w,px,bhh/2)}
  if(sw>60){ctx.fillStyle='rgba(0,0,0,.3)';for(let u=0;u<bw;u+=9)ctx.fillRect(u,0,2,bhh);for(let v=0;v<bhh;v+=9)ctx.fillRect(0,v,bw,2)}
  ctx.restore();
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.07*(1-dayT);
  const m=[(A[0]+C[0])/2,(A[1]+C[1])/2];quad([A,B,C,D].map(p=>[m[0]+(p[0]-m[0])*1.14,m[1]+(p[1]-m[1])*1.14]),`hsl(${hue|0} 100% 55%)`);ctx.restore();
}
const gsp=new Map();function glow(x,y,r,col,a){if(!(r>0)||a<=0)return;let k=gsp.get(col);if(!k){if(gsp.size>80)gsp.clear();k=document.createElement('canvas');k.width=k.height=64;const q=k.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,64,64);gsp.set(col,k)}ctx.globalAlpha=Math.min(1,a);ctx.drawImage(k,x-r,y-r,2*r,2*r)}
const rain=[];for(let k=0;k<0;k++)rain.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:900+Math.random()*500,l:10+Math.random()*18});
const nz=document.createElement('canvas');nz.width=nz.height=128;{const n=nz.getContext('2d'),d=n.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}n.putImageData(d,0,0)}
const npat=ctx.createPattern(nz,'repeat');
const b1=document.createElement('canvas'),b2=document.createElement('canvas'),c1=b1.getContext('2d'),c2=b2.getContext('2d');
function bloom(){const w=cv.width,h=cv.height;if(b1.width!==w>>2){b1.width=w>>2;b1.height=h>>2;b2.width=w>>4;b2.height=h>>4}
  c1.globalCompositeOperation='source-over';c2.globalCompositeOperation='source-over';c1.drawImage(cv,0,0,b1.width,b1.height);c1.globalCompositeOperation='multiply';c1.drawImage(b1,0,0);
  c2.drawImage(b1,0,0,b2.width,b2.height);c2.globalCompositeOperation='multiply';c2.drawImage(b2,0,0);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.35*(1-dayT*.85);ctx.drawImage(b2,0,0,w,h);ctx.globalAlpha=.22*(1-dayT*.85);ctx.drawImage(b1,0,0,w,h);ctx.restore()}
let zoff=0,camX=0,dist=0,sp=0,px=4.2,hp=100,cash=0,score=0,cd=2,shake=0,over=false,play=false,au,osc,gn,vx=0,yaw=0,roll=0,overT=0,thr=0,crashes=0,best=0,started=false,muted=false,mg,mus,nb,nx=0,stp=0,musicOn=true,rc=0,phase=0,rt=0,flash=0,raceT=0,rvs=[],pcz=7,fp=1,fT=0,lD='',t3=0,myT=0,lbS='',fe=.016,todT=0,dayT=0,ls=0,drift=false;const smoke=[],marks=[];
const K={l:0,r:0,g:0,b:0},pc={x:4.2,z:7,ty:4,d:1,col:'#c1121f',taxi:false},coins=[];
for(let k=0;k<7;k++)coins.push({x:[-7,-4.2,-1.4,1.4,4.2,7][k%6],z:25+k*20});
const DIFF={easy:{lives:5,mult:1,tv:.8,rv:.86},normal:{lives:5,mult:1.5,tv:1,rv:.95},hard:{lives:5,mult:2,tv:1.25,rv:1.02}};
const CARS=[{id:'sedan',n:'Street Sedan',ty:0,col:'#2b4a7a',cost:0,max:52,dr:1.8},{id:'suv',n:'City SUV',ty:1,col:'#2f6f4f',cost:20,max:55,dr:1.4},{id:'taxi',n:'Yellow Cab',ty:0,col:'#f2b705',cost:40,max:58,dr:1.6,taxi:true},{id:'racer',n:'Night Racer',ty:4,col:'#c1121f',cost:70,max:64,dr:1.5,br:1.5},{id:'gt',n:'Midnight GT',ty:4,col:'#6a3df0',cost:120,max:72,dr:1.3,br:2.2},{id:'bike',n:'Street Bike',ty:5,col:'#ff1f8f',cost:90,max:70,dr:2,br:1.6},{id:'monster',n:'Monster Truck',ty:6,col:'#1fb84a',cost:100,max:56,dr:1.3}];
const MP=[['cash',8,'Collect {n} coins',25],['drift',10,'Drift for {n} seconds in one run',30],['kmh',120,'Reach {n} km/h',20],['dist',1500,'Drive {n} m in one run',30],['cm',700,'Drive {n} m without crashing',35]];
const AC=[['first','First Ride','Finish a run',()=>PR.games>=1],['coin50','Coin Collector','Collect 50 coins in total',()=>PR.coins>=50],['drift15','Drift King','Drift for 15 seconds in one run',()=>R.drift>=15],['fast150','Speed Demon','Reach 150 km/h',()=>R.kmh>=150],['clean1k','Clean Driver','Drive 1000 m without a crash',()=>R.cm>=1000],['mis10','Mission Master','Complete 10 missions',()=>PR.mdone>=10],['hard2k','Hard Mode Hero','Score 2000 on Hard',()=>PR.rec.score.hard>=2000],['win','Race Winner','Finish a race in 1st place',()=>(PR.wins||0)>=1],['garage','Car Collector','Unlock every car',()=>CARS.every(c=>PR.cars.includes(c.id))]];
const DPR={bank:0,coins:0,games:0,mdone:0,xp:0,sel:'sedan',cars:['sedan'],diff:'normal',ach:{},rec:{score:{easy:0,normal:0,hard:0},dist:0,cash:0,drift:0,kmh:0}};
let PR=JSON.parse(JSON.stringify(DPR)),D=DIFF.normal,pt=0,tt,msS='';
let activeUserId='',activeUser=null,ghostMem={A:null,T:null},runXpPrev=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lvInfo(xp){let lv=1,rem=Math.max(0,xp|0),need=100;while(rem>=need){rem-=need;lv++;need=100+(lv-1)*50}return{lv,cur:rem,need,pct:Math.min(100,Math.round(rem/need*100))}}
function addXp(n,quiet){if(!(n>0))return 0;const before=lvInfo(PR.xp||0).lv;PR.xp=(PR.xp||0)+Math.round(n);const after=lvInfo(PR.xp).lv;if(after>before){let bonus=0;for(let l=before+1;l<=after;l++)bonus+=20+l*5;PR.bank+=bonus;if(!quiet)toast('Level up! Lv '+after+'  +'+bonus+' coins')}return Math.round(n)}
function normPR(j){const p=JSON.parse(JSON.stringify(DPR));if(j&&typeof j==='object'){Object.assign(p,j);p.rec=Object.assign({},DPR.rec,j.rec||{});p.rec.score=Object.assign({},DPR.rec.score,(j.rec||{}).score||{});p.ach=j.ach&&typeof j.ach==='object'?j.ach:{};p.cars=Array.isArray(j.cars)&&j.cars.length?j.cars:['sedan'];p.cust=j.cust&&typeof j.cust==='object'?j.cust:{};p.xp=Math.max(0,+j.xp||0);p.bank=Math.max(0,+j.bank||0);p.coins=Math.max(0,+j.coins||0);p.games=Math.max(0,+j.games||0);p.mdone=Math.max(0,+j.mdone||0);p.wins=Math.max(0,+j.wins||0);if(!DIFF[p.diff])p.diff='normal';if(typeof p.sel!=='string')p.sel='sedan'}return p}
function loadAccounts(){try{const a=JSON.parse(localStorage.getItem('tsAccounts'));return a&&typeof a==='object'?a:{}}catch(e){return{}}}
function saveAccounts(a){try{localStorage.setItem('tsAccounts',JSON.stringify(a));return true}catch(e){return false}}
function readGhost(tr){if(activeUserId)return ghostMem[tr]||null;try{return JSON.parse(localStorage.getItem('tsGhost'+tr))}catch(e){return null}}
function writeGhost(tr,val){if(activeUserId){ghostMem[tr]=val;save();return}try{localStorage.setItem('tsGhost'+tr,JSON.stringify(val))}catch(e){}}
function snapshotSave(){return{prog:JSON.parse(JSON.stringify(PR)),track:TK,tod:todT,muted:!!muted,musicOn:!!musicOn,ghosts:{A:readGhost('A'),T:readGhost('T')}}}
try{const j=JSON.parse(localStorage.getItem('tsProg'));if(j)PR=normPR(j)}catch(e){}
const R={cash:0,drift:0,kmh:0,dist:0,clean:0,cm:0},M=[];
const INFO={sedan:'Balanced all-rounder',suv:'Heavy and stable: crashes slow it less',taxi:'Quick off the line',racer:'High speed',gt:'Premium performance',bike:'Extremely agile',monster:'Ploughs through mud'};
const cust=id=>{PR.cust=PR.cust||{};return PR.cust[id]||(PR.cust[id]={en:0,br:0,dr:0})};
const tune=c=>{const u=cust(c.id);return{...c,col:u.col||c.col,max:c.max*(1+.03*u.en),ac:(c.id==='taxi'?1.35:1)*(1+.1*u.en),br:(c.br||1)*(1+.15*u.br),dr:c.dr*(1+.12*u.dr)*(c.id==='bike'?1.25:1)}};
const CAR=()=>tune(CARS.find(x=>x.id===PR.sel)||CARS[0]);
const mv=m=>({cash:cash,drift:R.drift,kmh:R.kmh,dist:R.dist,cm:R.cm})[m.k];
function save(){try{if(activeUserId){const all=loadAccounts();if(all[activeUserId]){all[activeUserId].save=snapshotSave();all[activeUserId].lastLogin=Date.now();activeUser=all[activeUserId];saveAccounts(all);return}}localStorage.setItem('tsProg',JSON.stringify(PR))}catch(e){}}
function toast(s){if(phase===3)return;const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)}
function chk(){for(const a of AC)if(!PR.ach[a[0]]&&a[3]()){PR.ach[a[0]]=1;addXp(80,true);toast('Achievement unlocked: '+a[1]+'  +80 XP');save()}}
function applyCar(){const c=CAR();pc.ty=c.ty;pc.col=c.col;pc.taxi=!!c.taxi}
function newMissions(){const f={easy:.7,normal:1,hard:1.4}[PR.diff],pool=MP.slice().sort(()=>Math.random()-.5).slice(0,3);M.length=0;for(const p of pool){const ff=p[0]==='kmh'?1+(f-1)*.3:f,st=p[0]==='cash'||p[0]==='drift'?1:10,n=Math.round(p[1]*ff/st)*st;M.push({k:p[0],n,txt:p[2].replace('{n}',n),r:p[3],d:0})}}
function prog(dt){for(const m of M)if(!m.d&&mv(m)>=m.n){m.d=1;PR.bank+=m.r;PR.mdone++;addXp(50,true);score+=m.r*10;toast('Mission complete: '+m.txt+'  +'+m.r+' coins · +50 XP');save()}if((pt+=dt)>.4){pt=0;chk()}}
function msUI(){const s=started&&!over&&phase>=3?M.map(m=>(m.d?'\u2713 ':'\u25cb ')+m.txt+(m.d?'':'  '+Math.min(m.n,Math.floor(mv(m)))+'/'+m.n)).join('<br>'):'';if(s!==msS){msS=s;$('ms').innerHTML=s}}
function pvOld(c){const k=$('pv');if(!k||!k.getContext)return;const g=k.getContext('2d'),T=TY[c.ty],s=58,x=150,gy=112;g.clearRect(0,0,300,130);
  g.fillStyle='rgba(255,230,160,.25)';g.beginPath();g.ellipse(x,gy+4,125,16,0,0,6.3);g.fill();body(g,x,gy,T.c>1.8?46:s,c,T);
  if(c.taxi){g.fillStyle='#ffd36a';g.fillRect(x-20,gy-(T.c+.18)*s,40,9)}}
function openPn(t){$('pn').classList.add('on');document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));let h='';
  if(t==='car')h=`<p class='tip'>Bank: <b>${PR.bank}</b> coins. Earn coins in runs and from missions.</p>`+CARS.map(c=>{const ow=PR.cars.includes(c.id);return `<div class='row ${ow?'':'lock'} ${PR.sel===c.id?'sel':''}' data-id='${c.id}'><span><i class='sw' style='background:${c.col}'></i>${c.n}<br><small>Top speed ${Math.round(c.max*3.6)} km/h</small>${[['SPEED',c.max/72],['BRAKES',(c.br||1)/2.2],['DRIFT',c.dr/1.8]].map(q=>`<span class='st'><em>${q[0]}</em><u><s style='width:${q[1]*100|0}%'></s></u></span>`).join('')}</span>${ow?(PR.sel===c.id?'<b>Selected</b>':`<button data-a='sel' data-id='${c.id}'>Select</button>`):`<button data-a='buy' data-id='${c.id}' ${PR.bank<c.cost?'disabled':''}>Unlock ${c.cost}</button>`}</div>`}).join('');
  else if(t==='mis')h=`<p class='tip'>Finish these in one run (${PR.diff}). Each pays coins.</p>`+M.map(m=>`<div class='row'><span>${m.txt}<br><small>Reward ${m.r} coins</small></span></div>`).join('');
  else if(t==='rec'){const r=PR.rec,lv=lvInfo(PR.xp||0);h=[['Profile',activeUser?esc(activeUser.displayName):'Guest (unsynced)'],['Player level','Lv '+lv.lv+' ('+lv.cur+'/'+lv.need+' XP)'],['Total XP',PR.xp||0],['Best score, Easy',r.score.easy|0],['Best score, Normal',r.score.normal|0],['Best score, Hard',r.score.hard|0],['Longest run',Math.round(r.dist)+' m'],['Most coins in a run',r.cash],['Longest drift',r.drift.toFixed(1)+' s'],['Top speed',Math.round(r.kmh)+' km/h'],['Runs played',PR.games],['Wins',PR.wins||0],['Missions done',PR.mdone]].map(a=>`<div class='row'><span>${a[0]}</span><b>${a[1]}</b></div>`).join('')}
  else h=AC.map(a=>{const u=PR.ach[a[0]];return `<div class='row ${u?'':'lock'}'><span>${u?'\u2605 ':''}${a[1]}<br><small>${a[2]}</small></span><b>${u?'Unlocked':'Locked'}</b></div>`}).join('');
  if(t==='car')h=custUI()+h;if(t==='day')h=dayUI();$('pbody').innerHTML=h;pvDraw(CAR())}
const $=id=>document.getElementById(id);let shown=false;
try{best=+localStorage.getItem('tsBest')||0}catch(e){}
function show(raceXp){shown=true;$('eh').textContent=busted?'BUSTED':'GAME OVER';$('st').innerHTML='';const f=Math.floor(score*D.mult),old=PR.rec.score[PR.diff],nr=[];PR.games++;if(f>old)PR.rec.score[PR.diff]=f;
  if(R.dist>PR.rec.dist){PR.rec.dist=R.dist;nr.push('longest run')}if(cash>PR.rec.cash){PR.rec.cash=cash;nr.push('most coins')}if(R.drift>PR.rec.drift){PR.rec.drift=R.drift;nr.push('longest drift')}if(R.kmh>PR.rec.kmh){PR.rec.kmh=R.kmh;nr.push('top speed')}
  const lvBefore=lvInfo(PR.xp||0).lv,earned=addXp(Math.max(25,Math.round(f/20))+(raceXp||0),true),lvAfter=lvInfo(PR.xp||0).lv;
  chk();save();menuUI();$('fs').textContent=f;$('hs').textContent=PR.rec.score[PR.diff]|0;$('fc').textContent=cash;$('nb').textContent=f>old?'New high score!':'';$('nr').textContent=nr.length?'New records: '+nr.join(', '):'';const xg=$('xpGain');if(xg)xg.textContent='+'+earned+' XP'+(lvAfter>lvBefore?' · Level up! Now Lv '+lvAfter:' · Lv '+lvAfter);$('end').classList.add('on');newMissions()}
function hideEnd(){shown=false;$('end').classList.remove('on')}
function restart(){t0=performance.now()-8000;hideEnd();beginRace()}
$('again').onclick=restart;
function menuUI(){$('mbest').textContent=PR.rec.score[PR.diff]|0;$('mbank').textContent=PR.bank;const lv=lvInfo(PR.xp||0),nm=activeUser?activeUser.displayName:'Guest';if($('mUser')){$('mUser').textContent=nm;$('mAv').textContent=(nm.trim()[0]||'G').toUpperCase();$('mLv').textContent='Lv '+lv.lv+' · '+lv.cur+' / '+lv.need+' XP';$('mXpBar').style.width=lv.pct+'%';$('acctBtn').textContent=activeUser?'Account':'Sign In'}$('menu').classList.toggle('off',started)}
function startGame(){started=true;t0=performance.now()-8000;hideEnd();menuUI();snd();beginRace()}
function toMenu(){started=false;phase=0;rvs.length=0;cars.length=0;cars.push(...cars0);$('cd').textContent='';reset();hideEnd();menuUI()}
function sndUI(){$('msnd').textContent='Sound: '+(muted?'OFF':'ON');$('ssnd').textContent=muted?'🔇':'🔊'}
function toggleSnd(){snd();muted=!muted;if(activeUserId)save();else try{localStorage.setItem('tsMute',muted?1:0)}catch(e){}if(mg)mg.gain.value=muted?0:1;sndUI()}
try{muted=localStorage.getItem('tsMute')==='1'}catch(e){}
$('play').onclick=startGame;$('menubtn').onclick=toMenu;$('msnd').onclick=toggleSnd;$('ssnd').onclick=toggleSnd;menuUI();sndUI();
function todUI(){document.querySelectorAll('.tod button').forEach(b=>b.classList.toggle('on',+b.dataset.m===todT));$('tod').textContent=todT===1?'\u2600\ufe0f':todT===0?'\ud83c\udf19':'\ud83c\udf07'}
function setTod(v){todT=v;if(activeUserId)save();else try{localStorage.setItem('tsTod',v)}catch(e){}todUI()}
try{const v=localStorage.getItem('tsTod');if(v!==null){todT=+v;dayT=todT}}catch(e){}
document.querySelectorAll('.tod button').forEach(b=>b.onclick=()=>setTod(+b.dataset.m));$('tod').onclick=()=>setTod(todT===0?.5:todT===.5?1:0);todUI();
function difUI(){document.querySelectorAll('.dif button').forEach(b=>b.classList.toggle('on',b.dataset.d===PR.diff))}
function setDiff(d){PR.diff=d;D=DIFF[d];save();newMissions();difUI();menuUI()}
document.querySelectorAll('.dif button').forEach(b=>b.onclick=()=>setDiff(b.dataset.d));
$('prog').onclick=()=>openPn('car');$('pclose').onclick=()=>{$('pn').classList.remove('on');menuUI()};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>openPn(b.dataset.t));
$('pbody').onmouseover=e=>{const r=e.target.closest('.row[data-id]');if(r)pvDraw(CARS.find(x=>x.id===r.dataset.id))};$('pbody').onmouseout=()=>pvDraw(CAR());
$('pbody').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.id;if(b.dataset.a==='sel'){PR.sel=id;applyCar();save();openPn('car')}else if(b.dataset.a==='buy'){const c=CARS.find(x=>x.id===id);if(PR.bank>=c.cost){PR.bank-=c.cost;PR.cars.push(id);PR.sel=id;applyCar();chk();save();menuUI();openPn('car')}}};
D=DIFF[PR.diff];difUI();applyCar();newMissions();menuUI();
try{musicOn=localStorage.getItem('tsMus')!=='0'}catch(e){}$('mmus').onclick=toggleMus;$('smus').onclick=toggleMus;musUI();
function reset(){crashes=0;Object.assign(R,{cash:0,drift:0,kmh:0,dist:0,clean:0,cm:0});for(const m of M)m.d=0;applyCar();sp=0;px=4.2;hp=100;cash=0;score=0;cd=2;dist=0;over=false;overT=0;vx=0;yaw=0;roll=0;drift=false;smoke.length=0;marks.length=0}
const cars0=cars.slice();
const RACE_LEN=3000,LX=[-7,-4.2,-1.4,1.4,4.2,7],RV=[{n:'VIPER',col:'#e8e8ee',ty:4,rf:.93},{n:'NOVA',col:'#ff8a3d',ty:4,rf:.95},{n:'SHADE',col:'#2a2a33',ty:0,rf:.94}];
const placeNow=()=>1+rvs.filter(r=>r.w>dist+7).length;
function beginRace(){K.g=K.b=K.l=K.r=K.n=0;nos=1;reset();phase=1;rt=0;raceT=0;lD='';rvs.length=0;GR=[];nos=.25;const xs=[-4.2,-1.4,1.4];RV.forEach((p,i)=>rvs.push({n:p.n,col:p.col,ty:p.ty,rf:p.rf+(Math.random()-.5)*.1,x:xs[i],tx:xs[i],w:7,s:0,top:0,v:0,cv:0,tl:0,fin:0,z:11,d:1,front:true,ev:4+Math.random()*6,mod:0,mt:0}));cars.length=0;$('cd').textContent=''}
function dress(){strip(-3,3,'rgba(0,0,0,.22)');const k0=Math.floor(dist/4);
  for(const sd of[-1,1]){quad([P(sd*8,0,1.5),P(sd*8.25,0,1.5),P(sd*8.25,0,200),P(sd*8,0,200)],'#e9e9ef');
    for(let k=k0;k<k0+38;k++){const z=4*k-dist,z2=z+4;
      quad([P(sd*8.4,0,z),P(sd*9.2,0,z),P(sd*9.2,0,z2),P(sd*8.4,0,z2)],k&1?'#d62828':'#f2f2f2');
      quad([P(sd*9.6,0,z),P(sd*9.6,1.2,z),P(sd*9.6,1.2,z2),P(sd*9.6,0,z2)],['#e7e7ee','#2a62d9','#d62828'][((k%3)+3)%3])}}}

function aiUpd(r,dt){r.tl-=dt;
  if(r.tl<=0){r.tl=.5;let best=r.tx,bd=-999;for(const lx of LX){if(Math.abs(lx-r.x)>3)continue;let d=99;
    for(const c of cars)if(Math.abs(c.x-lx)<1.7){const dz=c.z+dist-r.w;if(dz>0&&dz<d)d=dz}
    for(const o of rvs)if(o!==r&&Math.abs(o.x-lx)<1.7){const dz=o.w-r.w;if(dz>0&&dz<d)d=dz}
    if(Math.abs(px-lx)<1.7){const dz=dist+7-r.w;if(dz>0&&dz<d)d=dz}
    d-=Math.abs(lx-r.x)*1.5;if(d>bd){bd=d;best=lx}}r.tx=best}
  r.x+=Math.max(-3.5,Math.min(3.5,(r.tx-r.x)*3))*dt;
  r.ev-=dt;if(r.ev<=0){const bst=Math.random()<.55;r.mod=bst?.08:0;r.mt=bst?2.5:2;r.ev=6+Math.random()*10}if(r.mt>0)r.mt-=dt;else r.mod=0;
  const avg=rvs.reduce((a,o)=>a+o.w,dist+7)/(rvs.length+1);
  const lead=r.w-(dist+7);let tv=r.top*(1+r.mod+(lead<0?Math.min(.22,-lead/180):-Math.min(.04,Math.max(0,lead-60)/2000)));
  for(const c of cars)if(Math.abs(c.x-r.x)<1.8){const dz=c.z+dist-r.w;if(dz>0&&dz<13)tv=Math.min(tv,c.cv+1)}
  if(Math.abs(px-r.x)<1.8){const dz=dist+7-r.w;if(dz>0&&dz<10)tv=Math.min(tv,sp+1)}
  for(const o of rvs)if(o!==r&&Math.abs(o.x-r.x)<1.8){const dz=o.w-r.w;if(dz>0&&dz<12){tv*=1.02}}
  const gap=r.w-(dist+7);r.cool=(r.cool??2+Math.random()*4)-dt;r.boost=Math.max(0,(r.boost||0)-dt);
  if(phase===3&&!r.fin&&r.cool<=0&&(gap<-4||gap<12||Math.random()<dt*.3)){r.boost=1.8*D.tv;r.cool=4.5+Math.random()*3;if(Math.abs(gap)<60)toast(r.n+' hit NITRO!')}
  if(r.boost>0&&tv>=r.top*.9){tv*=1.22;r.s=Math.min(tv,r.s+14*dt)}
  if(r.s<tv)r.s=Math.min(tv,r.s+CAR().max*.5*(1-.7*(r.s/(tv+2))**2)*dt);else r.s=Math.max(tv,r.s-25*dt);r.w+=r.s*dt}
const trkB=$('trk'),trkUI=()=>trkB.textContent='Track: '+(TK>1?'Twister':'Avenue');
trkB.onclick=()=>{TK=TK>1?1:1.8;for(let i=0;i<420;i++)TI[i+1]=TI[i]+hd(i+.5);if(activeUserId)save();else try{localStorage.setItem('tsTrack',TK)}catch(e){}trkUI()};trkUI();
function temper(r,dt){if(phase!==3||r.fin)return;const g=r.w-(dist+7);r.tq=(r.tq??3+Math.random()*4)-dt;
  const mine=Math.max(-5.6,Math.min(5.6,px));
  if(r.n==='VIPER'&&g>4&&g<22&&r.tq<1.2)r.tx=mine;
  if(r.n==='SHADE'&&Math.abs(g)<5&&r.tq<.8)r.tx=mine;
  const o=rvs.find(o=>o!==r&&!o.fin&&Math.abs(o.w-r.w)<7);if(o&&r.tq<2.2)r.tx=o.x;
  if(r.tq<=0){r.tq=5+Math.random()*5;if(r.n==='NOVA'){r.s*=.85;if(Math.abs(g)<60)toast('NOVA locked up! Pass now')}}}
function rivalHits(dt){if(phase!==3)return;for(let i=0;i<rvs.length;i++){const a=rvs[i];a.hc=Math.max(0,(a.hc||0)-dt);
  for(let j=i+1;j<rvs.length;j++){const b=rvs[j],dx=b.x-a.x,dw=b.w-a.w;if(a.fin||b.fin||Math.abs(dx)>1.7||Math.abs(dw)>4.5)continue;
    const d=dx<0?-1:1;a.x=Math.max(-5.6,Math.min(5.6,a.x-d*4*dt));b.x=Math.max(-5.6,Math.min(5.6,b.x+d*4*dt));
    if(a.hc<=0&&!(b.hc>0)){const rear=dw>0?a:b,front=dw>0?b:a;rear.s*=.6;front.s*=.85;a.hc=b.hc=1.5;a.tx=Math.max(-5.6,a.x-d*2);b.tx=Math.min(5.6,b.x+d*2);if(Math.abs(a.w-dist-7)<60)thud()}}}}
let GR=[],GB=null;const gKey=()=>TK>1?'T':'A';
function ghost(){if(phase!==3)return;const t=rt-t3;
  if(!GR.length)GB=readGhost(gKey());
  while(GR.length<=t*4)GR.push([Math.round(dist),+px.toFixed(1)]);
}
function saveBest(t){if(!GB||t<GB.t){writeGhost(gKey(),{t,p:GR});toast('New best run saved')}}
let tut=1;try{tut=!localStorage.getItem('tsTut')}catch(e){}
function extras(txt){const t=rt-t3;
  for(const r of rvs)if(r.boost>0&&r.z>3&&r.z<120)for(const o of[-.5,.5]){const a=P(r.x+o,.55,r.z),k=F/(r.z),l=k*(.5+Math.random()*.35);ctx.fillStyle='rgba(60,200,255,.8)';ctx.beginPath();ctx.moveTo(a[0]-k*.16,a[1]);ctx.lineTo(a[0]+k*.16,a[1]);ctx.lineTo(a[0],a[1]+l);ctx.fill()}
  if(GB&&phase===3){const i=Math.min(GB.p.length-2,t*4|0),a=GB.p[i],b=GB.p[i+1],u=Math.min(1,t*4-i),gd=a[0]+(b[0]-a[0])*u,z=gd-dist+7,x=a[1]+(b[1]-a[1])*u;
    if(z>3&&z<90){const q=[P(x-1,0,z),P(x+1,0,z),P(x+.8,1.3,z),P(x-.8,1.3,z)];quad(q,'rgba(120,240,255,.28)');}
}
  if(sp>CAR().max*.6){ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<14;i++){const sd=i&1,y=Math.random()*H,x=sd?W-Math.random()*W*.16:Math.random()*W*.16,dx=(x-W/2)*.12;ctx.moveTo(x,y);ctx.lineTo(x+dx,y+(y-hy)*.12)}ctx.stroke()}}
function marks3(){if(phase<3)return;for(const[w,n]of[[450,'ONE TIMES SQUARE'],[1300,'THEATRE ROW'],[2200,'THE RED STEPS'],[2850,'BROADWAY']]){const z=w-dist;if(z<3||z>140)continue;
  arch(z,n);const k=F/z,c=P(0,8.4,z);
  if(w===450){ctx.fillStyle=['#fff','#ff5ac8','#7ff3ff','#ffd21f'][rt*6&3];ctx.beginPath();ctx.arc(c[0],c[1],1.1*k,0,6.3);ctx.fill()}
  else if(w===1300)for(let i=-8;i<=8;i++){const q=P(i,7.2,z);ctx.fillStyle=(i+(rt*8|0))&1?'#ffd21f':'#fff3';ctx.beginPath();ctx.arc(q[0],q[1],.18*k,0,6.3);ctx.fill()}
  else if(w===2200)for(let i=0;i<5;i++)quad([P(-4+i*.6,7+i*.45,z),P(4-i*.6,7+i*.45,z),P(4-i*.6,7.4+i*.45,z),P(-4+i*.6,7.4+i*.45,z)],i&1?'#a4121c':'#e32636')}}
function racePh(dt){if(!started||!phase)return;rt+=dt;const cdE=$('cd');
  if(phase===1&&rt>3.8){phase=2;flash=1}
  if(phase===2){const c=rt-3.8,d=c<.8?'3':c<1.6?'2':c<2.4?'1':'GO!';if(d!==lD){lD=d;cdE.textContent=d;if(au&&mus)tone('square',d==='GO!'?880:440,au.currentTime,.25,.1)}if(c>=2.4){phase=3;raceT=0;t3=rt;for(const r of rvs)r.top=CAR().max*(1+(r.rf-.94)*.4)*(.3+.73*D.rv)}}
  else if(phase>=3){if(phase===3)raceT+=dt;if(raceT>.9&&lD==='GO!'){lD='';cdE.textContent=''}for(const r of rvs){aiUpd(r,dt);temper(r,dt)}rivalHits(dt);ghost()}
  for(const r of rvs){r.z=phase===1?11:r.w-dist;r.front=phase===1;r.v=r.top;r.cv=r.s;if(!r.fin&&r.w>=RACE_LEN+7){r.fin=1;r.ft=rt-t3}}}
function stand(){const me={n:'YOU',me:1,w:dist+7,ft:myT,fin:phase>=4?1:0};return [me,...rvs].sort((a,b)=>(b.fin?1:0)-(a.fin?1:0)||(a.fin?a.ft-b.ft:b.w-a.w))}
function lbUI(){let s='';if(started&&phase>=3){s=stand().map((o,i)=>`<div class='${o.me?'me':''}'>${i+1}. ${o.n}${o.me?'':'  '+(o.fin?'finished':(o.w-dist-7>0?'+':'')+Math.round((o.w-dist-7)/5)*5+' m')}</div>`).join('')}if(s!==lbS){lbS=s;$('lb').innerHTML=s}}
function showRace(){const L=stand(),pl=L.findIndex(o=>o.me)+1,rw=[60,35,20,10][pl-1]||10,rxp=[120,75,45,25][pl-1]||25;PR.bank+=rw;if(pl===1)PR.wins=(PR.wins||0)+1;show(rxp);const hs=$('nb').textContent;$('st').innerHTML=L.map((o,i)=>`<div class='sr ${o.me?'me':''}'><span>${['1st','2nd','3rd','4th'][i]}  ${o.n}</span><span>${o.fin?o.ft.toFixed(1)+' s':Math.max(0,Math.round(RACE_LEN+7-o.w))+' m to go'}</span></div>`).join('');$('eh').textContent=['1ST PLACE!','2ND PLACE','3RD PLACE','4TH PLACE'][pl-1];$('nb').textContent=(hs?hs+'  ':'')+'Race time '+raceT.toFixed(1)+' s  |  Reward +'+rw+' coins'}
function tag(x0,z,t,hl){const s=F/z,x=cx+(x0+bnd(z)-camX)*s,y=hy+camH*s-2.7*s;ctx.font=(.45*s|0)+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(t).width+.5*s;ctx.fillStyle=hl?'#ffd21f':'rgba(10,10,16,.75)';ctx.fillRect(x-w/2,y-.3*s,w,.6*s);ctx.fillStyle=hl?'#1a1206':'#fff';ctx.fillText(t,x,y);ctx.textAlign='left'}
function chk4(w){const z=w-dist;if(z<1.6||z>150)return;for(let i=0;i<16;i++)for(let j=0;j<2;j++)quad([P(-8.4+i*1.05,0,z+j*.9),P(-8.4+(i+1)*1.05,0,z+j*.9),P(-8.4+(i+1)*1.05,0,z+(j+1)*.9),P(-8.4+i*1.05,0,z+(j+1)*.9)],(i+j)%2?'#f2f2f2':'#111')}
function arch(z,txt){const s=F/z,y=6.2,a=P(-9.2,y,z),b=P(9.2,y,z);ctx.strokeStyle='#d9d9e2';ctx.lineWidth=Math.max(2,.35*s);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);for(const sx of[-9.2,9.2]){const g0=P(sx,0,z),g1=P(sx,y,z);ctx.moveTo(g0[0],g0[1]);ctx.lineTo(g1[0],g1[1])}ctx.stroke();const m=P(0,y-.9,z);ctx.fillStyle='#111';ctx.fillRect(m[0]-4*s,m[1]-.6*s,8*s,1.2*s);ctx.fillStyle='#fff';ctx.font=(.9*s|0)+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt||'FINISH',m[0],m[1]);ctx.textAlign='left'}
const ROOT=[87.31,87.31,69.3,77.78],CH=[[1,1.189,1.498],[1,1.189,1.498],[1,1.26,1.498],[1,1.26,1.498]],SPS=60/142/4,
COW=[{0:523,3:523,6:415,10:523,13:622},{0:523,3:622,6:523,8:415,11:349,14:415},{0:554,3:554,6:415,10:554,13:698},{0:622,3:622,6:523,8:466,11:523,14:622}];
function nzh(t,dur,hp,g){const s=au.createBufferSource();s.buffer=nb;const f=au.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const e=au.createGain();e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(e);e.connect(mus);s.start(t,Math.random()*.5,dur+.05)}
function tone(type,f,t,dur,g,lp){const o=au.createOscillator(),e=au.createGain();o.type=type;o.frequency.value=f;if(lp){const l=au.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;o.connect(l);l.connect(e)}else o.connect(e);e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+dur);e.connect(mus);o.start(t);o.stop(t+dur+.05)}
function kick(t){const o=au.createOscillator(),e=au.createGain();o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);e.gain.setValueAtTime(.9,t);e.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(e);e.connect(mus);o.start(t);o.stop(t+.3)}
function sched(){if(!au||!mus)return;if(nx<au.currentTime-.2)nx=au.currentTime+.05;
  while(nx<au.currentTime+.12){const b=(stp>>4)&3,s=stp&15,t=nx,r=ROOT[b];
    if(s===0||s===7||s===10)kick(t);
    if(s===4||s===12){nzh(t,.18,1500,.35);tone('triangle',190,t,.12,.25)}
    if(s%2===0||(b&1&&s>13))nzh(t,.04,7000,.12);
    if(s===0||s===10){tone('sawtooth',r,t,.55,.3,420);tone('sine',r/2,t,.6,.6)}
    const cb=COW[b][s];if(cb){tone('square',cb,t,.2,.07,1800);tone('square',cb*1.5,t,.2,.05,1800)}
    if(s===0)for(const k of CH[b])tone('sawtooth',r*2*k,t,SPS*16,.05,700);
    nx+=SPS;stp++}}
function musUI(){$('mmus').textContent='Music: '+(musicOn?'ON':'OFF');$('smus').style.opacity=musicOn?1:.45}
function toggleMus(){snd();musicOn=!musicOn;if(activeUserId)save();else try{localStorage.setItem('tsMus',musicOn?1:0)}catch(e){}if(mus)mus.gain.value=musicOn?.45:0;musUI()}
let EN=[],elp,ng,lg=0,nw=false;
function pop(f,d,g){const t=au.currentTime,n=au.createBufferSource(),l=au.createBiquadFilter(),e=au.createGain();n.buffer=nb;l.type='lowpass';l.frequency.value=f;e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(l);l.connect(e);e.connect(mg);n.start(t,Math.random()*.5,d)}
function engine(on,dt){if(!au||!EN.length)return;
  const t=au.currentTime,live=started&&!over&&(on||phase===2),r=Math.min(4.99,sp/CAR().max*5),gear=r|0,rpm=on?r%1:(K.g?.8:.1),load=K.g?1:.35,f=50+rpm*90+gear*8;
  for(const[o,m]of EN)o.frequency.setTargetAtTime(f*m,t,.03);
  elp.frequency.setTargetAtTime(220+rpm*500+load*250+(nosOn?120:0),t,.05);
  gn.gain.setTargetAtTime(live?.025+.04*load:0,t,.05);
  ng.gain.setTargetAtTime(live&&nosOn?.018:0,t,.12);
  if(live&&nosOn&&!nw)pop(900,.6,.11);nw=nosOn;
  lg=gear}
function snd(){if(au)return;try{au=new(window.AudioContext||window.webkitAudioContext)();mg=au.createGain();mg.gain.value=muted?0:1;mg.connect(au.destination);
  
  const n=au.sampleRate*2,bf=au.createBuffer(1,n,au.sampleRate),d=bf.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
  const src=au.createBufferSource();src.buffer=bf;src.loop=true;const lp=au.createBiquadFilter();lp.type='lowpass';lp.frequency.value=350;const ag=au.createGain();ag.gain.value=.08;src.connect(lp);lp.connect(ag);ag.connect(mg);src.start();
  nb=au.createBuffer(1,au.sampleRate,au.sampleRate);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  mus=au.createGain();mus.gain.value=musicOn?.45:0;mus.connect(mg);
  // synthesized V12: stacked saws through distortion and a moving lowpass
  gn=au.createGain();gn.gain.value=0;gn.connect(mg);elp=au.createBiquadFilter();elp.type='lowpass';elp.Q.value=.7;elp.connect(gn);
  const ws=au.createWaveShaper(),cu=new Float32Array(512);for(let i=0;i<512;i++){const v=i/256-1;cu[i]=v*.8}ws.curve=cu;ws.connect(elp);
  EN=[[1,.35,'sawtooth'],[.5,.5,'triangle'],[1.5,.2,'triangle']].map(([m,v,ty])=>{const o=au.createOscillator(),a=au.createGain();o.type=ty;a.gain.value=v;o.connect(a);a.connect(ws);o.start();return[o,m]});
  const ns=au.createBufferSource();ns.buffer=nb;ns.loop=true;const bp=au.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1100;bp.Q.value=.8;ng=au.createGain();ng.gain.value=0;ns.connect(bp);bp.connect(ng);ng.connect(mg);ns.start();nx=au.currentTime+.1;stp=0;setInterval(sched,25)}catch(e){}}
function honk(){if(!au)return;const o=au.createOscillator(),o2=au.createOscillator(),g=au.createGain(),t=au.currentTime;o.type=o2.type='square';o.frequency.value=392+Math.random()*60;o2.frequency.value=o.frequency.value*1.26;g.gain.setValueAtTime(.015,t);g.gain.setValueAtTime(.015,t+.3);g.gain.linearRampToValueAtTime(0,t+.38);o.connect(g);o2.connect(g);g.connect(mg);o.start(t);o2.start(t);o.stop(t+.4);o2.stop(t+.4)}
function thud(){if(!au)return;const o=au.createOscillator(),g=au.createGain(),t=au.currentTime;o.type='square';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.3);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.4)}
function hit(c){thud();crashFx(c);crashes++;R.clean=0;hp=Math.max(0,100-crashes*34);sp*=CAR().id==='suv'?.78:.6;navigator.vibrate&&navigator.vibrate(120);rc=1.2;px+=Math.sign(px-c.x||1)*.5;cd=1;shake=.95;}
function upd(dt,on){if(phase===4){K.g=0;K.b=1;K.r=0;K.l=0}play=on&&!over;engine(on,dt);
  if(!on)return;
  if(over){sp=Math.max(0,sp-20*dt);drift=false;overT+=dt;if(overT>1&&!shown)show()}else{thr+=((K.g?1:0)-thr)*Math.min(1,5*dt);rc=Math.max(0,rc-dt);sp+=CAR().max*.5*CAR().ac*thr*dt*(1-.7*(sp/CAR().max)**2)*(rc>0?1.4:1);if(K.b)sp-=(K.r-K.l?8:18)*(1+((CAR().br||1)-1)*Math.min(1,sp/25))*Math.max(.3,Math.min(1,sp/6))*dt;sp-=(1-thr)*(4+sp*.08)*dt;nosOn=!!K.n&&nos>0&&phase===3;if(nosOn){sp+=22*dt;nos=Math.max(0,nos-.35*dt)}else nos=Math.min(1,nos+(drift?.3:0)*dt);sp=Math.max(0,Math.min(sp,Math.max(CAR().max*(nosOn?1.18:surf==='s'?1.25:1),sp-25*dt)));
    {const was=surf;surf=surfAt();if(surf==='m'&&CAR().ty!==6&&sp>CAR().max*.4)sp-=34*dt;else if(surf==='o'&&sp>CAR().max*.65)sp-=14*dt;else if(surf==='s'&&K.g)sp=Math.min(CAR().max*1.25,sp+18*dt);if(surf&&surf!==was)toast({m:'MUD! Slowing down',o:'OIL! Low grip',s:'SMOOTH TARMAC! Floor it'}[surf])}
    const st=K.r-K.l,tv=st*Math.min(sp,18)*.2*(K.b?1.7:1),dr=sp>14&&st&&K.b;vx+=(tv-vx)*Math.min(1,(surf==='o'?.7:dr?CAR().dr:7)*dt);px+=vx*dt;{const lm=phase>0?9.2:12.6;px=Math.max(-lm,Math.min(lm,px))}drift=!!dr&&Math.abs(vx)>.8;yaw+=((drift?st*.6:st*.1)-yaw)*Math.min(1,6*dt);roll+=(-vx*.007-roll)*Math.min(1,5*dt);if(drift){sp-=3*dt;score+=sp*dt}if(Math.abs(px)>8.7&&sp>9)sp-=18*dt}
  cd=Math.max(0,cd-dt);shake*=.9;dist+=sp*dt;score+=sp*dt*.5;pc.x=px;if(!over){const m=sp*dt;R.dist+=m;R.clean+=m;R.cm=Math.max(R.cm,R.clean);R.kmh=Math.max(R.kmh,sp*3.6);if(drift)R.drift+=dt;prog(dt);for(const r of rvs)if(phase===3&&cd<=0&&r.z>5.6&&r.z<8.6&&Math.abs(r.x-px)<1.8)hit(r);if(phase===3&&dist>=RACE_LEN){phase=4;myT=rt-t3;saveBest(myT);fp=1+rvs.filter(r=>r.fin||r.w>dist+7).length;fT=0}if(phase===4){fT+=dt;if(fT>1.8&&!shown)showRace()}}
  if(drift)for(const sx of[-.8,.8]){smoke.push({x:px+sx,z:7.3,y:.2,r:.25,a:.55,vx:-vx*.25});marks.push({x:px+sx,z:7.3,L:Math.max(.7,sp*dt*1.4)})}
  for(let i=smoke.length-1;i>=0;i--){const q=smoke[i];q.z-=sp*dt;q.x+=q.vx*dt;q.y+=dt*.7;q.r+=dt*1.3;q.a-=dt*.8;if(q.a<=0||q.z<2)smoke.splice(i,1)}
  for(let i=marks.length-1;i>=0;i--){marks[i].z-=sp*dt;if(marks[i].z<2)marks.splice(i,1)}
  if(smoke.length>200)smoke.splice(0,40);if(marks.length>500)marks.splice(0,100);
  for(const c of coins){c.z-=sp*dt;if(c.z<2)c.z=90+Math.random()*60,c.x=(Math.random()-.5)*15;if(!over&&c.z>5.8&&c.z<8.4&&Math.abs(c.x-px)<1.3){cash++;PR.bank++;PR.coins++;score+=100;c.z=90+Math.random()*60;c.x=(Math.random()-.5)*15}}}
function C(n,d,y,a=1){const m=(p,q,f)=>p.map((v,i)=>v+(q[i]-v)*f),r=dayT<.5?m(n,d,dayT*2):m(d,y,(dayT-.5)*2);return`rgba(${r[0]|0},${r[1]|0},${r[2]|0},${a})`}
function anim(b,bw,bh,t,hue){const k=b.k;ctx.save();
  if(k===1){const n=14,w=bw/n;for(let i=0;i<n;i++){const h=bh*(.25+.7*Math.abs(Math.sin(t*(2+i*.37)+b.off+i)));ctx.fillStyle=`hsl(${(hue+i*12)%360|0} 60% 50%)`;ctx.fillRect(i*w+w*.12,bh-h,w*.76,h)}}
  else if(k===2){for(let i=0;i<4;i++){const r=(t*.5+i*.25+b.off)%1;ctx.strokeStyle=`rgba(255,255,255,${(1-r)*.6})`;ctx.lineWidth=bh*.04;ctx.beginPath();ctx.arc(bw/2,bh/2,r*bh*.9,0,6.3);ctx.stroke()}}
  else if(k===3){ctx.fillStyle='rgba(255,255,255,.16)';const s=bh/6;for(let y=0;y<6;y++)for(let x=0;x<bw/s+1;x++)if((x+y+Math.floor(t*3))%2===0)ctx.fillRect(x*s,y*s,s,s)}
  ctx.restore()}
function sig(z){const s=F/z;if(s<3)return;const y=5.6,a=P(-9.8,y,z),b2=P(9.8,y,z);ctx.strokeStyle='#1d1b24';ctx.lineWidth=Math.max(1,.12*s);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1]);
  for(const sx of[-9.8,9.8]){const g0=P(sx,0,z),g1=P(sx,y,z);ctx.moveTo(g0[0],g0[1]);ctx.lineTo(g1[0],g1[1])}ctx.stroke();
  const cl=['#ff3030','#ffc020','#30ff70'],on=ls===2?0:ls===1?1:2;
  for(const hx of[-7,-2.8,2.8,7]){const p=P(hx,y-.2,z),w=.42*s,h=1.25*s;ctx.fillStyle='#0d0c12';ctx.fillRect(p[0]-w/2,p[1],w,h);
    for(let i=0;i<3;i++){const cy=p[1]+h*(.2+i*.3);ctx.fillStyle=i===on?cl[i]:'rgba(60,60,70,.8)';ctx.beginPath();ctx.arc(p[0],cy,.1*s,0,6.3);ctx.fill();if(i===on){ctx.save();ctx.globalCompositeOperation='lighter';glow(p[0],cy,.8*s,cl[i],.7);ctx.restore()}}}}
const TY=[{w:1.9,b:1.05,c:1.55,i:.36,l:.65},{w:2,b:1.25,c:1.95,i:.42,l:.75},{w:2.5,b:2.9,c:2.9,i:.5,l:.8},{w:2.1,b:2.1,c:2.5,i:.45,l:.8},{w:2,b:.95,c:1.3,i:.3,l:.55},{w:.9,b:.9,c:2,i:.3,l:.8},{w:2.7,b:1.9,c:2.8,i:.4,l:1.6}];
function body(g,x,gy,s,c,T){const w=T.w,b=T.b,h=T.c,sp4=c.ty===4,f=c.front,col=c.col;
  g.save();g.translate(x,gy);g.scale(s,s);
  const box2=(a,b,w2,h2,fl,r)=>{g.fillStyle=fl;g.beginPath();g.roundRect?g.roundRect(a,b,w2,h2,r||.1):g.rect(a,b,w2,h2);g.fill()},dot=(a,b,r,fl)=>{g.fillStyle=fl;g.beginPath();g.arc(a,b,r,0,6.3);g.fill()},line=(a,fl,lw)=>{g.strokeStyle=fl;g.lineWidth=lw;g.lineCap='round';g.beginPath();a.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
  if(c.ty===0||c.ty===1||c.ty===4){const k=T.w/360,m=sprite(c.ty,col,!!c.front,T.c/T.w);g.drawImage(m,-200*k,-400*k,400*k,420*k);g.restore();return}
  if(c.ty===5){if(c===pc&&phase>=3)g.rotate(Math.max(-.35,Math.min(.35,vx*.09)));
    box2(-.17,-.72,.34,.72,'#08080c',.16);box2(-.3,-.98,.6,.45,col);box2(-.14,-.86,.28,.08,'#ff2538',.04);
    line([[-.22,-1],[-.36,-.66],[-.3,-.38]],'#1b2030',.17);line([[.22,-1],[.36,-.66],[.3,-.38]],'#1b2030',.17);
    line([[-.26,-1.5],[-.46,-1.22],[-.4,-1]],'#14141b',.13);line([[.26,-1.5],[.46,-1.22],[.4,-1]],'#14141b',.13);
    box2(-.3,-1.66,.6,.72,'#14141b',.2);box2(-.05,-1.62,.1,.62,col,.03);dot(0,-1.84,.23,col);box2(-.16,-1.86,.32,.07,'#0c1220',.03);g.restore();return}
  if(c.ty===6){for(const e of[-1,1]){box2(e*.95-.42,-1.2,.84,1.2,'#0b0b0f',.3);for(let i=0;i<5;i++)box2(e*.95-.42,-1.08+i*.22,.84,.08,'#2a2a32',.02)}
    box2(-.6,-.8,1.2,.16,'#666a75');box2(-1.25,-2,2.5,.85,col,.2);box2(-.85,-2.75,1.7,.85,col,.25);box2(-.7,-2.62,1.4,.5,'#16223d');
    for(const e of[-1,1])box2(e*.95-.2,-1.75,.4,.2,f?'#fff6cc':'#ff2538');g.restore();return}
  const P2=(a,fill)=>{g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0]*w,-p[1]):g.moveTo(p[0]*w,-p[1]));g.closePath();g.fillStyle=fill;g.fill()};
  const M2=(a,fill)=>{P2(a,fill);P2(a.map(p=>[-p[0],p[1]]),fill)};
  const R2=(x0,y0,ww,hh,fill)=>{g.fillStyle=fill;g.fillRect(x0*w,-y0,ww*w,hh)};
  M2([[.29,.5],[.51,.5],[.52,.06],[.47,0],[.31,0],[.28,.06]],'#07070a');M2([[.33,.3],[.47,.3],[.47,.04],[.33,.04]],'#17171d');
  const hull=[[-.43,.24],[-.5,.36],[-.54,b*.7],[-.47,b*.98],[-.36,b+.04],[.36,b+.04],[.47,b*.98],[.54,b*.7],[.5,.36],[.43,.24]];
  P2(hull,col);if(!lq&&s>25){const sh=g.createLinearGradient(0,-b,0,-.24);sh.addColorStop(0,'rgba(255,255,255,.45)');sh.addColorStop(.22,'rgba(255,255,255,.05)');sh.addColorStop(.55,'rgba(0,0,0,.08)');sh.addColorStop(1,'rgba(0,0,0,.6)');P2(hull,sh)}
  const cab=[[-T.i-.11,b],[-T.i*.86,h-.07],[-T.i*.55,h],[T.i*.55,h],[T.i*.86,h-.07],[T.i+.11,b]];P2(cab,col);P2(cab,'rgba(0,0,0,.2)');
  const gl=g.createLinearGradient(-w*.3,-h,w*.3,-b);gl.addColorStop(0,'#5c7db0');gl.addColorStop(.35,'#16223d');gl.addColorStop(.5,'#3a5282');gl.addColorStop(1,'#05070d');
  P2([[-T.i-.04,b+.04],[-T.i*.78,h-.11],[T.i*.78,h-.11],[T.i+.04,b+.04]],gl);
  M2([[T.i+.1,b+.02],[.54,b+.12],[.55,b+.01],[.45,b-.02]],col);
  if(sp4){M2([[.05,h],[.11,h],[.11,h-.1],[.05,h-.1]],'#f4f4f8');M2([[.05,b],[.11,b],[.11,.5],[.05,.5]],'rgba(255,255,255,.85)')}
  if(f){M2([[.19,b*.78],[.45,b*.9],[.43,b*.68],[.23,b*.63]],'#fff6cc');P2([[-.2,b*.56],[.2,b*.56],[.27,.3],[-.27,.3]],'#08080c');M2([[.32,.52],[.46,.55],[.44,.32],[.33,.32]],'#08080c')}
  else{M2([[.17,b*.8],[.47,b*.92],[.45,b*.76],[.2,b*.7]],'#ff2538');M2([[.22,b*.79],[.43,b*.87],[.43,b*.84],[.22,b*.76]],'#ffc2b8');
    R2(-.13,b*.63,.26,.14,'#e9e9d8');P2([[-.4,.42],[.4,.42],[.34,.2],[-.34,.2]],'#0b0b10');for(let i=-2;i<3;i++)R2(i*.1-.008,.36,.016,.16,'#3a3a44');
    for(const e of[-.29,.29]){g.beginPath();g.arc(e*w,-.33,.11,0,6.3);g.fillStyle='#c9ccd4';g.fill();g.beginPath();g.arc(e*w,-.33,.07,0,6.3);g.fillStyle='#140c0a';g.fill()}}
  R2(-.46,.22,.92,.05,'#050507');
  if(sp4&&!f){M2([[.25,b],[.3,b],[.31,h-.02],[.27,h-.02]],'#111118');P2([[-.53,h+.06],[.53,h+.06],[.51,h-.05],[-.51,h-.05]],'#14141b');R2(-.53,h+.06,1.06,.025,col);M2([[.51,h+.13],[.55,h+.13],[.55,h-.13],[.51,h-.13]],col)}
  g.restore()}
function car(c){const T=TY[c.ty||0],s=F/c.z,x=cx+(c.x+bnd(c.z)-camX)*s,gy=hy+camH*s,w=T.w*s,nt=1-dayT*.8,box=c.ty===2||c.ty===3;
  if(x<-w||x>W+w||gy<0||gy-3*s>H)return;
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(x,gy,w*.6,.16*s,0,0,6.3);ctx.fill();
  if(c.ty===4){ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(x,gy);ctx.scale(1,.22);glow(0,0,w*.85,c===pc?'#19e6ff':'#c23bff',.8*nt);ctx.restore()}
  if(box){const top=gy-T.b*s,bc=c.ty===2?'#cfd3dc':'#eef0f4';ctx.fillStyle='#050509';ctx.fillRect(x-w*.45,gy-.45*s,.34*s,.45*s);ctx.fillRect(x+w*.45-.34*s,gy-.45*s,.34*s,.45*s);
    ctx.fillStyle=bc;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-w/2,top,w,(T.b-.3)*s,.3*s):ctx.rect(x-w/2,top,w,(T.b-.3)*s);ctx.fill();ctx.fillStyle='#0c1220';
    if(c.ty===2){for(let i=0;i<4;i++)ctx.fillRect(x-w/2+(.07+i*.235)*w,gy-2.6*s,.2*w,.75*s);ctx.fillStyle='#2a6fdb';ctx.fillRect(x-w/2,gy-1.5*s,w,.22*s)}else ctx.fillRect(x-.36*w,gy-1.95*s,.72*w,.55*s)}
  else body(ctx,x,gy,s,c,T);
  const br=c.cv!==undefined&&c.cv<c.v*.7,lc=c.front?'#fff2c0':'#ff2a2a',lg=c.front?'rgba(255,240,190,.3)':'rgba(255,40,40,.3)';
  ctx.save();ctx.globalCompositeOperation='lighter';for(const sx of[-.34,.34])glow(x+sx*w,gy-(box?T.l:T.b*.8)*s,(br?1.3:.8)*s,lc,(br?1:.55)*nt);
  if(c===pc&&phase>=3&&!over&&sp>CAR().max*.45){const q=sp/CAR().max;ctx.strokeStyle='#cfe6ff';ctx.lineWidth=2;ctx.globalAlpha=(q-.45)*.9;ctx.beginPath();
    for(let i=0;i<(lq?10:24);i++){const an=Math.random()*6.28,r0=.38+Math.random()*.25,r1=r0+.08+q*.18;ctx.moveTo(W/2+Math.cos(an)*r0*W,hy+Math.sin(an)*r0*H);ctx.lineTo(W/2+Math.cos(an)*r1*W,hy+Math.sin(an)*r1*H)}ctx.stroke();ctx.globalAlpha=1}
  if(c===pc&&phase>=3&&!over&&sp>CAR().max*.8)for(const e of[-.29,.29]){const r=(.25+Math.random()*.2)*s;glow(x+e*w,gy-.3*s,r*1.6,'#3b7bff',.9);glow(x+e*w,gy-.3*s,r*.7,'#ffd9a0',1)}
  const g=ctx.createLinearGradient(0,gy,0,gy+3*s);g.addColorStop(0,lg);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=nt*.7;ctx.fillStyle=g;ctx.fillRect(x-.4*w,gy,.8*w,3*s);
  if(c.taxi){ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#ffd36a';ctx.fillRect(x-.18*w,gy-(T.c+.18)*s,.36*w,.16*s)}ctx.restore()}
const vents=[{x:-10.6,o:22},{x:10.8,o:58},{x:-10.4,o:96},{x:10.6,o:128}],steam=[];
function chim(v,z){const s=F/z,x=cx+(v.x+bnd(z)-camX)*s,gy=hy+camH*s;if(x<-60||x>W+60||s<4)return;ctx.fillStyle='#e8651c';ctx.beginPath();ctx.moveTo(x-.38*s,gy);ctx.lineTo(x-.24*s,gy-1.5*s);ctx.lineTo(x+.24*s,gy-1.5*s);ctx.lineTo(x+.38*s,gy);ctx.fill();ctx.fillStyle='#f2f2f2';ctx.fillRect(x-.3*s,gy-1*s,.6*s,.22*s)}
function puff(p){const s=F/p.z,x=cx+(p.x+bnd(p.z)-camX)*s,y=hy+camH*s-p.y*s,r=p.r*s;if(r<1)return;ctx.globalAlpha=Math.max(0,p.a);ctx.fillStyle=p.c||'#cfcfd8';ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill();ctx.globalAlpha=1}
function coin(c,t){const s=F/c.z,x=cx+(c.x+bnd(c.z)-camX)*s,gy=hy+camH*s,y=gy-(1.3+Math.sin(t*3+c.x)*.12)*s,r=.5*s,fa=Math.max(0,Math.min(1,(c.z-3.5)/6));if(x<-80||x>W+80||s<2||fa<=0)return;ctx.globalAlpha=fa;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const g=ctx.createLinearGradient(0,gy-3*s,0,gy);g.addColorStop(0,'rgba(255,210,50,0)');g.addColorStop(1,'rgba(255,210,50,.2)');ctx.fillStyle=g;ctx.fillRect(x-.12*s,gy-3*s,.24*s,3*s);
  ctx.strokeStyle='rgba(255,220,80,.45)';ctx.lineWidth=Math.max(1,.06*s);ctx.beginPath();ctx.ellipse(x,gy,.6*s,.17*s,0,0,6.3);ctx.stroke();
  glow(x,y,r*1.8,'#ffd21f',.3*fa);ctx.restore();
  const w=Math.max(.15,Math.abs(Math.cos(t*3+c.x)));ctx.fillStyle='#ffd21f';ctx.strokeStyle='#fff6c2';ctx.lineWidth=Math.max(1,.08*s);ctx.beginPath();ctx.ellipse(x,y,r*w,r,0,0,6.3);ctx.fill();ctx.stroke();
  if(r>10&&w>.5){ctx.fillStyle='#8a5a00';ctx.font='bold '+r*1.3+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',x,y+r*.05);ctx.textAlign='left'}ctx.globalAlpha=1}
function coinOld(c,t){const s=F/c.z,x=cx+(c.x+bnd(c.z)-camX)*s,y=hy+camH*s-.9*s,r=.42*s;if(x<-50||x>W+50||r<1.5)return;
  ctx.save();ctx.globalCompositeOperation='lighter';glow(x,y,r*3,'#ffd34d',.5);ctx.restore();
  ctx.fillStyle='#f6c23e';ctx.beginPath();ctx.ellipse(x,y,r*Math.abs(Math.cos(t*4)),r,0,0,6.3);ctx.fill();
  if(r>12){ctx.fillStyle='#7a5200';ctx.font=r*1.2+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',x,y);ctx.textAlign='left'}}
const KM={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'g',w:'g',ArrowDown:'b',s:'b',' ':'b'};
let nos=1,nosOn=false;
const isTyping=e=>($('acctDlg')&&$('acctDlg').open)||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||'');
addEventListener('keydown',e=>{if(isTyping(e))return;if(e.key==='Shift'||e.key==='n'||e.key==='N'){K.n=1;return}if(e.key==='Enter'&&!started){startGame();return}if(e.key==='Enter'&&shown){restart();return}const k=KM[e.key];if(k){K[k]=1;snd();e.preventDefault()}});
addEventListener('keyup',e=>{if(isTyping(e))return;if(e.key==='Shift'||e.key==='n'||e.key==='N')K.n=0;const k=KM[e.key];if(k)K[k]=0});
document.querySelectorAll('.ct').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{K[k]=1;snd();b.setPointerCapture(e.pointerId);e.preventDefault()});['pointerup','pointercancel'].forEach(v=>b.addEventListener(v,()=>{K[k]=0}))});
function person(p,t){
  const s=F/p.z,x=cx+(p.x+bnd(p.z)-camX)*s,gy=hy+camH*s,h=p.h*s;if(x<-60||x>W+60||gy-h>H||gy<0)return;
  if(h<6){ctx.fillStyle=p.col;ctx.fillRect(x-.15*s,gy-h,.3*s,h);return}
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.ellipse(x,gy,.32*s,.08*s,0,0,6.3);ctx.fill();ctx.fillStyle=p.col;for(let k=0;k<3;k++){ctx.globalAlpha=.2-k*.06;ctx.fillRect(x-.2*s,gy+k*.2*s,.4*s,.2*s)}ctx.globalAlpha=1;
  const hs=p.h/1.75,sw=Math.sin(p.ph+t*Math.abs(p.v)*4.5)*.28*s;
  ctx.lineCap='round';ctx.strokeStyle='#15141c';ctx.lineWidth=.15*s;ctx.beginPath();
  ctx.moveTo(x-.08*s,gy-.85*hs*s);ctx.lineTo(x-.08*s-sw,gy);ctx.moveTo(x+.08*s,gy-.85*hs*s);ctx.lineTo(x+.08*s+sw,gy);ctx.stroke();
  ctx.strokeStyle=p.col;ctx.lineWidth=.11*s;ctx.beginPath();ctx.moveTo(x-.2*s,gy-1.45*hs*s);ctx.lineTo(x-.2*s+sw*.7,gy-.85*hs*s);ctx.moveTo(x+.2*s,gy-1.45*hs*s);ctx.lineTo(x+.2*s-sw*.7,gy-.85*hs*s);ctx.stroke();
  ctx.fillStyle=p.col;ctx.fillRect(x-.2*s,gy-1.5*hs*s,.4*s,.68*hs*s);
  ctx.fillStyle=p.skin;ctx.beginPath();ctx.arc(x,gy-1.64*hs*s,.11*s,0,6.3);ctx.fill();
  if(p.um){ctx.strokeStyle='#111';ctx.lineWidth=.03*s;ctx.beginPath();ctx.moveTo(x,gy-1.98*hs*s);ctx.lineTo(x,gy-1.55*hs*s);ctx.stroke();ctx.fillStyle=p.um;ctx.beginPath();ctx.ellipse(x,gy-1.98*hs*s,.55*s,.3*s,0,Math.PI,0);ctx.fill()}
}
function carOld(c){
  const s=F/c.z,x=cx+(c.x+bnd(c.z)-camX)*s,gy=hy+camH*s,w=1.9*s;if(x<-w||x>W+w||gy<0||gy-2*s>H)return;
  ctx.fillStyle=c.col;ctx.fillRect(x-w/2,gy-1.05*s,w,.75*s);
  const bg=ctx.createLinearGradient(0,gy-1.05*s,0,gy-.3*s);bg.addColorStop(0,'rgba(255,255,255,.3)');bg.addColorStop(.4,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=bg;ctx.fillRect(x-w/2,gy-1.05*s,w,.75*s);
  ctx.fillStyle='#e8e8c8';ctx.fillRect(x-.14*w,gy-.5*s,.28*w,.1*s);
  ctx.beginPath();ctx.moveTo(x-.45*w,gy-1.05*s);ctx.lineTo(x-.36*w,gy-1.55*s);ctx.lineTo(x+.36*w,gy-1.55*s);ctx.lineTo(x+.45*w,gy-1.05*s);ctx.fill();
  const wg=ctx.createLinearGradient(0,gy-1.5*s,0,gy-1.1*s);wg.addColorStop(0,'#3b4f7a');wg.addColorStop(1,'#05070d');ctx.fillStyle=wg;ctx.fillRect(x-.33*w,gy-1.5*s,.66*w,.4*s);
  ctx.fillStyle='#050509';ctx.fillRect(x-w/2+.1*s,gy-.35*s,.32*s,.35*s);ctx.fillRect(x+w/2-.42*s,gy-.35*s,.32*s,.35*s);
  const front=c.d<0,lc=front?'#fff6d0':'#ff2a2a';
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const sx of[-.36,.36]){glow(x+sx*w,gy-.65*s,1.3*s,lc,.6)}
  const g=ctx.createLinearGradient(0,gy,0,gy+4*s);g.addColorStop(0,front?'rgba(255,240,190,.35)':'rgba(255,40,40,.3)');g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(x-.5*w,gy,w,4*s);
  if(c.taxi)glow(x,gy-1.7*s,.7*s,'#ffd36a',.9);ctx.restore();
}
function lamp(side,z){
  const s=F/z,x=cx+(side*10.8-camX)*s,gy=hy+camH*s;ctx.strokeStyle='#26232e';ctx.lineWidth=Math.max(1,.12*s);
  ctx.beginPath();ctx.moveTo(x,gy);ctx.lineTo(x,gy-5.5*s);ctx.stroke();
  ctx.save();ctx.globalCompositeOperation='lighter';glow(x,gy-5.5*s,2.2*s,'#ffcf8a',.5*(1-dayT));ctx.restore();
}
let cop=null,copDone=0,busted=0;
function copUpd(dt){
  if(phase<3){cop=null;copDone=0;busted=0;return}
  if(phase!==3||over)return;
  if(!cop){if(!copDone&&dist>600){cop={gap:45};toast('POLICE! Stay on the gas to escape')}return}
  cop.gap+=(sp-CAR().max*({easy:.7,normal:.8,hard:.88}[PR.diff]))*dt*.8;
  if(cop.gap<=0){busted=1;over=true;overT=0;sp=0}
  else if(cop.gap>=110){cop=null;copDone=1;PR.bank+=30;save();toast('Escaped the police! +30 coins')}
}
let surf='';
// [start m, length, left x, right x, type] repeating every 600 m
const SF=[[90,45,-5.6,.0,'m'],[190,90,-8.4,8.4,'s'],[320,35,0,5.6,'o'],[410,45,2.8,8.4,'m'],[510,35,-5.6,0,'o']];
function surfAt(){const w=dist+7,m=w%600;if(phase!==3||w<60)return'';const f=SF.find(a=>m>=a[0]&&m<a[0]+a[1]&&px>a[2]&&px<a[3]);return f?f[4]:''}
function drawSurf(){if(!phase)return;const base=Math.floor(dist/600)*600;
  for(const o of[0,600])for(const[a,len,l,r,ty]of SF){const z0=base+o+a-dist,z1=Math.min(150,z0+len);if(z1<1.5||z0>150||base+o+a<60)continue;
    const L=[],R=[];for(let z=Math.max(1.5,z0);;z=Math.min(z1,z+4)){L.push(P(l+.2,0,z));R.push(P(r-.2,0,z));if(z>=z1)break}
    quad(L.concat(R.reverse()),ty==='m'?'rgba(122,78,36,.92)':ty==='o'?'rgba(4,3,10,.92)':'rgba(0,229,255,.22)');
    for(let z=z0+3;z<z1;z+=7){if(z<2)continue;const x=l+1+(r-l-2)*rnd(a+z-z0);
      if(ty==='s')quad([P(x-.5,0,z),P(x,0,z+2),P(x+.5,0,z),P(x,0,z+1)],'#7ff3ff');
      else quad([P(x-.9,0,z),P(x,0,z+1.6),P(x+.9,0,z),P(x,0,z-.8)],ty==='m'?'#4a2c12':'rgba(150,90,255,.55)')}}}
let zn=0;
const zoneAt=d=>phase<3?0:d>700&&d<1800?1:d>=1800&&d<2500?2:0;
function drawZone(){const was=zn;zn=zoneAt(dist);if(zn!==was&&phase===3)toast(['BACK IN THE CITY','SKY DECK','TUNNEL'][zn]);if(!zn)return;
  const off=dist%6,Q=(a,f)=>quad(a.map(q=>P(q[0],q[1],q[2])),f);
  const g=ctx.createLinearGradient(0,0,0,H);if(zn===1){g.addColorStop(0,'#0b1024');g.addColorStop(.5,'#8a93b5');g.addColorStop(1,'#2a3050')}else{g.addColorStop(0,'#08080d');g.addColorStop(1,'#14141c')}ctx.fillStyle=g;ctx.fillRect(-W*.2,-H*.2,W*1.4,H*1.4);
  if(zn===1){ctx.fillStyle='rgba(225,230,245,.13)';for(let i=0;i<22;i++){ctx.beginPath();ctx.ellipse((rnd(i)*1.4*W+rt*4*(i%3+1))%(W*1.3)-W*.15,hy+(rnd(i+9)-.25)*H*.3,W*(.08+rnd(i+4)*.14),H*.04,0,0,6.3);ctx.fill()}
    ctx.strokeStyle='#1b2038';for(const[x,y,r]of[[.14,.55,.16],[.86,.4,.22],[.7,.75,.08]]){ctx.lineWidth=r*W*.14;ctx.beginPath();ctx.ellipse(x*W,y*hy,r*W,r*W*.28,-.2,0,6.3);ctx.stroke()}}
  strip(-10,10,'#2b2d36');strip(-8.4,8.4,'#1c1e26');
  for(let z=150-off;z>1.5;z-=6){const b=z+6;
    Q([[-10,0,z],[10,0,z],[10,0,z+.35],[-10,0,z+.35]],'#3d404c');
    if(zn===1)for(const e of[-9.8,9.8]){Q([[e,0,z],[e,1,z],[e,1,b],[e,0,b]],'#15171f');Q([[e,.8,z],[e,1,z],[e,1,b],[e,.8,b]],'#ff2a3a')}
    else{for(const e of[-10.5,10.5]){Q([[e,0,z],[e,5.5,z],[e,5.5,b],[e,0,b]],'#23242e');Q([[e,2.2,z],[e,2.5,z],[e,2.5,b],[e,2.2,b]],'#ff9a3a')}
      Q([[-10.5,5.5,z],[10.5,5.5,z],[10.5,5.5,b],[-10.5,5.5,b]],'#101117');Q([[-10.5,5.5,z],[10.5,5.5,z],[10.5,4.8,z],[-10.5,4.8,z]],'#2e303b');Q([[-2,5.4,z+1],[2,5.4,z+1],[2,5.4,z+2.5],[-2,5.4,z+2.5]],'#dfe8ff')}}
  for(const x of[-2.8,2.8])strip(x-.07,x+.07,'rgba(200,215,255,.55)');
  drawSurf()}
const DS={t:0,pts:0,off:0,combo:0,ct:0,msg:'',mt:0,cr:0,ang:0,total:0};
const dMult=t=>t>4?5:t>2.5?3:t>1?2:1;
function driftUpd(dt){
  if(phase<3){Object.assign(DS,{t:0,pts:0,combo:0,ct:0,mt:0,cr:0,total:0});return}
  if(over)return;DS.mt-=dt;
  if(crashes>DS.cr){DS.cr=crashes;if(DS.t){DS.msg='DRIFT LOST';DS.mt=1.5}DS.t=DS.pts=DS.combo=DS.ct=0;return}
  if(drift){DS.t+=dt;DS.off=0;DS.ang=Math.min(60,Math.abs(yaw)*75);DS.pts+=sp*dt*(1+DS.ang/45)*dMult(DS.t)}
  else if(DS.t){DS.off+=dt;if(DS.off>.3){
      if(DS.t>.6){DS.combo=DS.ct>0?DS.combo+1:1;const got=Math.round((DS.pts+(DS.t>3?150:0))*(1+.25*(DS.combo-1)));score+=got;DS.total+=got;
        DS.msg=(DS.t>2.5?'PERFECT DRIFT! ':DS.t>1.5?'GREAT DRIFT ':'DRIFT ')+'+'+got+(DS.combo>1?'  COMBO '+DS.combo:'');DS.mt=2;DS.ct=4}
      DS.t=DS.pts=0}}
  else if((DS.ct-=dt)<=0)DS.combo=0}
const NM={seen:new Set(),prev:new Map(),streak:0,cr:0};
function traf(){const a=[];if(phase<3)return a;const tm=rt-t3;for(let n=0;n<60;n++){const z=160+n*110+14*tm-dist;if(z>140)break;if(z>1.7)a.push({n,z,x:[-5.6,-1.4,1.4,5.6][rnd(n*4.3+2)*4|0],ty:rnd(n*2.9)>.7?1:rnd(n*6.1)>.5?4:0,col:['#d8d8e0','#ffb000','#3a86ff','#2ec4b6'][n%4]})}return a}
function award(msg,pts){score+=pts;DS.msg=msg+'  +'+pts;DS.mt=1.5}
function nmUpd(){if(phase<3){NM.seen.clear();NM.prev.clear();NM.streak=NM.cr=0;return}if(phase!==3||over)return;
  if(crashes>NM.cr){NM.cr=crashes;NM.streak=0}
  for(const c of traf()){if(NM.seen.has(c.n))continue;const d=Math.abs(c.x-px);
    if(c.z<9&&c.z>5&&d<1.6){NM.seen.add(c.n);hit(c)}
    else if(c.z<=5){NM.seen.add(c.n);if(d<3){NM.streak++;award(NM.streak%3===0?'TRAFFIC MASTER!':d<2.2?'CLOSE CALL!':'NEAR MISS!',NM.streak%3===0?500:d<2.2?250:100)}}}
  rvs.forEach((o,i)=>{if(NM.prev.get(i)>7&&o.z<=7&&Math.abs(o.x-px)>1.6)award('CLEAN OVERTAKE!',150);NM.prev.set(i,o.z)})}
const FX={t:0,type:0,dir:1,n:0,bits:[]};
function crashFx(c){FX.t=1.4;FX.type=FX.n++%3;FX.dir=Math.sign(px-c.x)||1;shake=.6;flash=Math.max(flash,.5);
  const col=[['#fff3a0','#ffb020','#ff5a10'],['#9aa0aa','#d8dde8','#ff2a3a'],['#555','#888','#bbb']][FX.type];
  FX.bits=Array.from({length:lq?18:36},()=>{const a=-Math.PI*Math.random(),v=120+Math.random()*420;return{x:0,y:0,vx:Math.cos(a)*v-FX.dir*120,vy:Math.sin(a)*v,c:col[Math.random()*3|0],s:2+Math.random()*(FX.type===2?16:6),life:.5+Math.random()*.7}});
  try{if(navigator.vibrate)navigator.vibrate([120,40,80]);for(const g of navigator.getGamepads?navigator.getGamepads():[])g&&g.vibrationActuator&&g.vibrationActuator.playEffect('dual-rumble',{duration:300,strongMagnitude:1,weakMagnitude:.6})}catch(e){}}
function drawFx(dt){if(FX.t<=0)return;const age=1.4-FX.t,x=cx+(px-camX)*F/pcz,y=hy+camH*F/pcz-50;
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);
  for(const b of FX.bits){if(age>b.life)continue;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=700*dt;ctx.globalAlpha=1-age/b.life;
    if(FX.type===0){ctx.strokeStyle=b.c;ctx.lineWidth=b.s*.5;ctx.beginPath();ctx.moveTo(x+b.x,y+b.y);ctx.lineTo(x+b.x-b.vx*.04,y+b.y-b.vy*.04);ctx.stroke()}
    else if(FX.type===1)ctx.fillStyle=b.c,ctx.fillRect(x+b.x,y+b.y,b.s*1.6,b.s);
    else{ctx.fillStyle=b.c;ctx.globalAlpha*=.5;ctx.beginPath();ctx.arc(x+b.x*.4,y+b.y*.25-age*60,b.s*(1+age*2),0,6.3);ctx.fill()}}
  ctx.globalAlpha=1;ctx.restore();FX.t-=dt}
const PA={col:['#c1121f','#2b6cff','#1fb84a','#f2b705','#ff1f8f','#6a3df0','#e8e8ee','#15151d'],rim:['#c9ced8','#ffd21f','#ff2a3a','#35d0ff','#222228'],neon:['#00e5ff','#ff1f8f','#39ff14','#ffb000','#a060ff']};
function custUI(){const id=CAR().id,u=cust(id);return `<p class='tip'><b>${INFO[id]}</b> · drag the car to rotate it</p>`+[['col','Paint'],['rim','Rims'],['neon','Neon']].map(([k,n])=>`<div class='cr'><em>${n}</em>${PA[k].map(v=>`<button data-c='${k}' data-v='${v}' aria-label='${n} ${v}' class='chip ${u[k]===v?'on':''}' style='background:${v}'></button>`).join('')}</div>`).join('')+`<div class='cr'>${[['en','Engine'],['br','Brakes'],['dr','Drift']].map(([k,n])=>`<button class='up' data-u='${k}' ${u[k]>=3?'disabled':''}>${n} ${u[k]}/3${u[k]<3?' · '+25*(u[k]+1)+' coins':''}</button>`).join('')}</div>`}
const PV={a:.7,x:null,c:null};
function pvDraw(c){const k=$('pv');if(!k||!k.getContext)return;PV.c=c;const g=k.getContext('2d'),u=cust(c.id),t=tune(c),ty=c.ty,ca=Math.cos(PV.a),sa=Math.sin(PV.a),S=ty===6?46:56,faces=[];
  g.clearRect(0,0,300,130);const pt=(x,y,z)=>{const Z=x*sa+z*ca;return[150+(x*ca-z*sa)*S,(ty===6?110:104)-y*S+Z*S*.25,Z]};
  const add=(pts,fill,bias)=>faces.push({p:pts,fill,d:pts.reduce((n,q)=>n+q[2],0)/pts.length+(bias||0)});
  const prism=(pr,w,col,bias)=>{for(const e of[-w,w])add(pr.map(q=>pt(q[0],q[1],e)),col,bias);pr.forEach((q,i)=>{const n=pr[(i+1)%pr.length];add([pt(q[0],q[1],-w),pt(n[0],n[1],-w),pt(n[0],n[1],w),pt(q[0],q[1],w)],col,bias)})};
  const lift=ty===6?.75:0,up=pr=>pr.map(q=>[q[0],q[1]+lift]),bike=ty===5,r=ty===6?.72:bike?.48:.42;
  if(bike){prism([[-1,.6],[.9,.6],[1.1,1.05],[.2,1.15],[-.9,.95]],.18,t.col);prism([[-.45,1.1],[.15,1.1],[.6,1.75],[.2,1.95]],.22,'#1a1a24',.05);prism([[.3,1.9],[.65,1.85],[.75,2.15],[.4,2.25]],.18,t.col,.1)}
  else{prism(up([[-2,.35],[2,.35],[2.05,.72],[1.1,.95],[-1.9,1],[-2,.8]]),.85,t.col);prism(up(ty===1?[[-1.85,.98],[1,.98],[.55,1.75],[-1.8,1.75]]:[[-1.15,.96],[.85,.96],[.2,1.48],[-.65,1.48]]),.7,'#1b2a4a',.05);if(ty===4)prism([[-2.05,1.2],[-1.65,1.2],[-1.65,1.3],[-2.05,1.3]],.9,'#111',.3);
    for(const z of[-.55,.55])for(const[x,col]of[[2.06,'#fff6cc'],[-2.02,'#ff2538']])add([pt(x,.6+lift,z-.2),pt(x,.6+lift,z+.2),pt(x,.74+lift,z+.2),pt(x,.74+lift,z-.2)],col,.4)}
  for(const x of[-1.3,1.3])for(const z of bike?[0]:[-.9,.9])for(const[rr,col,o]of[[r,'#0b0b0f',0],[r*.6,u.rim||'#c9ced8',.01],[r*.18,'#333',.02]]){const e=z+(z<0?-o:o||0)+(bike?(ca>0?o:-o):0);add(Array.from({length:12},(_,i)=>pt(x+Math.cos(i*.524)*rr,r+Math.sin(i*.524)*rr,e)),col,o*30+(bike?.3:0))}
  g.save();g.globalAlpha=.55;g.fillStyle=u.neon||'#00e5ff';g.shadowColor=g.fillStyle;g.shadowBlur=18;g.beginPath();g.ellipse(150,ty===6?112:106,115,13,0,0,6.3);g.fill();g.restore();
  faces.sort((a,b)=>a.d-b.d);for(const f of faces){g.beginPath();f.p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.fillStyle=f.fill;g.fill();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.stroke()}}
{const k=$('pv'),b=$('pbody');if(k&&k.addEventListener){k.style.touchAction='none';k.style.cursor='grab';k.addEventListener('pointerdown',e=>{PV.x=e.clientX;k.setPointerCapture&&k.setPointerCapture(e.pointerId)});k.addEventListener('pointermove',e=>{if(PV.x===null||!PV.c)return;PV.a+=(e.clientX-PV.x)*.012;PV.x=e.clientX;pvDraw(PV.c)});for(const n of['pointerup','pointercancel'])k.addEventListener(n,()=>PV.x=null)}
  b&&b.addEventListener&&b.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('[data-c],[data-u]');if(!h)return;const u=cust(CAR().id),d=h.dataset;if(d.c)u[d.c]=d.v;else{const cost=25*(u[d.u]+1);if(u[d.u]>=3)return;if(PR.bank<cost){toast('Not enough coins');return}PR.bank-=cost;u[d.u]++}save();applyCar();openPn('car')})}
const today=()=>new Date().toDateString();
const DY=()=>{const d=PR.daily||(PR.daily={claim:'',n:0,date:'',got:{},own:{},on:{}});if(d.date!==today()){d.date=today();d.got={}}return d};
const GOALS=[['dr','Drift for 20 seconds in one run',()=>R.drift>=20],['co','Collect 15 coins in one run',()=>cash>=15],['cl','Finish a race without crashing',()=>dist>=RACE_LEN&&!crashes],['bt','Beat at least one rival',()=>dist>=RACE_LEN&&placeNow()<4],['sp','Reach 180 km/h',()=>R.kmh>=180]];
const todays=()=>{const k=new Date().getDate();return[0,1,2].map(i=>GOALS[(k+i*2)%5])};
const STY=[['trail','Neon trail',60],['smoke','Pink drift smoke',40],['plate','Racing number plate',30],['lamps','Blue headlights',40],['skin','Gold racing stripes',80]];
const RW=['20 coins','40 coins','Gold paint','60 coins','Phantom exclusive car'];
function dayClaim(){const d=DY();if(d.claim===today())return;const i=d.n%5;
  if(i===2){if(!PA.col.includes('#d4af37'))PA.col.push('#d4af37');d.gold=1}else if(i===4){if(PR.cars.includes('phantom'))PR.bank+=100;else PR.cars.push('phantom')}else PR.bank+=[20,40,0,60][i];
  d.n++;d.claim=today();save();toast('Daily reward: '+RW[i])}
function dayUI(){const d=DY(),done=d.claim===today(),i=(done?d.n-1:d.n)%5;
  return `<p class='tip'>Bank: <b>${PR.bank}</b> coins</p><div class='cr'>${RW.map((r,k)=>`<div class='dc ${k===i?'now':''}'>Day ${k+1}<br><b>${r}</b>${k<i||(done&&k===i)?' \u2713':''}</div>`).join('')}</div><button class='up' data-day='claim' ${done?'disabled':''}>${done?'Claimed today':'Claim reward'}</button>`
  +`<p class='tip'>Today's challenges (+30 coins each)</p>`+todays().map(g=>`<div class='row'><span>${g[1]}</span><b>${d.got[g[0]]?'\u2713 Done':'Open'}</b></div>`).join('')
  +`<p class='tip'>Style shop</p>`+STY.map(([k,n,c])=>`<div class='row'><span>${n}</span><button class='up' data-sty='${k}'>${d.own[k]?(d.on[k]?'On':'Off'):c+' coins'}</button></div>`).join('')}
function dayUpd(){if(phase<3)return;const d=DY();for(const g of todays())if(!d.got[g[0]]&&g[2]()){d.got[g[0]]=1;PR.bank+=30;addXp(60,true);save();toast('Daily challenge done: '+g[1]+'  +30 coins · +60 XP')}}
{CARS.push({id:'phantom',n:'Phantom (Day 5 reward)',ty:4,col:'#15151d',cost:99999,max:70,dr:1.6,br:2});if(PR.daily&&PR.daily.gold)PA.col.push('#d4af37');
  const b=$('pbody');b&&b.addEventListener&&b.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('[data-day],[data-sty]');if(!h)return;const d=DY(),k=h.dataset.sty;
    if(!k)dayClaim();else if(d.own[k])d.on[k]=!d.on[k];else{const c=STY.find(x=>x[0]===k)[2];if(PR.bank<c){toast('Not enough coins');return}PR.bank-=c;d.own[k]=d.on[k]=1}save();openPn('day')})}
function styDraw(x,gy,s){const on=DY().on,two=CAR().ty===5?[0]:[-.6,.6],add=()=>ctx.globalCompositeOperation='lighter';
  ctx.save();
  if(on.lamps){add();ctx.fillStyle='rgba(60,170,255,.14)';for(const e of two){ctx.beginPath();ctx.moveTo(x+e*s,gy-.8*s);ctx.lineTo(x+e*s*.9-.5*s,gy-2.3*s);ctx.lineTo(x+e*s*.9+.5*s,gy-2.3*s);ctx.fill()}}
  if(on.trail&&sp>12){add();ctx.lineWidth=.1*s;ctx.lineCap='round';for(const e of two){ctx.strokeStyle='rgba(255,40,170,.75)';ctx.beginPath();ctx.moveTo(x+e*s,gy-.45*s);ctx.lineTo(x+e*s*1.5,gy+s*Math.min(2.5,sp/25));ctx.stroke()}}
  if(on.smoke&&drift){ctx.fillStyle='rgba(255,90,200,.28)';for(let i=0;i<10;i++){const a=(rt*2.2+i*.1)%1;ctx.beginPath();ctx.arc(x+(i%2?1:-1)*s*(1+a*.9),gy-a*s*.7,s*(.15+a*.45),0,6.3);ctx.fill()}}
  ctx.globalCompositeOperation='source-over';
  if(on.skin&&CAR().ty!==5){ctx.fillStyle='#d4af37';for(const e of[-.2,.1])ctx.fillRect(x+e*s,gy-1.05*s,.1*s,.5*s)}
  if(on.plate){ctx.fillStyle='#fff';ctx.fillRect(x-.36*s,gy-.62*s,.72*s,.2*s);ctx.fillStyle='#111';ctx.font='bold '+.17*s+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('DRIFT 07',x,gy-.515*s)}
  ctx.restore()}
const SPR={};
function sprite(ty,col,front,ratio){const key=ty+col+front;if(SPR[key])return SPR[key];const m=document.createElement('canvas');m.width=400;m.height=420;const g=m.getContext('2d');SPR[key]=m;
  const H=360*Math.max(.62,Math.min(1,ratio)),X=u=>200+u*180,Y=v=>400-v*H,suv=ty===1,sport=ty===4;
  const path=(a)=>{g.beginPath();g.moveTo(X(a[0][0]),Y(a[0][1]));for(const q of a.slice(1))q.length>2?g.quadraticCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3])):g.lineTo(X(q[0]),Y(q[1]));g.closePath()};
  const lin=(v0,v1,st)=>{const l=g.createLinearGradient(0,Y(v0),0,Y(v1));st.forEach(q=>l.addColorStop(q[0],q[1]));return l};
  const fill=(a,f)=>{path(a);g.fillStyle=f;g.fill()},ell=(u,v,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(X(u),Y(v),rx,ry,0,0,6.3);g.fill()};
  const paint=(a,v0,v1)=>{fill(a,col);fill(a,lin(v0,v1,[[0,'rgba(0,0,0,.72)'],[.35,'rgba(0,0,0,.25)'],[.62,'rgba(255,255,255,.02)'],[.86,'rgba(255,255,255,.38)'],[1,'rgba(255,255,255,.08)']]));const l=g.createLinearGradient(X(-1),0,X(1),0);[[0,'rgba(0,0,0,.6)'],[.18,'rgba(0,0,0,0)'],[.3,'rgba(255,255,255,.22)'],[.42,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']].forEach(q=>l.addColorStop(q[0],q[1]));fill(a,l)};
  const sh=g.createRadialGradient(200,400,20,200,400,200);sh.addColorStop(0,'rgba(0,0,0,.85)');sh.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(0,340);g.scale(1,.15);g.fillStyle=sh;g.fillRect(0,0,400,800);g.restore();
  for(const e of[-1,1]){fill([[e*.64,.0],[e*.96,0],[e*1.01,.05,e*1,.34],[e*.64,.36]],'#08080a');g.strokeStyle='#23232a';g.lineWidth=2;for(let i=1;i<6;i++){g.beginPath();g.moveTo(X(e*(.66+i*.055)),Y(0));g.lineTo(X(e*(.66+i*.055)),Y(.2));g.stroke()}}
  const top=suv?1:.97,belt=suv?.58:.6;
  paint([[-.8,belt],[-.62,belt+.12,-.54,top-.06],[-.48,top,0,top],[.48,top,.54,top-.06],[.62,belt+.12,.8,belt]],belt,top);
  const glass=suv?[[-.68,.66],[-.52,.92],[-.46,.95,0,.95],[.46,.95,.52,.92],[.68,.66]]:[[-.66,.63],[-.46,.89],[-.4,.93,0,.93],[.4,.93,.46,.89],[.66,.63]];
  fill(glass,lin(.62,.95,[[0,'#05070d'],[.55,'#16243c'],[1,'#6f8fb8']]));
  g.save();path(glass);g.clip();for(const e of[-1,1]){ell(e*.24,.66,24,30,'rgba(0,0,0,.75)');ell(e*.24,.76,15,13,'rgba(0,0,0,.75)')}fill([[-.5,.6],[-.22,1],[-.04,1],[-.32,.6]],'rgba(190,220,255,.2)');fill([[.14,.6],[.42,1],[.48,1],[.2,.6]],'rgba(190,220,255,.12)');g.restore();
  for(const e of[-1,1]){paint([[e*.76,belt+.04],[e*.82,belt+.15,e*.97,belt+.12],[e*1.02,belt+.04,e*.92,belt+.02]],belt,belt+.15)}
  paint([[-.93,.15],[-1.04,.3,-.99,.48],[-.95,.6,-.78,belt+.03],[0,belt+.08,.78,belt+.03],[.95,.6,.99,.48],[1.04,.3,.93,.15],[0,.1,-.93,.15]],.12,belt+.06);
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.5;path([[-.76,belt+.01],[0,belt+.065,.76,belt+.01]]);g.stroke();
  g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;path([[-.6,belt],[-.64,.44,-.5,.42],[0,.4,.5,.42],[.64,.44,.6,belt]]);g.stroke();
  fill([[-.9,.27],[-.6,.3],[.6,.3],[.9,.27],[.82,.08],[.5,.05],[-.5,.05],[-.82,.08]],lin(.05,.3,[[0,'#050506'],[1,'#22232a']]));
  for(let i=-3;i<=3;i++)fill([[i*.11-.012,.05],[i*.11-.006,.19],[i*.11+.006,.19],[i*.11+.012,.05]],'#3b3d46');
  if(!front)for(const e of(suv?[-.62]:sport?[-.68,-.52,.52,.68]:[-.62,.62])){ell(e,.16,15,11,'#c9ced8');ell(e,.16,11,8,'#4a4d55');ell(e,.155,9,6,'#050505')}
  g.save();g.globalCompositeOperation='source-atop';for(const[u,c]of[[-.82,'255,40,170'],[.82,'0,220,255']]){const l=g.createRadialGradient(X(u),Y(.45),2,X(u),Y(.45),90);l.addColorStop(0,'rgba('+c+',.35)');l.addColorStop(1,'rgba('+c+',0)');g.fillStyle=l;g.fillRect(0,0,400,420)}g.restore();
  g.fillStyle='rgba(255,255,255,.7)';for(const[u,v,w]of[[-.55,belt+.035,34],[.3,belt+.055,48],[-.15,top-.012,40]]){g.beginPath();g.ellipse(X(u),Y(v),w,1.6,0,0,6.3);g.fill()}
  g.shadowBlur=18;
  for(const e of[-1,1]){const l=[[e*.93,.54],[e*.7,.555],[e*.46,.52],[e*.48,.46],[e*.72,.45],[e*.95,.43]];g.shadowColor=front?'#cfe6ff':'#ff1a2a';fill(l,front?'#eef6ff':lin(.43,.56,[[0,'#5a0008'],[1,'#c9101f']]));g.strokeStyle=front?'#fff':'#ff7a80';g.lineWidth=3.5;path([[e*.9,.515],[e*.72,.525],[e*.52,.5]]);g.stroke();g.beginPath();g.moveTo(X(e*.9),Y(.47));g.lineTo(X(e*.72),Y(.48));g.stroke()}
  g.shadowBlur=0;
  if(front){fill([[-.42,.48],[.42,.48],[.34,.32],[-.34,.32]],'#07070a');g.strokeStyle='#555a66';g.lineWidth=1.5;for(let i=1;i<4;i++){g.beginPath();g.moveTo(X(-.38),Y(.32+i*.04));g.lineTo(X(.38),Y(.32+i*.04));g.stroke()}
    for(const e of[-1,1]){fill([[e*.88,.34],[e*.55,.3],[e*.5,.14],[e*.82,.17]],'#050507');g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=2;path([[e*.2,.5],[e*.34,belt+.04]]);g.stroke();g.strokeStyle='#08080a';g.lineWidth=4;path([[e*.05,.64],[e*.4,.69]]);g.stroke()}
    fill([[-.45,.24],[.45,.24],[.4,.12],[-.4,.12]],'#040406');fill([[-.96,.1],[.96,.1],[.9,.045],[-.9,.045]],'#2b2e38')}
  else{g.shadowColor='#ff1a2a';g.shadowBlur=8;fill([[-.46,.515],[.46,.515],[.46,.495],[-.46,.495]],'#ff2a3a');g.shadowBlur=0}
  g.fillStyle='#e9ebf0';g.fillRect(X(-.2),Y(.43),72,H*.09);g.fillStyle='#14161c';g.font='bold '+(H*.065|0)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('TSQ·07',200,Y(.385));
  if(sport&&!front){for(const e of[-.52,.52])fill([[e-.03,.66],[e-.015,.8],[e+.015,.8],[e+.03,.66]],'#101014');fill([[-.98,.82],[-.9,.86],[.9,.86],[.98,.82],[.9,.785],[-.9,.785]],lin(.78,.86,[[0,'#050507'],[1,'#3a3d48']]));for(const e of[-1,1])fill([[e*.94,.9],[e*1.02,.9],[e*1.01,.74],[e*.95,.74]],'#0b0b0f')}
  return m}
let WX='rain',wxSet=0;
function drawWet(){if(phase<3){wxSet=0;return}if(!wxSet){wxSet=1;WX=['rain','rain','fog','clear'][Math.random()*4|0];toast({rain:'Rainy night',fog:'Foggy night',clear:'Clear night'}[WX])}
  if(WX!=='rain'||zn===2)return;ctx.save();ctx.globalCompositeOperation='lighter';
  const C2=['255,40,150','0,220,255','255,170,30','150,80,255'];
  for(let i=0;i<(lq?7:16);i++){const z=60-((dist+i*4.1)%60)+2,x=(rnd(i+2)-.5)*15,c=C2[i%4];if(z<3)continue;quad([P(x-.25,0,z),P(x+.25,0,z),P(x+.5,0,z*.7),P(x-.5,0,z*.7)],`rgba(${c},.13)`);
    if(i%2){const a=[];for(let n=0;n<10;n++)a.push(P(x*.6+Math.cos(n*.628)*1.6,0,z+Math.sin(n*.628)*1.1));if(z>4)quad(a,'rgba(130,170,255,.13)')}}
  ctx.restore()}
function drawHud(){
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineCap='round';
  const txt=(t,x,y,z,c)=>{ctx.font=z+'px "Bebas Neue",Impact,sans-serif';ctx.fillStyle=c||'#fff';ctx.fillText(t,x,y)},panel=(x,y,w,h)=>{ctx.fillStyle='rgba(8,8,14,.65)';ctx.fillRect(x,y,w,h)};
  if(nosOn){shake=Math.max(shake,.12);const R0=Math.max(W,H);ctx.strokeStyle='rgba(170,225,255,.22)';for(let i=0;i<46;i++){const a=Math.random()*6.3,r=R0*(.3+Math.random()*.25),l=R0*(.08+Math.random()*.2);ctx.lineWidth=1+Math.random()*3;ctx.beginPath();ctx.moveTo(W/2+Math.cos(a)*r,hy+Math.sin(a)*r);ctx.lineTo(W/2+Math.cos(a)*(r+l),hy+Math.sin(a)*(r+l));ctx.stroke()}
    }
  if(WX==='rain'&&zn!==2){ctx.strokeStyle='rgba(180,205,255,.3)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<(lq?50:130);i++){const x=Math.random()*W,y=Math.random()*H;ctx.moveTo(x,y);ctx.lineTo(x-5,y+22+sp*.3)}ctx.stroke()}
  if(WX==='fog'&&zn!==2){const f=ctx.createLinearGradient(0,hy-H*.15,0,hy+H*.18);f.addColorStop(0,'rgba(170,180,210,0)');f.addColorStop(.5,'rgba(170,180,210,.45)');f.addColorStop(1,'rgba(170,180,210,0)');ctx.fillStyle=f;ctx.fillRect(0,hy-H*.15,W,H*.33)}
  // position, time, distance
  const tm=Math.max(0,rt-t3),cX=W<=640?86:W/2;panel(cX-70,66,140,58);txt('P'+placeNow()+'/4',cX-38,89,32,'#ffd21f');txt((tm/60|0)+':'+(tm%60).toFixed(1).padStart(4,'0'),cX+28,89,24);txt(DS.t>.2?'DRIFT x'+dMult(DS.t)+'  '+Math.round(DS.pts):Math.max(0,RACE_LEN-dist|0)+' M  ·  '+crashes+' CRASH',cX,113,14,DS.t>.2?'#ffd21f':'#bbb');
  // speedometer with nitro arc
  const x=W-170,y=H-175,r=58,a0=Math.PI*.75,sw=Math.PI*1.5,f=Math.min(1,sp/(CAR().max*1.18));
  const arc=(rad,to,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,rad,a0,a0+sw*to);ctx.stroke()};
  ctx.fillStyle='rgba(8,8,14,.65)';ctx.beginPath();ctx.arc(x,y,r+14,0,6.3);ctx.fill();
  arc(r,1,'#333',8);if(f>0)arc(r,f,f>.85?'#ff3b3b':'#ff8a2a',8);arc(r+10,1,'#222',4);if(nos>0)arc(r+10,nos,'#35d0ff',4);
  txt(Math.round(sp*3.6),x,y-6,40);txt('KM/H',x,y+19,13,'#bbb');txt('GEAR '+(1+(Math.min(4.99,sp/CAR().max*5)|0)),x,y+40,16,'#ffd21f');
  // minimap: road ahead and rivals
  const mX=16,mY=H-250,d0=itg(dist),at=m=>[mX+55+(itg(dist+m)-d0-m*hd(dist))*.6,mY+108-m*.33];
  panel(mX,mY,110,120);ctx.strokeStyle='#777';ctx.lineWidth=8;ctx.beginPath();for(let m=0;m<=300;m+=10){const q=at(m);ctx[m?'lineTo':'moveTo'](Math.max(mX+6,Math.min(mX+104,q[0])),q[1])}ctx.stroke();
  const dot=(m,c)=>{const q=at(Math.max(0,Math.min(300,m)));ctx.fillStyle=c;ctx.beginPath();ctx.arc(Math.max(mX+6,Math.min(mX+104,q[0])),q[1],4,0,6.3);ctx.fill()};
  for(const o of rvs)dot(o.z-7,o.col||'#ff4d6d');dot(0,'#ffd21f');
  if(cop){const on=Math.floor(rt*4)%2;ctx.fillStyle=on?'rgba(255,40,60,.35)':'rgba(40,110,255,.35)';ctx.fillRect(0,0,10,H);ctx.fillRect(W-10,0,10,H);panel(cX-70,128,140,28);txt('POLICE '+Math.ceil(cop.gap)+' M BEHIND',cX,143,18,on?'#ff5a6a':'#6ab0ff')}
  extras(txt);
  const dy=H*.3;{const cX=W/2;
}
  ctx.restore();
}
function frame(now){dist0=dist;
  const rdt=Math.min(.05,(now-last)/1000),dt=rdt*(FX.t>.9?.35:1);fe+=((now-last)/1000-fe)*.04;if(!lq&&now>4000&&fe>.024){lq=true;rs()}last=now;const t=now/1000,el=!started?0:reduce?99:(now-t0)/1000;
  const p=Math.min(el/7,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  camH=2.4+82*Math.pow(1-e,1.6);F=Math.min(W*.62,H*1.1);hy=H*(.3+.16*e);{const k=Math.min(2.8,.22*H*7/F)*e;camH+=k;hy-=k*F/7*.85}if(phase===1){const u=Math.min(1,rt/3.8);camH=7-2.5*u;F*=1.6;hy=H*.66-camH*F/11}
  const spk=phase>=3?Math.max(0,sp/CAR().max-.3)/.7:0;F*=1-.18*spk;camH-=.6*spk;smx+=(mx-smx)*.06;zoff=0;msUI();racePh(dt);lbUI();dayT+=(todT-dayT)*Math.min(1,2.5*dt);{const ph=t%18;ls=ph<9?0:ph<11.5?1:2}if(!started){sp=11;dist+=sp*dt}else if(p<1){sp=11*(1-e);dist+=sp*dt}upd(dt,p>=1&&phase>=3);dist0=dist;driftUpd(dt);nmUpd();copUpd(dt);dayUpd();if(phase===3&&!over){px-=(hd(dist+9)-hd(dist+5))/4*sp*sp*.09*dt;px=Math.max(-9.2,Math.min(9.2,px))}if(au&&started&&!muted&&Math.random()<dt/40)honk();camX=phase===1?(Math.min(1,rt/3.8)-.5)*3:px*.75;cx=W/2+(smx-.5)*W*.02+Math.sin(t*.9)*3*e+(Math.random()-.5)*(shake*14+spk*spk*5);hy+=Math.sin(t*1.3)*1.5*e;
  const alt=Math.round(camH);t2.textContent=!started||(phase===3&&!over)?'':phase===1?'Meet the field':phase===2?'Get ready':p<1?'Descending, '+alt+' m above the avenue':over?'Game over':score<1?'Ready. Hold GAS, then steer and hold BRAKE while turning to drift.':'P'+placeNow()+'/4  |  '+(drift?'DRIFT!  ':'')+Math.round(sp*3.6)+' km/h  |  Crashes '+crashes+'  |  '+Math.max(0,RACE_LEN-dist|0)+' m left  |  Cash '+cash+'  |  Score '+(score*D.mult|0);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.translate(W/2,H/2);ctx.rotate(roll);ctx.scale(1.06,1.06);ctx.translate(-W/2,-H/2);
  let g=ctx.createLinearGradient(0,0,0,hy);g.addColorStop(0,C([9,5,32],[40,50,110],[88,160,235]));g.addColorStop(.7,C([42,16,64],[150,70,100],[140,195,245]));g.addColorStop(1,C([122,35,82],[245,150,90],[215,232,248]));ctx.fillStyle=g;ctx.fillRect(0,0,W,hy+1);
  if(dayT>.05){const sx=W*.72,sy=hy*.55,sr=Math.min(W,H)*.05;ctx.save();ctx.globalCompositeOperation='lighter';glow(sx,sy,sr*5,dayT>.7?'#fff6d8':'#ff9a50',.7*dayT);ctx.restore();ctx.fillStyle=dayT>.7?'#fffbe8':'#ffb070';ctx.beginPath();ctx.arc(sx,sy,sr,0,6.3);ctx.fill()}
  ctx.fillStyle=C([11,9,20],[40,34,48],[90,94,100]);ctx.fillRect(0,hy,W,H-hy);
  // end tower
  {const A=P(-13.5,62,142),Q=P(13.5,0,142);ctx.fillStyle=C([26,18,38],[70,60,80],[120,125,140]);ctx.fillRect(A[0],A[1],Q[0]-A[0],Q[1]-A[1]);
   const a=P(-11,50,142),c=P(11,22,142),hu=(t*40)%360,gg=ctx.createLinearGradient(a[0],0,c[0],0);gg.addColorStop(0,`hsl(${hu|0} 55% 36%)`);gg.addColorStop(1,`hsl(${(hu+90)%360|0} 55% 42%)`);
   ctx.fillStyle=gg;ctx.fillRect(a[0],a[1],c[0]-a[0],c[1]-a[1]);
   ctx.fillStyle='#fff';ctx.font=(c[1]-a[1])*.6+'px "Bebas Neue",Impact,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TIMES SQUARE',(a[0]+c[0])/2,(a[1]+c[1])/2);ctx.textAlign='left'}
  // ground
  strip(-13.5,13.5,C([42,38,48],[80,72,80],[150,150,156]));
  strip(-8.4,8.4,C([28,26,36],[52,48,56],[78,78,86]));
  zoff=-(dist%6);for(let z=4;z<(phase>0?4:150);z+=6){quad([P(-.18,0,z),P(-.06,0,z),P(-.06,0,z+3.2),P(-.18,0,z+3.2)],'#e6b800');quad([P(.06,0,z),P(.18,0,z),P(.18,0,z+3.2),P(.06,0,z+3.2)],'#e6b800');
    for(const lx of[-5.6,-2.8,2.8,5.6])quad([P(lx-.06,0,z),P(lx+.06,0,z),P(lx+.06,0,z+2.2),P(lx-.06,0,z+2.2)],'#cfcfd8')}
  zoff=-(dist%135);if(19+zoff<2)zoff+=135;for(let x=-8;x<(phase>0?-8:8);x+=1.2)quad([P(x,0,16),P(x+.6,0,16),P(x+.6,0,19),P(x,0,19)],'#d9d9e2');zoff=0;drawSurf();marks3();for(const m of marks)quad([P(m.x-.13,0,m.z),P(m.x+.13,0,m.z),P(m.x+.13,0,m.z+m.L),P(m.x-.13,0,m.z+m.L)],'rgba(4,4,8,.9)');if(phase>0){chk4(10);chk4(RACE_LEN+10);dress()}
  // buildings, far to near
  for(const side of[-1,1])for(let i=9;i>=0;i--){
    const b=blocks.find(q=>q.side===side&&q.i===i),x=side*13.5;zoff=-(dist%135);if(b.z2+zoff<2)zoff+=135;
    if(camH>b.h)quad([P(x,b.h,b.z1),P(x+side*26,b.h,b.z1),P(x+side*26,b.h,b.z2),P(x,b.h,b.z2)],C([22,17,31],[50,46,60],[110,112,125]));
    const f=[P(x,0,b.z1),P(x,b.h,b.z1),P(x,b.h,b.z2),P(x,0,b.z2)];
    quad(f,`hsl(${b.hue|0} ${28-dayT*8|0}% ${13+dayT*30|0}%)`);
    ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=1;ctx.beginPath();for(let y=3.4;y<b.h;y+=3.4){const a=P(x,y,b.z1),c=P(x,y,b.z2);ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1])}ctx.stroke();
    quad([P(x,b.h-.9,b.z1),P(x,b.h-.9,b.z2),P(x,b.h,b.z2),P(x,b.h,b.z1)],C([43,36,51],[70,62,75],[120,120,130]));
    ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;ctx.beginPath();for(const zz of[b.z1,b.z2]){const a=P(x,0,zz),c=P(x,b.h,zz);ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1])}ctx.stroke();
    ctx.beginPath();for(const w of lq?[]:b.win){const [zc,yc]=w;const q=[P(x,yc-.8,zc-.55),P(x,yc+.8,zc-.55),P(x,yc+.8,zc+.55),P(x,yc-.8,zc+.55)];if(w[2]||rnd(zc*7.3+yc*3.1+b.i*5+b.side+Math.floor(t*.35))>.93)continue;ctx.moveTo(q[0][0],q[0][1]);for(let k=1;k<4;k++)ctx.lineTo(q[k][0],q[k][1]);ctx.closePath()}
    ctx.fillStyle=C([201,161,95],[175,145,110],[120,160,195]);ctx.fill();
    ctx.beginPath();for(const w of lq?[]:b.win){if(!w[2])continue;const zc=w[0],yc=w[1],q=[P(x,yc-.8,zc-.55),P(x,yc+.8,zc-.55),P(x,yc+.8,zc+.55),P(x,yc-.8,zc+.55)];ctx.moveTo(q[0][0],q[0][1]);for(let k=1;k<4;k++)ctx.lineTo(q[k][0],q[k][1]);ctx.closePath()}
    ctx.fillStyle=C([106,160,181],[110,150,175],[150,185,215]);ctx.fill();
    for(const bd of b.bb)board(side,bd,t);
    quad(f,C([70,25,80],[150,90,100],[185,210,235],Math.min(.88,Math.max(b.z1+zoff,0)/150)));
    if(b.z1+zoff<80){const m=P(side*6,0,b.mid),bd=b.bb[0],hh=(bd.hue+t*bd.sp)%360;ctx.save();ctx.globalCompositeOperation='lighter';quad([P(side*2,0,b.z1+1),P(side*8.2,0,b.z1+1),P(side*8.2,0,b.z2-1),P(side*2,0,b.z2-1)],`hsla(${hh|0},60%,45%,${.05*(1-dayT)})`);ctx.restore();ctx.save();ctx.globalCompositeOperation='lighter';glow(m[0],m[1],14*F/Math.max(b.mid+zoff,2),`hsl(${(bd.hue+t*bd.sp)%360|0} 60% 45%)`,.1*(1-dayT));ctx.restore()}
  }
  // haze
  g=ctx.createLinearGradient(0,hy-H*.12,0,hy+H*.12);g.addColorStop(0,C([200,60,120],[240,150,110],[225,238,250],0));g.addColorStop(.5,C([200,60,120],[240,150,110],[225,238,250],.22+dayT*.1));g.addColorStop(1,C([200,60,120],[240,150,110],[225,238,250],0));ctx.fillStyle=g;ctx.fillRect(0,hy-H*.12,W,H*.24);
  // movers
  zoff=0;for(const c of cars){{let tg=c.v*D.tv;const wz=c.z+dist,gap=((16-wz)%135+135)%135;if(ls>0&&gap<30&&(ls===2||gap>8))tg=Math.max(0,Math.min(c.v,(gap-2.5)*.7));
    for(const o of cars)if(o!==c&&o.x===c.x){const dz=o.z-c.z;if(dz>0&&dz<11)tg=Math.min(tg,Math.max(0,o.cv*Math.min(1,(dz-4)/5)))}
    c.cv+=(tg-c.cv)*Math.min(1,3*dt)}c.z+=(c.cv-sp)*dt;if(c.z<2)c.z+=LEN;if(c.z>2+LEN)c.z-=LEN;if(play&&cd<=0&&c.z>5.6&&c.z<8.6&&Math.abs(c.x-px)<(c.ty===2?2.2:1.8))hit(c)}
  for(const q of people){q.z+=(q.v-sp)*dt;if(q.z<2)q.z+=125;if(q.z>127)q.z-=125}
  for(const v of vents){let z=v.o-(dist%135);if(z<2)z+=135;if(z<100&&Math.random()<dt*9)steam.push({x:v.x+(Math.random()-.5)*.2,z:z,y:1.5,r:.25,a:.4,vx:(Math.random()-.5)*.4,c:'#e9eef5'})}
  for(let i=steam.length-1;i>=0;i--){const q=steam[i];q.z-=sp*dt;q.x+=q.vx*dt;q.y+=dt*1.5;q.r+=dt*.8;q.a-=dt*.22;if(q.a<=0||q.z<2)steam.splice(i,1)}
  if(steam.length>260)steam.splice(0,60);
  {const ax=((t*22)%(W+160))-80,ay=hy*.28+Math.sin(t*.3)*8;ctx.fillStyle=Math.floor(t*2)%2?'#ff3b3b':'rgba(255,255,255,.9)';ctx.fillRect(ax,ay,2.5,2.5);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(ax+10,ay+1,1.5,1.5)}
  drawZone();drawWet();
  const items=[];
  for(const c of cars)items.push([c.z,()=>car(c)]);
  for(const r of rvs)if(r.z>2&&r.z<140)items.push([r.z,()=>car(r)]);
  if(phase===1){for(const r of rvs)items.push([r.z-.01,()=>tag(r.x,r.z,r.n,0)]);items.push([10.99,()=>tag(px,11,'YOU',1)])}
  {const z=RACE_LEN+10-dist;if(phase>0&&z>2&&z<150)items.push([z,()=>arch(z)])}
  {const z=10-dist;if(phase>0&&z>2&&z<150)items.push([z,()=>arch(z,'START')])}
  for(const c of coins)if(c.z>2)items.push([c.z,()=>coin(c,t)]);
  pcz=phase===1?11:7;pc.z=pcz;pc.front=phase===1;items.push([pcz,()=>{const s=F/pcz,x=cx+(px+bnd(pcz)-camX)*s,gy=hy+camH*s;ctx.save();ctx.translate(x,gy);ctx.transform(1,0,-yaw*.5,1,0,0);ctx.rotate(yaw*.15+(FX.t>0?Math.sin((1.4-FX.t)*14)*.4*FX.dir*(FX.t/1.4)**2:0));if(FX.t>0&&FX.t<.7&&(FX.t*12|0)%2)ctx.globalAlpha=.45;ctx.translate(-x,-gy);{const nc=cust(PR.sel).neon;if(nc){ctx.save();ctx.globalAlpha=.55;ctx.fillStyle=nc;ctx.shadowColor=nc;ctx.shadowBlur=24;ctx.beginPath();ctx.ellipse(x,gy,1.3*s,.22*s,0,0,6.3);ctx.fill();ctx.restore()}}car(pc);if(phase!==1)styDraw(x,gy,s);ctx.restore()}]);
  for(const p of smoke)if(p.z>2)items.push([p.z,()=>puff(p)]);
  if(!zn)for(const p of steam)if(p.z>2)items.push([p.z,()=>puff(p)]);
  if(!zn)for(const v of vents){let z=v.o-(dist%135);if(z<2)z+=135;if(z<100)items.push([z,()=>chim(v,z)])}
  {let z=21-(dist%135);if(z<2)z+=135;if(z<110&&!phase)items.push([z,()=>sig(z)])}
  if(!zn)for(let pi=0;pi<people.length;pi+=lq?2:1){const q=people[pi];items.push([q.z,()=>person(q,t)])}
  if(!zn)for(const s of[-1,1])for(let z=6-(dist%11);z<130;z+=11)if(z>1.6)items.push([z,()=>lamp(s,z)]);
  if(cop&&cop.gap<15){const z=3.6+(15-cop.gap)*.2,x=px+(px>0?-2.6:2.6);items.push([z,()=>{car({ty:0,col:'#15151d',x,z});const k=F/z,sx=cx+(x+bnd(z)-camX)*k,sy=hy+camH*k-1.8*k;ctx.save();ctx.globalCompositeOperation='lighter';glow(sx,sy,k,Math.floor(rt*4)%2?'#ff2a3a':'#2a6aff',.9);ctx.restore()}])}
  if(nosOn)items.push([pcz-.05,()=>{const k=F/pcz,x=cx+(px+bnd(pcz)-camX)*k,y=hy+camH*k-.45*k;ctx.save();ctx.globalCompositeOperation='lighter';
    for(const e of(CAR().ty===5?[0]:[-.55,.55]))for(const[w,l,c]of[[.3,1.7,'rgba(20,90,255,.6)'],[.18,1.2,'rgba(60,200,255,.8)'],[.08,.7,'#fff']]){const len=l*k*(.8+Math.random()*.4),X=x+e*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(X-w*k,y);ctx.quadraticCurveTo(X-w*k,y+len*.5,X+e*k*.3,y+len);ctx.quadraticCurveTo(X+w*k,y+len*.5,X+w*k,y);ctx.fill()}ctx.restore()}]);
  for(const c of traf())if(c.z>2)items.push([c.z,()=>car(c)]);
  items.sort((a,b)=>b[0]-a[0]);for(const it of items)it[1]();
  ctx.globalAlpha=1;ctx.strokeStyle='rgba(200,215,255,.3)';ctx.lineWidth=1;ctx.beginPath();
  for(const r of rain){r.y+=r.v*dt;r.x-=r.v*dt*.08;if(r.y>H||r.x<0){r.y=-30;r.x=Math.random()*W}ctx.moveTo(r.x,r.y);ctx.lineTo(r.x+r.l*.08,r.y+r.l)}ctx.stroke();
  if(!lq)bloom();
  const vg=ctx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${.6-dayT*.38})`);ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(!lq){ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.1;ctx.translate(Math.random()*128|0,Math.random()*128|0);ctx.fillStyle=npat;ctx.fillRect(-128,-128,W+128,H+128);ctx.restore()}
  if(flash>0){ctx.globalAlpha=1;ctx.fillStyle='rgba(255,255,255,'+flash+')';ctx.fillRect(-20,-20,W+40,H+40);flash=Math.max(0,flash-dt*3)}
  ctx.globalAlpha=1;
  drawFx(rdt);if(started&&phase>=3&&!over)drawHud();
  requestAnimationFrame(frame);
}
// ===== Local Accounts, Save Backup & Profile Switcher =====
(function(){
  const dlg=$('acctDlg');
  if(!dlg)return;
  const K_LIST='tsAccounts',K_ACTIVE='tsActiveUser';
  const toHex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
  function mkSalt(){const b=new Uint8Array(16);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(b);else for(let i=0;i<16;i++)b[i]=Math.random()*256|0;return toHex(b)}
  function sha256JS(str){
    const bytes=new TextEncoder().encode(str),l=bytes.length,bitLen=l*8;
    const len=Math.ceil((l+9)/64)*64,m=new Uint8Array(len);m.set(bytes);m[l]=0x80;
    const dv=new DataView(m.buffer);dv.setUint32(len-8,Math.floor(bitLen/4294967296),false);dv.setUint32(len-4,bitLen>>>0,false);
    const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
    const rotr=(v,n)=>(v>>>n)|(v<<(32-n)),w=new Uint32Array(64);
    for(let i=0;i<len;i+=64){
      for(let j=0;j<16;j++)w[j]=dv.getUint32(i+j*4,false);
      for(let j=16;j<64;j++){const s0=rotr(w[j-15],7)^rotr(w[j-15],18)^(w[j-15]>>>3),s1=rotr(w[j-2],17)^rotr(w[j-2],19)^(w[j-2]>>>10);w[j]=(w[j-16]+s0+w[j-7]+s1)>>>0}
      let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
      for(let j=0;j<64;j++){
        const S1=rotr(e,6)^rotr(e,11)^rotr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[j]+w[j])>>>0;
        const S0=rotr(a,2)^rotr(a,13)^rotr(a,22),maj=(a&b)^(a&c)^(b&c),t2=(S0+maj)>>>0;
        h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
      }
      h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
    }
    return [h0,h1,h2,h3,h4,h5,h6,h7].map(x=>x.toString(16).padStart(8,'0')).join('');
  }
  async function hashPass(pass,salt,algo){
    const raw=salt+':'+pass;
    if(algo!=='js'&&window.crypto&&crypto.subtle){
      try{const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));return 'wc:'+toHex(new Uint8Array(buf))}catch(e){}
    }
    return 'js:'+sha256JS(raw);
  }
  async function verifyPass(pass,salt,stored){
    if(typeof stored!=='string')return false;
    const algo=stored.startsWith('js:')?'js':'wc';
    return (await hashPass(pass,salt,algo))===stored;
  }
  function setActiveId(id){activeUserId=id||'';try{localStorage.setItem(K_ACTIVE,activeUserId)}catch(e){}}
  function readGuestSave(){
    let gp=null,gtk=1,gtod=0,gm=false,gmu=true,ga=null,gt=null;
    try{gp=JSON.parse(localStorage.getItem('tsProg'))}catch(e){}
    try{gtk=+localStorage.getItem('tsTrack')||1}catch(e){}
    try{const v=localStorage.getItem('tsTod');gtod=v!==null?+v:0}catch(e){}
    try{gm=localStorage.getItem('tsMute')==='1'}catch(e){}
    try{gmu=localStorage.getItem('tsMus')!=='0'}catch(e){}
    try{ga=JSON.parse(localStorage.getItem('tsGhostA'))}catch(e){}
    try{gt=JSON.parse(localStorage.getItem('tsGhostT'))}catch(e){}
    return{prog:normPR(gp),track:gtk>1?1.8:1,tod:[0,.5,1].includes(gtod)?gtod:0,muted:gm,musicOn:gmu,ghosts:{A:ga,T:gt}};
  }
  function syncGoldPaint(){
    const has=PA.col.indexOf('#d4af37');
    if(PR.daily&&PR.daily.gold){if(has<0)PA.col.push('#d4af37')}
    else if(has>=0)PA.col.splice(has,1);
  }
  function applySave(snap){
    const s=snap&&typeof snap==='object'?snap:{};
    PR=normPR(s.prog||s);
    TK=+s.track>1?1.8:1;
    TI[0]=0;for(let i=0;i<420;i++)TI[i+1]=TI[i]+hd(i+.5);
    todT=[0,.5,1].includes(+s.tod)?+s.tod:0;dayT=todT;
    muted=!!s.muted;if(mg)mg.gain.value=muted?0:1;
    musicOn=s.musicOn!==false;if(mus)mus.gain.value=musicOn?.45:0;
    ghostMem={A:s.ghosts&&s.ghosts.A||null,T:s.ghosts&&s.ghosts.T||null};
    GB=readGhost(gKey());
    D=DIFF[PR.diff]||DIFF.normal;
    syncGoldPaint();
    applyCar();difUI();todUI();trkUI();sndUI();musUI();newMissions();menuUI();
    if($('pn').classList.contains('on')){const onTab=document.querySelector('.tabs button.on');openPn(onTab?onTab.dataset.t:'car')}
  }
  function clearMsgs(){$('siErr').textContent='';$('suErr').textContent='';$('acctMsg').textContent=''}
  function setAuthTab(tab){
    const isSI=tab==='si';
    $('tabSI').classList.toggle('on',isSI);$('tabSI').setAttribute('aria-pressed',isSI);
    $('tabSU').classList.toggle('on',!isSI);$('tabSU').setAttribute('aria-pressed',!isSI);
    $('signInForm').hidden=!isSI;$('signUpForm').hidden=isSI;
    clearMsgs();
    (isSI?$('siUser'):$('suUser')).focus();
  }
  function hasGuestProgress(){
    const g=readGuestSave().prog;
    return g.games>0||g.bank>0||g.coins>0||g.xp>0||g.cars.length>1||Object.keys(g.ach||{}).length>0;
  }
  function renderProfileList(){
    const all=loadAccounts(),list=Object.values(all).sort((a,b)=>(b.lastLogin||0)-(a.lastLogin||0));
    $('acctListWrap').hidden=!list.length;
    $('acctList').innerHTML=list.map(u=>{
      const lv=lvInfo(u.save&&u.save.prog&&u.save.prog.xp||0).lv;
      const best=Math.max(0,...Object.values((u.save&&u.save.prog&&u.save.prog.rec&&u.save.prog.rec.score)||{easy:0}).map(x=>x|0));
      return `<button type="button" class="acct-prof" data-pick="${esc(u.displayName)}"><span>${esc(u.displayName)}</span><small>Lv ${lv} · Best ${best}</small></button>`;
    }).join('');
  }
  function renderDialog(){
    clearMsgs();$('delConfirm').hidden=true;
    const signed=!!activeUser;
    $('acctGuest').hidden=signed;$('acctSigned').hidden=!signed;
    if(signed){
      const lv=lvInfo(PR.xp||0),best=Math.max(0,PR.rec.score.easy|0,PR.rec.score.normal|0,PR.rec.score.hard|0);
      const achDone=AC.filter(a=>PR.ach[a[0]]).length;
      $('pAv').textContent=(activeUser.displayName.trim()[0]||'D').toUpperCase();
      $('pName').textContent=activeUser.displayName;
      $('pLv').textContent='Lv '+lv.lv+' · '+lv.cur+' / '+lv.need+' XP ('+(PR.xp||0)+' total)';
      $('pXpBar').style.width=lv.pct+'%';
      $('pStats').innerHTML=[
        ['Bank',PR.bank+' coins'],
        ['Best Score',best],
        ['Achievements',achDone+'/'+AC.length],
        ['Cars Owned',PR.cars.length+'/'+CARS.length],
        ['Race Wins',PR.wins||0],
        ['Runs Played',PR.games||0]
      ].map(([k,v])=>`<div><em>${k}</em><b>${v}</b></div>`).join('');
    }else{
      $('suMigWrap').hidden=!hasGuestProgress();
      renderProfileList();
    }
  }
  function openAcct(){renderDialog();if(!dlg.open)dlg.showModal();if(!activeUser)$('siUser').focus()}
  $('acctBtn').onclick=openAcct;
  $('tabSI').onclick=()=>setAuthTab('si');
  $('tabSU').onclick=()=>setAuthTab('su');
  dlg.querySelectorAll('.pw-tog').forEach(btn=>{
    btn.onclick=()=>{
      const inp=$(btn.dataset.pw),show=inp.type==='password';
      inp.type=show?'text':'password';
      btn.textContent=show?'Hide':'Show';
      btn.setAttribute('aria-pressed',show);
      btn.setAttribute('aria-label',show?'Hide password':'Show password');
    };
  });
  $('acctList').onclick=e=>{
    const b=e.target.closest('[data-pick]');if(!b)return;
    setAuthTab('si');$('siUser').value=b.dataset.pick;$('siPass').value='';$('siPass').focus();
  };
  $('signInForm').onsubmit=async e=>{
    e.preventDefault();clearMsgs();
    const name=$('siUser').value.trim(),pass=$('siPass').value;
    if(!name||!pass){$('siErr').textContent='Enter your username and password.';return}
    const key=name.toLowerCase(),all=loadAccounts();
    const found=Object.values(all).find(u=>u.username===key);
    if(!found||!(await verifyPass(pass,found.salt,found.hash))){$('siErr').textContent='Wrong username or password.';return}
    save();
    found.lastLogin=Date.now();saveAccounts(all);
    activeUser=found;setActiveId(found.id);
    applySave(found.save);
    $('siPass').value='';
    renderDialog();toast('Welcome back, '+found.displayName+'!');
  };
  $('signUpForm').onsubmit=async e=>{
    e.preventDefault();clearMsgs();
    const name=$('suUser').value.trim(),pass=$('suPass').value;
    if(name.length<2){$('suErr').textContent='Username must be at least 2 characters.';return}
    if(pass.length<4){$('suErr').textContent='Password / PIN must be at least 4 characters.';return}
    const key=name.toLowerCase(),all=loadAccounts();
    if(Object.values(all).some(u=>u.username===key)){$('suErr').textContent='That username already exists. Sign in instead.';return}
    const salt=mkSalt(),hash=await hashPass(pass,salt);
    const id='u_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);
    const seed=($('suMig').checked&&hasGuestProgress())?readGuestSave():{prog:normPR(null),track:1,tod:todT,muted,musicOn,ghosts:{A:null,T:null}};
    const rec={id,username:key,displayName:name,salt,hash,createdAt:Date.now(),lastLogin:Date.now(),save:seed};
    all[id]=rec;
    if(!saveAccounts(all)){$('suErr').textContent='Could not save profile (browser storage full).';return}
    activeUser=rec;setActiveId(id);
    applySave(seed);
    $('suUser').value='';$('suPass').value='';
    renderDialog();toast('Account created! Welcome, '+rec.displayName);
  };
  $('signOutBtn').onclick=()=>{
    save();
    activeUser=null;setActiveId('');
    applySave(readGuestSave());
    renderDialog();setAuthTab('si');toast('Signed out — playing as Guest');
  };
  $('delStartBtn').onclick=()=>{$('delConfirm').hidden=false;$('delNoBtn').focus()};
  $('delNoBtn').onclick=()=>{$('delConfirm').hidden=true};
  $('delYesBtn').onclick=()=>{
    if(!activeUserId)return;
    const all=loadAccounts(),name=activeUser?activeUser.displayName:'profile';
    delete all[activeUserId];saveAccounts(all);
    activeUser=null;setActiveId('');
    applySave(readGuestSave());
    renderDialog();setAuthTab('si');toast('Deleted profile: '+name);
  };
  function exportSave(){
    const payload={game:'Times Square Drift',version:1,exportedAt:new Date().toISOString(),profile:activeUser?activeUser.displayName:'Guest',save:snapshotSave()};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const a=document.createElement('a'),slug=(payload.profile.replace(/[^\p{L}\p{N}_-]+/gu,'-')||'driver').toLowerCase();
    a.href=URL.createObjectURL(blob);a.download='times-square-drift-'+slug+'.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
    $('acctMsg').textContent='Save exported as JSON.';
  }
  $('expGuest').onclick=exportSave;$('expUser').onclick=exportSave;
  $('impGuest').onclick=()=>$('impFile').click();$('impUser').onclick=()=>$('impFile').click();
  $('impFile').onchange=async e=>{
    const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
    try{
      const raw=JSON.parse(await f.text());
      const snap=raw&&raw.save&&typeof raw.save==='object'?raw.save:raw;
      if(!snap||typeof snap!=='object'||(!snap.prog&&!snap.rec))throw new Error('Invalid save file');
      if(activeUserId){
        applySave(snap);save();
      }else{
        PR=normPR(snap.prog||snap);
        TK=+snap.track>1?1.8:1;todT=[0,.5,1].includes(+snap.tod)?+snap.tod:0;dayT=todT;
        muted=!!snap.muted;musicOn=snap.musicOn!==false;
        if(snap.ghosts){if(snap.ghosts.A)writeGhost('A',snap.ghosts.A);if(snap.ghosts.T)writeGhost('T',snap.ghosts.T)}
        try{localStorage.setItem('tsProg',JSON.stringify(PR));localStorage.setItem('tsTrack',TK);localStorage.setItem('tsTod',todT);localStorage.setItem('tsMute',muted?1:0);localStorage.setItem('tsMus',musicOn?1:0)}catch(err){}
        applySave(readGuestSave());
      }
      renderDialog();$('acctMsg').textContent='Save imported successfully!';toast('Save imported!');
    }catch(err){$('acctMsg').textContent='Could not import: choose a valid Times Square Drift JSON save.'}
  };
  // Fallback light dismiss for browsers without <dialog closedby="any">
  if(!('closedBy' in HTMLDialogElement.prototype)){
    const outside=ev=>{const r=dlg.getBoundingClientRect();return ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom};
    let downOut=false;
    dlg.addEventListener('pointerdown',ev=>{downOut=outside(ev)});
    dlg.addEventListener('pointerup',ev=>{if(downOut&&outside(ev))dlg.close()});
  }
  dlg.addEventListener('close',()=>{dlg.returnValue='';menuUI()});
  // Boot: restore last signed-in local account if present
  try{
    const id=localStorage.getItem(K_ACTIVE)||'',all=loadAccounts();
    if(id&&all[id]){activeUserId=id;activeUser=all[id];applySave(activeUser.save)}
    else{setActiveId('');menuUI()}
  }catch(e){menuUI()}
})();
requestAnimationFrame(frame);
