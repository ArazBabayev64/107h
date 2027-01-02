
// ===== Dəyişiklik: gecikmə və qatarın əvəz edilməsi =====
const YER={depo:'Xocasən (depo)',a1:'Avtovağzal 3-cü dalan → I yol',a2:'Avtovağzal 3-cü dalan → II yol',n2:'8 Noyabr 2-ci dalan → II yol'};
const YOL={depo:[[200,1090],[1366,1090]],a1:[[780,967],[1100,967],[1160,1090],[1366,1090]],a2:[[780,967],[945,967],[1022,887],[1060,857],[1100,857],[1175,730],[1366,730]],n2:[[3700,730],[3195,730]]};
const SW={depo:{},a1:{5:'+',3:'+',1:'−'},a2:{5:'−',4:'−',2:'−'},n2:{a:'+'}};
const yer=k=>k.startsWith('a')?'a':k; // 3-cü dalan bir ehtiyat yeridir
const gunKey=()=>new Date(Date.now()-72e5).toDateString();
const deq=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()+d.getSeconds()/60+(d.getHours()<2?1440:0)};
let DY=[];try{const s=JSON.parse(localStorage.getItem('dy'));if(s&&s.d==gunKey())DY=s.a}catch(e){}
const saxla=()=>{try{localStorage.setItem('dy',JSON.stringify({d:gunKey(),a:DY}))}catch(e){}};
const aktiv=()=>gun==bugun()?DY:[];
const tetbiq=list=>list.map(x=>{const e={...x};for(const c of aktiv()){if(e.n!=c.n||e.t<c.from)continue;if(c.type=='late')e.t+=c.min;else e.n=c.nw}return e}).sort((a,b)=>a.t-b.t);
const secBase=sec;
sec=function(){secBase();L.splice(0,L.length,...tetbiq(L));U.splice(0,U.length,...tetbiq(U))};
const sxemBase=sxem;
sxem=function(c){
 const old={...P},now=aktiv().filter(x=>x.type=='swap'&&c>=x.from-1&&c<x.from+1.5);
 now.forEach(x=>Object.assign(P,SW[x.place]));
 let s=sxemBase(c);P=old;
 const g=now.map(x=>{const p=YOL[x.place],len=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));
  let d=Math.max(0,Math.min(1,(c-x.from)/1.5))*len.reduce((a,b)=>a+b,0),i=0;while(i<len.length-1&&d>len[i])d-=len[i++];
  const r=d/len[i],X=p[i][0]+(p[i+1][0]-p[i][0])*r,Y=p[i][1]+(p[i+1][1]-p[i][1])*r;
  return `<rect x="${X-30}" y="${Y-21}" width="60" height="42" fill="#e8590c"/><text x="${X}" y="${Y+10}" text-anchor="middle" font-size="28" fill="#fff">${x.nw}</text>`}).join('');
 return s.replace('</svg>',g+'</svg>')};
const yaz=c=>c.type=='late'?`${f(c.from)}-dən ${c.n} qatarı ${c.min} dəq gecikir`:`${f(c.from)}: ${c.n} depoya, yerinə ${c.nw} (${YER[c.place]})`;
const vaxt=()=>{const [h,m]=$('dv').value.split(':').map(Number);return h*60+m+(h<2?1440:0)};
function elave(type){
 const n=+$('dn').value,from=vaxt(),err=t=>{$('de').textContent=t};
 if(isNaN(from))return err('Vaxtı daxil edin.');
 if(type=='late'){const min=+$('dm').value;if(!(min>0))return err('Gecikmə dəqiqəsini yazın.');DY.push({type,n,from,min})}
 else{const nw=+$('dw').value,place=$('dp').value;
  if(!nw||nw==n)return err('Ehtiyat qatarın fərqli nömrəsini yazın.');
  if(!place)return err('Boş ehtiyat yeri yoxdur.');
  if([...HL,...HU,...WL,...WU].length&&(gun?[...WL,...WU]:[...HL,...HU]).some(e=>e.n==nw))return err(nw+' nömrəli qatar artıq qrafikdədir.');
  DY.push({type,n,nw,place,from})}
 saxla();draw()}
function geri(){DY.pop();saxla();draw()}
function sifirla(){DY=[];saxla();draw()}
function forma(){
 if(gun!=bugun())return '<p>Dəyişiklik yalnız bu günün qrafiki üçün edilir. Yuxarıdan bu günü seçin.</p>';
 sec();
 const ns=[...new Set([...L,...U].map(e=>e.n))].sort((a,b)=>a-b),dolu=DY.filter(x=>x.type=='swap').map(x=>yer(x.place)),st='style="width:100%;margin:4px 0 10px;font:inherit;padding:10px;border:1px solid var(--l);border-radius:8px;background:var(--c);color:var(--t)"',d=new Date();
 return `<label>Qatar<select id="dn" ${st}>${ns.map(n=>`<option>${n}</option>`).join('')}</select></label>
 <label>Hansı vaxtdan<input id="dv" type="time" value="${d.toTimeString().slice(0,5)}" ${st}></label>
 <p id="de" role="alert" style="color:#d9480f"></p>
 <h1>Gecikmə</h1><label>Dəqiqə<input id="dm" type="number" min="1" inputmode="numeric" ${st}></label><button onclick="elave('late')">Gecikməni əlavə et</button>
 <h1 style="margin-top:18px">Qatarı əvəz et</h1><label>Ehtiyat qatarın nömrəsi<input id="dw" type="number" inputmode="numeric" ${st}></label>
 <label>Haradan çıxır<select id="dp" ${st}>${Object.keys(YER).map(k=>dolu.includes(yer(k))&&k!='depo'?`<option value="" disabled>${YER[k]} (boşdur)</option>`:`<option value="${k}">${YER[k]}</option>`).join('')}</select></label><button onclick="elave('swap')">Qatarı əvəz et</button>
 <p><b>Bu günün dəyişiklikləri</b></p>${DY.length?DY.map(c=>`<p>${yaz(c)}</p>`).join('')+'<button onclick="geri()">Sonuncunu ləğv et</button> <button onclick="sifirla()">Hamısını sil</button>':'<p>Dəyişiklik yoxdur.</p>'}`}
const drawBase=draw;
draw=function(){drawBase();
 $('n').innerHTML+=btn('Dəyişiklik',tab==2,'tab=2;draw()');
 if(tab==2)$('v').innerHTML=forma();
 else if(tab==0&&aktiv().length)$('v').insertAdjacentHTML('afterbegin',`<div class="k" style="font-size:14px;padding:10px">${aktiv().map(yaz).join('<br>')}</div>`)};
draw();
