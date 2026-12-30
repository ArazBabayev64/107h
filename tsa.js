// Texniki sərəncam aktları (tərtib edən: X. Mirzəliyev)
(() => {
const TSA = {
 "Həzi Aslanov": [
  "1-ci yol: giriş HA 285 yarımavtomat svetaforu; çıxış dalan dirəyi",
  "2-ci yol: giriş dalan dirəyi; çıxış 282 avtomat svetaforu",
  "4 dalan var. Dalanlardan çıxış svetaforları: 1-E, 2-Г, 3-HA3, 4-HA4",
  "1-ci baş yoldan dalanlara giriş: HA 295 yarımavtomat svetaforu",
  "2-ci baş yoldan dalanlara giriş: D svetaforu",
  "Yolayrıcı: 6 ədəd (1-3-5, 6-4-2), 1 ədəd 2/9 kar kəsişməsi",
  "Manevr hər iki stansiyanın baş yoluna nəzərdə tutulub.",
  "3-cü dalandan 1-ci baş yola nəzərdə tutulmayıb.",
  "1-ci baş yolda 1 ədəd Tİ (OP) svetaforu var."
 ],
 "Əhmədli": [
  "1-ci yol: giriş AM275 yarımavtomat svetaforu; çıxış 281 avtomat svetaforu",
  "2-ci yol: giriş 272 avtomat svetaforu; çıxış AM270 yarımavtomat svetaforundan sonra 2-ci yolayrıcının mərkəzindən 120 m sonra",
  "Yolayrıcı: 2 ədəd (1-ci yolda 1, 2-ci yolda 2)",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulub.",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 1-ci baş yoldan 2-ci yola nəzərdə tutulub."
 ],
 "Neftçilər": [
  "1-ci yol: giriş 251 avtomat svetaforu; çıxış НЧ253 yarımavtomat svetaforundan sonra 3-cü yolayrıcının mərkəzindən 120 m sonra",
  "2-ci yol: giriş НЧ 254 yarımavtomat svetaforu; çıxış 248 avtomat svetaforu",
  "1 dalan var. Dalandan çıxış svetaforu: НЧ2 (1-ci yoldan manevr edəndə НЧ1-dən qayıdırsan)",
  "Yolayrıcı: 5 ədəd (1-ci yolda 1-3, dalandan çıxış 6-4-2)",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulub.",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 2-ci baş yoldan 1-ci yola nəzərdə tutulub."
 ],
 "Nəriman Nərimanov": [
  "1-ci yol: giriş 179 avtomat svetaforu; çıxış НР 185 yarımavtomat svetaforundan sonra 3-cü yolayrıcının mərkəzindən 120 m sonra. Bakmil tərəfdən Z1 svetaforu",
  "2-ci yol: giriş НР 186 yarımavtomat svetaforu; çıxış 178 avtomat svetaforu. Bakmil tərəfdən Z2 svetaforu",
  "Yolayrıcı: 4 ədəd (1-ci yol 1-3, 2-ci yol 4-2)",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulub.",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 2-ci baş yoldan 1-ci yola nəzərdə tutulub.",
  "1-ci baş yolda 1 ədəd Tİ (OP) svetaforu var."
 ],
 "Bakmil": [
  "1-ci yol: giriş A1 svetaforu; çıxış D svetaforları və dəmir yolundan birləşən darvaza",
  "2-ci yol: giriş D svetaforları və dəmir yolundan birləşən darvaza; çıxış A2 svetaforu",
  "Manevr hər iki yola nəzərdə tutulub.",
  "Park yolları, oradakı yolayrıcılar və svetaforlar bura aiddir. Sərhəd D svetaforlarından Ç svetaforuna qədərdir.",
  "Park 4 ədəddir: A 1–7, B 8–15, V 16–27, Q 28–33",
  "D: 33-cü yolda vaqonların yuyulması və qurudulması məntəqəsi",
  "Yolayrıcı: 60 ədəd (markası 1/5)",
  "Dalan: 5 ədəd (34 platforma, 35, 36, 45, 47)",
  "Kanavadan D svetaforlarına qədər olan yol depo yolu sayılır."
 ],
 "28 May": [
  "1-ci yol: giriş АП 43 yarımavtomat svetaforu (Nizami tərəfdən), АП 147 yarımavtomat svetaforu (Sahil tərəfdən); çıxış 153 avtomat svetaforu",
  "2-ci yol: giriş АП 152 yarımavtomat svetaforu; çıxış АП 144 yarımavtomat svetaforundan sonra 2-ci yolayrıcının mərkəzindən 120 m sonra",
  "C.Cabbarlı – Ş.İ.Xətai xətti tərəfdən: АП 6",
  "Yolayrıcı: 3 ədəd (1-ci yol 1, 2-ci yol 4-2)",
  "Manevr ancaq 2-ci baş yoldan C.Cabbarlı – Ş.İ.Xətai xəttinə və həmin xətdən 2-ci baş yola nəzərdə tutulub."
 ],
 "İçərişəhər": [
  "1-ci yol: giriş dalan dirəyi; çıxış БC1 yarımavtomat svetaforundan sonra 1-ci yolayrıcının mərkəzindən 120 m sonra",
  "2-ci yol: giriş БC2 yarımavtomat svetaforu; çıxış dalan dirəyi",
  "Yolayrıcı: 2 ədəd (1-ci yol 1, 2-ci yol 2)",
  "Manevr stansiyanın hər iki baş yoluna nəzərdə tutulub.",
  "Manevr: 2-ci baş yoldan 1-ci yola nəzərdə tutulub."
 ],
 "Nizami": [
  "1-ci yol: giriş 435 avtomat svetaforu; çıxış НМ 35 yarımavtomat svetaforundan sonra 1-ci yolayrıcının mərkəzindən 120 m sonra",
  "2-ci yol: giriş НМ 34 yarımavtomat svetaforu; çıxış 428 avtomat svetaforu",
  "Yolayrıcı: 2 ədəd (1-ci yol 1, 2-ci yol 2)",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulub.",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 2-ci baş yoldan 1-ci yola nəzərdə tutulub."
 ],
 "İnşaatçılar": [
  "1-ci yol: giriş ИН 383 yarımavtomat svetaforu; çıxış 391M svetaforu",
  "2-ci yol: giriş 390 avtomat svetaforu; çıxış ИН 386 yarımavtomat svetaforundan sonra 2-ci yolayrıcının mərkəzindən 120 m sonra",
  "Yolayrıcı: 2 ədəd (1-ci yolda 1, 2-ci yolda 2)",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulub.",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 1-ci baş yoldan 2-ci yola nəzərdə tutulub."
 ],
 "Memar Əcəmi": [
  "1-ci yol: giriş АД 3 yarımavtomat svetaforu; çıxış 363 avtomat svetaforu",
  "2-ci yol: giriş АД 364 yarımavtomat svetaforu; çıxış АД 358 yarımavtomat svetaforundan sonra 2-ci yolayrıcının mərkəzindən 120 m sonra",
  "Yolayrıcı: 6 ədəd (2-4-6, 5-3-1), 1 ədəd 2/9 kar kəsişməsi",
  "Dalan: 2 ədəd (3 və 4)",
  "Manevr stansiyanın hər iki baş yoluna nəzərdə tutulub.",
  "2-ci baş yolda 1 ədəd Tİ (OP) svetaforu var."
 ],
 "Azadlıq prospekti": [
  "1-ci yol: giriş ПА 1 yarımavtomat svetaforu; çıxış 63 avtomat svetaforu",
  "2-ci yol: giriş ПА 2 yarımavtomat svetaforu; çıxış ПА 6 yarımavtomat svetaforundan sonra 2-ci yolayrıcının mərkəzindən 120 m sonra",
  "Yolayrıcı: 2 ədəd (1-ci yolda 1, 2-ci yolda 2)",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulub.",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulmayıb.",
  "Manevr: 1-ci baş yoldan 2-ci yola nəzərdə tutulub."
 ],
 "Dərnəgül": [
  "1-ci yol: giriş dalan dirəyi; çıxış MM 77 yarımavtomat svetaforu",
  "2-ci yol: giriş MM 72 yarımavtomat svetaforu; çıxış dalan dirəyi",
  "Yolayrıcı: 4 ədəd (1-ci yol 1-3, 2-ci yol 4-2)",
  "Budaq (dalan) yolu: 2 ədəd (1-ci və 2-ci)",
  "Manevr stansiyanın hər iki baş yoluna nəzərdə tutulub.",
  "Manevr hər iki baş yoldan 1-ci budaq (dalan) yoluna nəzərdə tutulub.",
  "Manevr 2-ci baş yoldan 2-ci budaq (dalan) yoluna nəzərdə tutulmayıb.",
  "2-ci baş yolda 1 ədəd Tİ (OP) svetaforu var."
 ],
 "Avtovağzal": [
  "1-ci yol: giriş dalan dirəyi; çıxış 17 svetaforu",
  "2-ci yol: giriş 14 svetaforu; çıxış dalan dirəyi",
  "Yolayrıcı: 6 ədəd (2-4-6, 5-3-1), 1 ədəd 2/9 kar kəsişməsi",
  "Dalan: 4 ədəd. Çıxış svetaforları: 3-AV1, 4-AV2, 1-15, 2-16",
  "1-ci yoldan dalana giriş: AV11 svetaforu",
  "2-ci yoldan dalana giriş: AV12 svetaforu",
  "Manevr stansiyanın hər iki baş yoluna nəzərdə tutulub.",
  "2-ci baş yolda 1 ədəd Tİ (OP) svetaforu var."
 ],
 "Memar Əcəmi-2": [
  "1-ci yol: giriş 19 svetaforu; çıxış 21 svetaforu",
  "2-ci yol: giriş 20 svetaforu; çıxış 18 svetaforu"
 ],
 "8 Noyabr": [
  "1-ci yol: giriş 23 svetaforu; çıxış dalan dirəyi",
  "2-ci yol: giriş dalan dirəyi; çıxış 22 svetaforu",
  "Yolayrıcı: 2 ədəd (1-ci yolda 1, 2-ci yolda 2)",
  "Manevr: 1-ci baş yoldan 2-ci baş yola nəzərdə tutulub.",
  "Manevr: 2-ci baş yoldan 1-ci baş yola nəzərdə tutulmayıb.",
  "1-ci yoldan 1-ci dalana giriş: B3-25 svetaforu; çıxış: B svetaforu",
  "2-ci yoldan 2-ci dalana giriş: A svetaforu; çıxış: B3-24 svetaforu"
 ]
};
const css = document.createElement("style");
css.textContent = `.tsa{margin-top:8px;border-left:3px solid var(--acc);padding-left:10px;color:var(--text)}
.tsa summary{cursor:pointer;font-weight:600;padding:10px 0}
.tsa p{margin:0;padding:6px 0;border-top:1px solid var(--line)}`;
document.head.appendChild(css);
const list = document.getElementById("list");
function add() {
  list.querySelectorAll("li").forEach(li => {
    const name = li.querySelector(".st span:nth-child(2)");
    const info = li.querySelector(".info");
    if (!name || !info || !TSA[name.textContent] || info.querySelector(".tsa")) return;
    const d = document.createElement("details");
    d.className = "tsa";
    const s = document.createElement("summary");
    s.textContent = "Texniki sərəncam aktı (TSA)";
    d.appendChild(s);
    TSA[name.textContent].forEach(t => {
      const p = document.createElement("p");
      p.textContent = t;
      d.appendChild(p);
    });
    info.appendChild(d);
  });
}
new MutationObserver(add).observe(list, { childList: true });
add();
})();
