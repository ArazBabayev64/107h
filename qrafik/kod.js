/* Qrafik bölməsi üçün giriş kodu */
(function(){
var KOD_HASH='4b41463e';   /* yeni kodun hash-ini bura yazın */
function h(s){let a=2166136261;for(let r=0;r<5000;r++)for(const c of s+'|qrafik|'+r%7){a^=c.charCodeAt(0);a=Math.imul(a,16777619)}return(a>>>0).toString(16)}
var yeni=location.hash==='#yeni-kod';
try{if(!yeni&&sessionStorage.getItem('qrafikKod')===KOD_HASH)return}catch(e){}
var root=document.documentElement, st=document.createElement('style');
st.textContent='html{visibility:hidden}#kq{visibility:visible;position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#14112b;color:#fff;font:16px system-ui,sans-serif}#kq div{width:100%;max-width:300px;border-top:6px solid #8b5cf6;padding-top:20px}#kq h2{margin:0 0 16px;font-size:22px}#kq input,#kq button{box-sizing:border-box;width:100%;padding:14px;margin-bottom:10px;font-size:18px;border:0;border-radius:8px}#kq button{background:#8b5cf6;color:#fff}#kq a{color:#c4b5fd}#kq p{word-break:break-all}';
root.appendChild(st);
var q=document.createElement('div');q.id='kq';
q.innerHTML='<div><h2>'+(yeni?'Yeni kod yaradın':'Qrafik üçün kod')+'</h2><input type="password" autocomplete="off" aria-label="Kod" placeholder="Kodu yazın"><button type="button">'+(yeni?'Hash yarat':'Daxil ol')+'</button><p role="status"></p><a href="../index.html">Ana səhifə</a></div>';
root.appendChild(q);
var i=q.querySelector('input'),m=q.querySelector('p');
function yoxla(){
 if(yeni){m.textContent="KOD_HASH='"+h(i.value)+"'";return}
 var x=h(i.value);
 if(x===KOD_HASH){try{sessionStorage.setItem('qrafikKod',x)}catch(e){}q.remove();st.remove()}
 else{m.textContent='Kod səhvdir, yenidən yazın.';i.value=''}
}
q.querySelector('button').onclick=yoxla;
i.onkeydown=function(e){if(e.key==='Enter')yoxla()};
})();
