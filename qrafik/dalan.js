// Avtovağzal dalanı: yolayrıcıları və qatarın hərəkəti
const DL={
 g4:{sw:{2:'−',4:'+',6:'+'},p:[[1366,730],[1175,730],[1100,857],[780,857]]},
 g3:{sw:{2:'−',4:'−',5:'−'},p:[[1366,730],[1175,730],[1100,857],[1045,857],[945,967],[780,967]]},
 c4:{sw:{6:'−',3:'−',1:'−'},p:[[780,857],[945,857],[1045,967],[1100,967],[1160,1090],[1366,1090]]},
 n1:{sw:{a:'−',b:'−'},p:[[3640,1090],[3490,1090],[3320,730],[3190,730]]},
 c3:{sw:{5:'+',3:'+',1:'−'},p:[[780,967],[1100,967],[1160,1090],[1366,1090]]}};
const dlNoqte=(p,r)=>{const len=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let d=r*len.reduce((a,b)=>a+b,0),i=0;while(i<len.length-1&&d>len[i])d-=len[i++];const k=Math.min(1,d/len[i]);return[p[i][0]+(p[i+1][0]-p[i][0])*k,p[i][1]+(p[i+1][1]-p[i][1])*k]};
// Bütün yollar: hər dönmə bir bütöv xətdir, küncləri yuvarlaqdır
function dlYollar(){
 const m=n=>P[n]=='−';let g='';
 const ln=d=>g+=`<path d="${d}" stroke="#888" stroke-width="13" fill="none" stroke-linejoin="round"/>`;
 // yuxarı yol (II)
 ln('M0 730H1125');
 ln(m('a')?'M1175 730H3320M3370 730H3850':'M1175 730H3850');
 if(!m(2))ln('M1120 730H1180');
 // Dalan 4 və 2 N-li dönmə
 ln('M722 857H945');
 const o1=m(6)?990:944,o2=m(4)?1000:1046;if(o2-o1>20)ln(`M${o1} 857H${o2}`);
 ln('M1045 857H1100'+(m(2)?'L1175 730H1215':'L1164 749'));
 // Dalan 3 və 1 N-li dönmə
 ln('M722 967H945');
 const a1=m(5)?990:944,a2=m(3)?1000:1046;if(a2-a1>20)ln(`M${a1} 967H${a2}`);
 ln('M1045 967H1100'+(m(1)?'L1160 1090H1200':'L1151 1072'));
 // xaç: iki düz diaqonal
 ln('M968 882.3L1022 941.7');ln('M968 941.7L1022 882.3');
 if(m(6))ln('M915 857H945L968 882.3');
 if(m(3))ln('M1022 941.7L1045 967H1075');
 if(m(5))ln('M915 967H945L968 941.7');
 if(m(4))ln('M1022 882.3L1045 857H1075');
 // aşağı yol (I)
 ln('M0 1090H1115');if(!m(1))ln('M1112 1090H1162');
 ln(m('b')?'M1160 1090H3440M3490 1090H3850':'M1160 1090H3850');
 // 8 Noyabr dönməsi: bir bütöv xətt
 ln((m('a')?'M3290 730H3320':'M3345 783')+(m('b')?'L3490 1090H3520':'L3455 1016'));
 return g}
let dlAktiv=false;
const dlSxem=sxem;
sxem=function(c){
 const M=[];
 for(const e of L){const q=c-e.t-5.5;if(e.k==0&&q>=0&&q<2)M.push({r:DL.g4,n:e.n,s:Math.max(0,q-1),giris:1})}
 for(const e of U){const q=c-e.t;if(e.k==0&&q>=-2.3&&q<-1)M.push({r:DL.c4,n:e.n,s:Math.max(0,q+2)})}
 // 8 Noyabr 1-ci dalan (B svetoforunun arxası) → II baş yol
 for(const e of L){const w=c-e.t;if(w>=-.9&&w<0&&U.some(u=>u.n==e.n&&u.t+6.5<=e.t-.7&&e.t-u.t<40))M.push({r:DL.n1,n:e.n,s:Math.max(0,(w+.7)/.7),n8:1})}
 dlAktiv=M.length>0;
 const a1=P[1],a2=P[2],aa=P.a,ab=P.b;
 M.forEach(m=>Object.assign(P,m.r.sw));
 let s=dlSxem(c);
 const yol=dlYollar();
 s=s.replace(/<path [^>]*\/>/g,'').replace(/<svg[^>]*>/,x=>x+yol);
 // 2 N-li düymə dönmə xəttinin üstünə düşməsin deyə sağa çəkilir
 s=s.replace(`<g onclick="sw('a')"`,`<g transform="translate(67 0)" onclick="sw('a')"`);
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
draw();
