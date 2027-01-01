const S=['8 Noyabr','M.Əcəmi','Avtovağzal','Xocasən'],$=id=>document.getElementById(id);
let gun=0,tab=0,st=0,tr=81,z=250;
const f=m=>{let x=Math.floor(m)%1440;return String(x/60|0).padStart(2,0)+':'+String(x%60).padStart(2,0)+(m%1?'½':'')};
let E=[];
for(let d=422;d<=1257;d+=5){let s=d%30,n,full=1;
 if([7,27].includes(d%60)||d%60==47){n=d<600?83:86;full=0}
 else if([17,37,57].includes(d%60)){n=d<750?81:83;full=0}
 else n=s==2?85:s==12?82:84;
 const a=(i,t,to)=>E.push({i,t,n,to});
 a(0,d,full?S[3]:S[2]);a(1,d+2.5,full?S[3]:S[2]);
 if(full){a(2,d+5.5,S[3]);a(3,d+15,S[0]);a(2,d+21.5,S[0]);a(1,d+24.5,S[0])}else{a(2,d+11.5,S[0]);a(1,d+14.5,S[0])}}
E.sort((a,b)=>a.t-b.t);
const btn=(l,on,fn)=>`<button class="${on?'on':''}" onclick="${fn}">${l}</button>`;
const tbl=(h,r)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(x=>'<tr>'+x.map(y=>'<td>'+y+'</td>').join('')+'</tr>').join('')+'</table>';
const DP=[[407,86],[587,83],[737,81],[1286,84],[1384,82]];
const L=E.filter(e=>e.i==0).map(e=>({t:e.t,n:e.n,k:e.to==S[3]?1:0}));
for(const [t,n] of DP){const x=L.find(e=>e.t==t);if(x){x.n=n;x.k=2}else L.push({t,n,k:2})}
const NT='86 82 83 84 82 86 81 83 86 82 83 81 82 86 81 83 86 82 83 81 84 86 81 83 86 84 83 81 84 86 81 83'.split(' '),NK='10121010101010101210101010100100';
[...NK].forEach((k,i)=>{const t=[1267, 1272, 1279, 1286, 1293, 1300, 1307, 1314, 1321, 1328, 1335, 1342, 1349, 1356, 1363, 1370, 1377, 1384, 1391, 1398, 1405, 1412, 1419, 1426, 1432, 1439, 1446, 1452, 1459, 1465, 1474, 1480][i],n=+NT[i],x=L.find(e=>e.t==t);if(x){x.n=n;x.k=+k}else L.push({t,n,k:+k})});
L.sort((a,b)=>a.t-b.t);
const K=['Avtovağzal dalanı','Xocasən','Depo','Avtovağzalda qalır'];let flt=-1,all=false;
const tag=k=>`<span class="p p${k}">${K[k]}</span>`;
let ac,on=false,done='',wl;
async function lock(){try{wl=await navigator.wakeLock.request('screen')}catch(e){}}
function beep(k,w=0){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 const N=k==1?[[660,0,.18],[880,.22,.18],[1100,.44,.3],[660,1,.18],[880,1.22,.18],[1100,1.44,.3],[660,2,.18],[880,2.22,.18],[1100,2.44,.3]]:[[440,0,.8],[330,.9,.8],[440,1.8,.8],[330,2.7,.8]];
 for(const [hz,at,len] of N){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+w+at;o.type=k==1?'square':'sawtooth';o.frequency.value=hz;g.gain.value=.3;o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len)}
 if(!w)try{navigator.vibrate(k==1?[150,100,150,100,150]:[800,300,800])}catch(e){}}
