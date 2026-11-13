(()=>{'use strict';
const motion=matchMedia('(prefers-reduced-motion:reduce)'),opening=document.querySelector('.rv-opening'),stage=document.querySelector('.rv-opening-stage'),hero=document.querySelector('.rv-hero'),goals=document.querySelector('.rv-goals'),frame=document.querySelector('.rv-morph-frame');
const tabs=[...document.querySelectorAll('[data-goal]')],photos=[...document.querySelectorAll('[data-goal-photo]')];
const data=[['Yangi ufqlar sari.','Yangi joylarni ko‘rish. Ko‘proq taassurot. O‘zingiz uchun muhim bo‘lgan maqsad sari reja tuzing.'],['O‘zingizning manzilingiz.','O‘z uyingiz. O‘zingizga tegishli makon. Har bir katta reja bugungi ongli qarordan boshlanadi.'],['Yaqinlaringiz uchun.','Birga ko‘proq vaqt. Ertangi kun uchun rejalar. Sizga qadrli bo‘lgan insonlar kelajagi haqida o‘ylang.']];
function select(i){tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(i===n));t.tabIndex=i===n?0:-1});photos.forEach(p=>p.classList.toggle('active',Number(p.dataset.goalPhoto)===i));document.querySelectorAll('[data-goal-title]').forEach(el=>el.textContent=data[i][0]);const description=document.querySelector('[data-goal-description]');if(description)description.textContent=data[i][1];}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();select(n);tabs[n].focus()})});
if(!opening)return;
const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
let ticking=false;
function configure(){const enabled=!motion.matches;opening.classList.toggle('is-motion',enabled);if(frame)(enabled?stage:hero).append(frame);if(!enabled){hero.inert=false;goals.inert=false;if(frame){frame.querySelector('.rv-frame-center').inert=false;frame.querySelectorAll('.rv-frame-top,.rv-frame-center,.rv-frame-foot').forEach(el=>el.removeAttribute('aria-hidden'));}const bottom=hero.querySelector('.rv-hero-bottom');if(bottom)bottom.inert=false;}update();}
function update(){ticking=false;if(!opening.classList.contains('is-motion'))return;
 const rect=opening.getBoundingClientRect(),distance=opening.offsetHeight-stage.offsetHeight,p=clamp(-rect.top/Math.max(1,distance));
 const exit=smooth(p/.46),enter=smooth((p-.22)/.55),morph=smooth((p-.08)/.78),oldFade=1-smooth((p-.18)/.25),newFade=smooth((p-.48)/.3);
 stage.style.setProperty('--scene',morph.toFixed(5));stage.style.setProperty('--hero-opacity',(1-exit).toFixed(5));stage.style.setProperty('--hero-y',(-85*exit).toFixed(2)+'px');stage.style.setProperty('--goal-opacity',enter.toFixed(5));stage.style.setProperty('--goal-y',(55*(1-enter)).toFixed(2)+'px');stage.style.setProperty('--frame-old-opacity',oldFade.toFixed(5));stage.style.setProperty('--frame-goal-opacity',newFade.toFixed(5));
 const bottomFade=1-smooth(Math.max(0,-rect.top)/140);hero.style.setProperty('--hero-bottom-opacity',bottomFade.toFixed(5));
 hero.inert=p>.53;goals.inert=p<.7;if(frame){frame.querySelector('.rv-frame-center').inert=oldFade<.2;frame.querySelectorAll('.rv-frame-top,.rv-frame-center,.rv-frame-foot').forEach(el=>el.setAttribute('aria-hidden',String(oldFade<.2)));frame.querySelector('.rv-frame-goal').setAttribute('aria-hidden',String(newFade<.2));}
 const bottom=hero.querySelector('.rv-hero-bottom');if(bottom)bottom.inert=bottomFade<.2;
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);motion.addEventListener('change',configure);configure();
// The first story link advances the same scroll-driven scene.
hero.querySelector('a[href="#maqsadlar"]')?.addEventListener('click',e=>{if(!opening.classList.contains('is-motion'))return;e.preventDefault();scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'smooth'});});
// A direct goal-section link lands at the completed, interactive scene.
function openGoalAnchor(){if(location.hash==='#maqsadlar'&&opening.classList.contains('is-motion'))requestAnimationFrame(()=>scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'instant'}));}addEventListener('hashchange',openGoalAnchor);openGoalAnchor();
})();
