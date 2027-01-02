// Avtovağzal dalanı: yolayrıcıları və qatarın hərəkəti
const DL={
 g4:{sw:{2:'−',4:'+',6:'+'},p:[[1366,730],[1175,730],[1100,857],[780,857]]},
 g3:{sw:{2:'−',4:'−',5:'−'},p:[[1366,730],[1175,730],[1100,857],[1045,857],[1022,887],[968,940],[945,967],[780,967]]},
 c4:{sw:{6:'−',3:'−',1:'−'},p:[[780,857],[945,857],[968,882],[1022,942],[1045,967],[1100,967],[1160,1090],[1366,1090]]},
 n1:{sw:{a:'−',b:'−'},p:[[3640,1090],[3490,1090],[3455,1030],[3345,790],[3320,730],[3190,730]]},
 c3:{sw:{5:'+',3:'+',1:'−'},p:[[780,967],[1100,967],[1160,1090],[1366,1090]]}};
const dlNoqte=(p,r)=>{const len=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let d=r*len.reduce((a,b)=>a+b,0),i=0;while(i<len.length-1&&d>len[i])d-=len[i++];const k=Math.min(1,d/len[i]);return[p[i][0]+(p[i+1][0]-p[i][0])*k,p[i][1]+(p[i+1][1]-p[i][1])*k]};
let dlAktiv=false,dlTest=null,dlTimer;
const dlSxem=sxem;
sxem=function(c){
 const M=[];
 for(const e of L){const q=c-e.t-5.5;if(e.k==0&&q>=.7&&q<2)M.push({r:DL.g4,n:e.n,s:Math.max(0,q-1),giris:1})}
 for(const e of U){const q=c-e.t;if(e.k==0&&q>=-2.3&&q<-1)M.push({r:DL.c4,n:e.n,s:Math.max(0,q+2)})}
 // 8 Noyabr 1-ci dalan (B svetoforunun arxası) → II baş yol
 for(const e of L){const w=c-e.t;if(w>=-.9&&w<0&&U.some(u=>u.n==e.n&&u.t+6.5<=e.t-.7&&e.t-u.t<40))M.push({r:DL.n1,n:e.n,s:Math.max(0,(w+.7)/.7),n8:1})}
 dlAktiv=M.length>0;
 if(dlTest)M.push({r:DL[dlTest.k],n:'S',s:Math.max(0,Math.min(1,(Date.now()-dlTest.t-1500)/6000))});
 const a1=P[1],a2=P[2],aa=P.a,ab=P.b;
 M.forEach(m=>Object.assign(P,m.r.sw));
 let s=dlSxem(c);
 // çevrilmiş yoldəyişəndə düz yol kəsilir
 if(P[5]=='−')s=s.replace('d="M722 967H1020"','d="M722 967H945L968 940M990 967H1020"');
 if(P[4]=='−')s=s.replace('d="M975 857H1100L1175 730"','d="M975 857H1000M1022 887L1045 857H1100L1175 730"');
 if(P.a=='−')s=s.replace('M1175 730H3850','M1175 730H3320M3370 730H3850');
 if(P.b=='−')s=s.replace('L1160 1090H3850','L1160 1090H3440M3490 1090H3850');
 P[1]=a1;P[2]=a2;P.a=aa;P.b=ab; // 1 və 2 avtomatik əvvəlki (müsbət) vəziyyətə qayıdır
 let g='';
 for(const m of M){
  // dalanda dayanmış eyni qatarı hərəkət zamanı gizlədirik
  s=s.replace(new RegExp('<rect x="750" y="836" width="60"[^>]*/><text[^>]*>'+m.n+'</text>'),'');
  if(m.n8){if(c>=0)s=s.replace(new RegExp('<rect x="3160" y="709" width="60"[^>]*/><text[^>]*>'+m.n+'</text>'),'');if(m.s==0)continue}
  if(m.giris&&m.s==0)continue;
  const [X,Y]=dlNoqte(m.r.p,m.s);
  g+=`<rect x="${X-30}" y="${Y-21}" width="60" height="42" fill="#6b2fa0"/><text x="${X}" y="${Y+10}" text-anchor="middle" font-size="28" fill="#fff">${m.n}</text>`}
 return s.replace('</svg>',g+'</svg>')};
setInterval(()=>{if(tab==0&&dlAktiv)draw()},1000);
// Sınaq: qatar olmadan marşrutu yoxlamaq üçün
function sinaq(k){clearInterval(dlTimer);dlTest={k,t:Date.now()};draw();go(k=='n1'?3400:1150);
 dlTimer=setInterval(()=>{if(Date.now()-dlTest.t>9000){clearInterval(dlTimer);dlTest=null}if(tab==0)draw()},200)}
const dlDraw=draw;
draw=function(){dlDraw();
 if(tab==0)$('v').insertAdjacentHTML('beforeend','<p><b>Sınaq (qatar S)</b></p><div class="g">'+[['g4','4-cü dalana giriş'],['c4','4-cü dalandan çıxış'],['g3','3-cü dalana giriş'],['c3','3-cü dalandan çıxış'],['n1','8 Noyabr 1-ci dalandan II yola']].map(([k,l])=>btn(l,dlTest&&dlTest.k==k,`sinaq('${k}')`)).join('')+'</div>')};
draw();