function sig(){on=!on;$('sb').textContent=on?'Siqnal: ON':'Siqnal: OFF';$('sb').className=on?'on':'';if(on){beep(1);beep(2,3.5);lock()}else{$('al').innerHTML='';try{wl.release()}catch(e){}}}
document.addEventListener('visibilitychange',()=>{if(on&&!document.hidden)lock()});
setInterval(()=>{if(!on||gun!=bugun())return;sec();const d=new Date(),now=d.getHours()*60+d.getMinutes()+d.getSeconds()/60+(d.getHours()<2?1440:0);const x=L.find(e=>e.k>0&&e.k<3&&now>=e.t+2.5&&now<e.t+3.5);if(x&&done!=x.t){done=x.t;beep(x.k);$('al').innerHTML=`<div class="k"><b>${x.n}</b>Əcəmidən ${f(x.t+2.5)} ${tag(x.k)}</div>`;setTimeout(()=>$('al').innerHTML='',90000)}},1000);
let sx=null;let P={a:'+',b:'+',2:'+',6:'+',5:'+',4:'+',3:'+',1:'+'};function go(x){const q=$('zs');sx=x/3900*q.scrollWidth-q.clientWidth/2;q.scrollLeft=sx}
function sw(n){P[n]=P[n]=='+'?'−':'+';draw()}
function sxem(c){
 let g='';
 const ln=d=>g+=`<path d="${d}" stroke="#888" stroke-width="13" fill="none" stroke-linejoin="round"/>`;
 const tx=(x,y,t,z=26,f='currentColor')=>g+=`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" fill="${f}">${t}</text>`;
 const box=(x,y,w,h,f)=>g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
 ln('M0 730H1125M1175 730H3850');if(P[2]=='+')ln('M1120 730H1180');ln('M0 1090H1115');ln('M1085 967H1100L1160 1090H3850');ln('M722 857H945');ln('M968 882L1022 942');ln('M1045 967H1100');ln(P[6]=='+'?'M940 857H980':'M945 857L968 882');ln(P[3]=='+'?'M1015 967H1050':'M1022 942L1045 967');ln('M722 967H1020');ln('M968 940L1022 887');ln('M975 857H1100L1175 730');
 if(P[1]=='+')ln('M1112 1090H1162');
 g+='<rect x="1310" y="740" width="112" height="345" fill="#777" opacity=".45"/>';tx(1366,925,'Avtovağzal',22);
 for(const x of [710,]){box(x,838,16,38,'#e6c200');box(x,946,16,38,'#e6c200')}
 tx(755,822,'Dalan 4');tx(755,930,'Dalan 3');tx(60,622,'Yol II');tx(60,1180,'Yol I');tx(300,900,'← Xocasən / Depo');
 for(const [n,x] of [[8,210],[10,475],[12,815],[14,1245],[16,1366],[18,1475]])tx(x,762,n,20);
 for(const [n,x] of [[7,210],[9,495],[11,810],[13,1213],[15,1366],[17,1470]])tx(x,1070,n,20);
 const lamp=(x,y,n)=>{if(y==723||y==724)y=708;for(let i=0;i<n;i++)g+=`<circle cx="${x+i*17}" cy="${y}" r="8" fill="none" stroke="#888" stroke-width="3"/>`};
 const sv=(x,y,n)=>{box(x-34,y-18,68,34,'#111');tx(x,y+7,n,21,'#fff')};
 sv(60,663,'C2');lamp(18,698,4);sv(66,780,'E2');lamp(80,746,4);
 sv(648,680,'AV18');lamp(545,708,4);sv(988,698,'AV16');lamp(992,764,3);sv(1282,670,'AV12');sv(1402,672,'18');lamp(1242,723,5);lamp(1394,724,2);
 sv(75,1022,'C1');lamp(20,1053,4);sv(74,1137,'E1');lamp(85,1108,4);sv(330,1140,'AV17');lamp(345,1112,4);
 sv(980,1057,'AV15');lamp(985,1113,5);sv(1255,1018,'AV11');lamp(1248,1066,3);lamp(1420,1115,2);sv(1428,1152,'17');
 sv(848,834,'AV2');lamp(843,884,3);sv(846,1025,'AV1');lamp(843,990,3);
 for(const [n,x,y,top,right,num=n] of [[2,1088,756,'+',0],[1,1083,1045,'−',0],[6,901,873,'+',0],[5,901,923,'−',0],[4,1058,875,'+',1],[3,1058,925,'−',1],['a',3308,756,'+',1,2],['b',3405,1045,'−',0,1]]){
  const bx=x+(right?18:0),cx=x+(right?0:18);
  g+=`<g onclick="sw('${n}')" style="cursor:pointer">`;box(bx,y,17,36,'#1f45d6');tx(bx+8.5,y+24,num,18,'#fff');
  [top,top=='+'?'−':'+'].forEach((v,i)=>{box(cx,y+i*18,17,17,P[n]==v?(v=='+'?'#22c33a':'#f5e342'):'#bbb');tx(cx+8.5,y+i*18+16,v,22,'#000')});g+='</g>'}
 const lit=(x,y,i,f)=>g+=`<circle cx="${x+i*17}" cy="${y==723||y==724?708:y}" r="9" fill="${f}" stroke="#000" stroke-width="2"/>`;
 const Y='#14c832',W='#fff';
 for(const e of L){const q=c-e.t-5.5;if(q<0||q>=2)continue;
  if(e.k==0)lit(1242,723,2,W);else{lit(1242,723,2,Y);lit(545,708,1,Y);lit(18,698,1,Y)}}
 for(const e of U){const q=c-e.t;
  if(q>=-.5&&q<.5)lit(1420,1115,1,Y);
  if(e.k==0){if(q>=-2&&q<-1)lit(843,884,1,W)}else if(q>=-4&&q<-2){lit(345,1112,1,Y);lit(985,1113,1,Y)}}
 for(const [x,name] of [[2245,'Əcəmi'],[3135,'8 Noyabr']]){g+=`<rect x="${x}" y="740" width="120" height="345" fill="#777" opacity=".45"/>`;tx(x+60,925,name,24)}
 for(const [n,x] of [[20,1850],[22,2115],[24,2305],[26,2445],[28,2750],[30,3060],[32,3195],[34,3450],[36,3670],[38,3800]])tx(x,762,n,20);
 for(const [n,x] of [[19,1850],[21,2115],[23,2305],[25,2445],[27,2750],[29,3060],[31,3195],[33,3300],[35,3650],[37,3800]])tx(x,1070,n,20);
 if(P.a=='−')ln('M3320 730L3345 790');if(P.b=='−')ln('M3455 1030L3490 1090');ln('M3345 790L3455 1030');
 lamp(2195,724,2);lamp(2420,724,2);lamp(2100,1115,2);lamp(2385,1115,3);lamp(3070,724,3);sv(3085,670,'AJ');lamp(3255,764,3);sv(3270,810,'A');
 lamp(3540,724,3);sv(3560,680,'B3-24');lamp(3750,764,1);lamp(3060,1115,3);lamp(3255,1115,3);sv(3280,1155,'B3-25');lamp(3510,1066,5);sv(3545,1025,'B');lamp(3750,1066,1);
 const on=(v,a,b)=>v>=a&&v<b;
 for(const e of L){const q=c-e.t;
  if(on(q,-1.5,-.3)){lit(3510,1066,1,'#ffd400');lit(3510,1066,2,'#ffd400')}
  if(on(q,-.3,.8))lit(3070,724,0,Y);
  if(on(q,.8,2.5))lit(2420,724,0,Y);
  if(on(q,2.5,4))lit(2195,724,0,Y)}
 for(const e of U){const q=c-e.t;
  if(on(q,1,3))lit(2100,1115,1,Y);if(on(q,3,4))lit(2385,1115,2,Y);if(on(q,4,5.5))lit(3060,1115,2,Y);if(on(q,5.5,6.5))lit(3255,1115,2,W)}
 const tr=(x,y,n,k)=>{box(x-30,y-21,60,42,['#6b2fa0','#11704a','#b3261e','#555'][k]);tx(x,y+10,n,28,'#fff')};
 for(const e of L){const q=c-e.t-5.5;
  if(on(q,-6.2,-5.5))tr(3190,730,e.n,e.k);
  else if(on(q,-5.5,-3))tr(3190-(q+5.5)*354,730,e.n,e.k);
  else if(on(q,-3,0))tr(2305-(q+3)*313,730,e.n,e.k);
  else if(on(q,0,1))tr(1366,730,e.n,e.k);
  else if(e.k==0&&on(q,1,5))tr(780,857,e.n,0);
  else if(e.k>0&&e.k<3&&on(q,1,3))tr(1366-(q-1)*650,730,e.n,e.k)}
 for(const e of U){const q=c-e.t;
  if(on(q,-1,0))tr(1366,1090,e.n,e.k);
  else if(on(q,0,3))tr(1366+q*313,1090,e.n,e.k);
  else if(on(q,3,5.5))tr(2305+(q-3)*354,1090,e.n,e.k);
  else if(on(q,5.5,6.5))tr(3190+(q-5.5)*450,1090,e.n,e.k);
  else if(q>=6.5&&q<21.5){const nx=L.find(x=>x.n==e.n&&x.t-.7>=e.t+6.5);if(!nx||c<nx.t-.7)tr(3640,1090,e.n,e.k)}
  else if(e.k==1&&on(q,-3,-1))tr(1366+(q+1)*650,1090,e.n,1)}
 return '<div class="g t">'+btn('Avtovağzal',0,'go(1150)')+btn('Əcəmi',0,'go(2305)')+btn('8 Noyabr',0,'go(3400)')+'</div><div class="z" id="zs" onscroll="sx=this.scrollLeft"><svg viewBox="0 595 3900 605" style="display:block;width:100%;min-width:2250px;background:var(--c);color:var(--t)">'+g+'</svg></div>'}
