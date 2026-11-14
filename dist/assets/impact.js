(()=>{'use strict';
const root=document.querySelector('.impact-story');if(!root)return;
const steps=[
 ['01 / TUSHUNISH','Pulingiz qayerga ketayotganini bilish.','Daromad, kundalik xarajat va qarzlar. O‘z holatini aniq ko‘ra olish — pulni boshqarishdagi ilk qadam. Biz murakkab moliyaviy tushunchalar oddiy tilda ochib berilishini istaymiz.',27,151,270],
 ['02 / REJALASH','Bugungi ehtiyoj. Ertangi reja.','Xarajatlarni rejalash, qarz yukini kamaytirish va kutilmagan ehtiyojlarni hisobga olish. Maqsadimiz — odamlar pul haqidagi qarorni tashvish bilan emas, o‘z holatini tushunib qabul qiladigan jamiyat.',112,127,180],
 ['03 / SARMOYA','Mablag‘ga maqsad berish.','Kundalik ehtiyojlardan tashqari ajratilgan mablag‘ni, uning muddatlari va xavflarini tushungan holda real faoliyatga yo‘naltirish. Biz sarmoya haqida ochiq va tushunarli suhbat tarafdorimiz.',190,91,90],
 ['04 / ERKINLIK','Ko‘proq tanlov. Kamroq qaramlik.','O‘z daromadini boshqarish, qarzga qaramlikni kamaytirish va muhim rejalarga vaqt ajratish. Bu tez boyish va’dasi emas — moliyaviy erkinlik sari shakllanadigan odatlar haqidagi maqsadimiz.',291,38,0]
];
const tabs=[...root.querySelectorAll('[data-impact-step]')],panel=root.querySelector('#im-path-panel');
function choose(n){const s=steps[n];tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1});panel.setAttribute('aria-labelledby',tabs[n].id);root.querySelector('[data-impact-count]').textContent=s[0];root.querySelector('[data-impact-title]').textContent=s[1];root.querySelector('[data-impact-copy]').textContent=s[2];const dot=root.querySelector('.im-path-dot');dot.setAttribute('cx',s[3]);dot.setAttribute('cy',s[4]);root.querySelector('.im-progress-line').style.strokeDashoffset=s[5]}
tabs.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
const voices=[...root.querySelectorAll('[data-impact-voice]')];
function voice(n){voices.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1;root.querySelector('#im-'+b.dataset.impactVoice).hidden=i!==n})}
voices.forEach((b,i)=>b.addEventListener('click',()=>voice(i)));
function keyboard(list,select){list.forEach((b,i)=>b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%list.length;else if(e.key==='ArrowLeft')n=(i-1+list.length)%list.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=list.length-1;else return;e.preventDefault();select(n);list[n].focus()}))}
keyboard(tabs,choose);keyboard(voices,voice);
})();