const U=E.filter(e=>e.i==2&&e.to==S[0]).map(e=>{const short=L.some(x=>x.k!=1&&x.t+11.5==e.t);let n=e.n;if(e.t==598.5)n=86;if(e.t==748.5)n=83;return{t:e.t,n,k:short?0:1}});
for(const e of L){if(e.t<=1257||e.t==1465||e.t>=1474)continue;
 if(e.k==1)U.push({t:e.t+21.5,n:e.n,k:1});else U.push({t:e.t+11.5,n:e.k==2?(e.t==1286?81:84):e.n,k:e.k==2?1:0})}
U.sort((a,b)=>a.t-b.t);
// Şənbə-Bazar: 05:51-dən 14 dəqiqədən bir dalana, 21 dəqiqə sonra Xocasənə
const W=[[344,82,1],[358,84,1]],DEP={393:85,645:84,799:81,1275:83};
for(let i=0;i<=77;i++){const t=351+14*i,o=[83,81,82,84][i%4],num=late=>{let n=o;for(const [d,old,nw] of [[393,84,85],[645,81,84],[799,83,81],[1275,82,83]])if(n==old&&(t>d||late&&t==d))n=nw;return n};
 W.push({t,n:num(0),k:DEP[t]?2:0});if(t<=1415)W.push([t+21,num(1),1])}
W.push([1443,83,1],[1450,84,0],[1457,85,1],[1464,81,1],[1471,84,3]);
const WL=W.map(e=>Array.isArray(e)?{t:e[0],n:e[1],k:e[2]}:e).sort((a,b)=>a.t-b.t);
const WU=[{t:343,n:83,k:0},{t:349,n:84,k:0},{t:1470.5,n:83,k:1}];
for(const e of WL){if(e.t>=1443&&e.t!=1450||e.t==358)continue;WU.push(e.k==1?{t:e.t+21.5,n:e.n,k:1}:{t:e.t+11.5,n:e.k==2?DEP[e.t]:e.n,k:e.k==2?1:0})}
WU.sort((a,b)=>a.t-b.t);
const HL=L.slice(),HU=U.slice(),bugun=()=>new Date(Date.now()-72e5).getDay()%6==0?1:0;
function sec(){L.splice(0,L.length,...(gun?WL:HL));U.splice(0,U.length,...(gun?WU:HU))}
const saat=()=>new Date().toTimeString().slice(0,8);
setInterval(()=>{const q=$('saat');if(q)q.textContent=saat()},1000);
function draw(){
 sec();
 $('n').innerHTML=['Stansiya','Qrafik'].map((l,i)=>btn(l,i==tab,`tab=${i};draw()`)).join('');
 const d=new Date(),c=d.getHours()*60+d.getMinutes()+d.getSeconds()/60+(d.getHours()<2?1440:0);let h='';
 if(tab==0){
  if(gun!=bugun())h+='<p>Diqqət: seçdiyiniz qrafik bu günün qrafiki deyil.</p>';
  h+=`<div id="saat" style="text-align:center;font-size:56px;font-weight:700;color:var(--a);font-variant-numeric:tabular-nums;margin:4px 0">${saat()}</div>`+sxem(c);
  const list=(title,r,add)=>{h+=`<p><b>${title}</b></p>`+(r.length?tbl(['Saat','Qatar','Hara'],r.slice(0,4).map(e=>[f(e.t+add),'<strong>'+e.n+'</strong>',add?tag(e.k):'Əcəmi'])):'<p>Reys yoxdur. Qrafikə baxın.</p>')};
  list('II yol: Əcəmidən gəlir',L.filter(e=>e.t+5.5>=c),5.5);
  list('I yol: Əcəmiyə yola düşür',U.filter(e=>e.t>=c),0);
  h+='<p>Hazırladı: Araz Babayev (Avtovağzal st.)</p>'}
 if(tab==1){h='<div class="g">'+btn('− Kiçilt',0,'z=Math.max(100,z-75);draw()')+btn('+ Böyüt',0,'z=Math.min(700,z+75);draw()')+'</div>'+['05:30–15:00','15:00–01:00'].map((l,i)=>`<p>${l}</p><div class="z"><img alt="${l}" style="width:${z}%" src="${gun?'./images/sb-'+(i+1)+'.jpg':I[i]}"></div>`).join('')}
 $('v').innerHTML=h;const q=$('zs');if(q){if(sx===null)go(1150);else q.scrollLeft=sx}}
const I=["./images/qrafik-1.jpg","./images/qrafik-2.jpg"];gun=new Date(Date.now()-72e5).getDay()%6==0?1:0;$('gun').value=gun;draw();setInterval(()=>{if(tab==0)draw()},5000);
