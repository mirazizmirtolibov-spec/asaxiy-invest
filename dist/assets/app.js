(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const header=$('#header'), menu=$('.menu-toggle');
function closeMenu() {
  header?.classList.remove('menu-open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Menyuni ochish');
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
  header.classList.toggle('menu-open', open);
  const firstGroup = open && $('.home-mobile-menu details', header);
  if (firstGroup) {
    $$('.home-mobile-menu details', header).forEach(group => { group.open = group === firstGroup; });
    $('#main-nav', header).scrollTop = 0;
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header?.classList.contains('menu-open')){closeMenu();menu.focus()}});
$$('.nav-links a').forEach(link => link.addEventListener('click', closeMenu));
const reveals=$$('.reveal');
if('IntersectionObserver' in window&&!reduced){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});reveals.forEach(el=>obs.observe(el))}else reveals.forEach(el=>el.classList.add('visible'));
const reading=$('[data-reading]');let words=[];
if(reading){const text=reading.textContent;reading.setAttribute('aria-label',text);reading.innerHTML=text.split(' ').map(w=>`<span class="word" aria-hidden="true">${w}</span>`).join(' ');words=$$('.word',reading)}
const journey=$('.journey'),steps=$$('[data-step]'),scenes=$$('.scene'),dots=$$('.progress-dots i');let active=-1;let lockUntil=0;
function setStep(n){if(n===active)return;active=n;steps.forEach((s,i)=>{s.classList.toggle('active',i===n);s.setAttribute('aria-selected',String(i===n));s.tabIndex=i===n?0:-1});scenes.forEach((s,i)=>{s.classList.toggle('active',i===n);s.setAttribute('aria-hidden',String(i!==n))});dots.forEach((d,i)=>d.classList.toggle('active',i===n))}
setStep(0);
function chooseStep(n){setStep(n);if(innerWidth>800&&!reduced&&journey){const top=journey.getBoundingClientRect().top+scrollY;const distance=journey.offsetHeight-innerHeight;lockUntil=performance.now()+1000;scrollTo({top:top+Math.max(0,distance)*(n/2)+40,behavior:'smooth'})}}
steps.forEach((s,i)=>{s.addEventListener('click',()=>chooseStep(i));s.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%3;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();chooseStep(n);steps[n].focus({preventScroll:true})})});
const footerWordmark=$('.footer-wordmark-window');
function updateFooterWordmark(){if(!footerWordmark)return;const r=footerWordmark.getBoundingClientRect();const lead=Math.min(innerHeight*.2,140);const p=reduced?1:Math.max(0,Math.min(1,(innerHeight+lead-r.top)/(r.height+lead)));footerWordmark.style.setProperty('--wordmark-rise',((1-p)*85).toFixed(3)+'%')}
let ticking=false;
function update(){ticking=false;updateFooterWordmark();const y=scrollY;header?.classList.toggle('scrolled',y>170);header?.classList.toggle('has-page-scroll',y>0);const max=document.documentElement.scrollHeight-innerHeight;const progress=$('.page-progress');if(progress)progress.style.width=(max?y/max*100:0)+'%';if(reading){const r=reading.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.92-r.top)/(innerHeight*.66)));words.forEach((w,i)=>w.classList.toggle('lit',reduced||i/words.length<p))}if(journey&&innerWidth>800&&!reduced&&performance.now()>lockUntil){const r=journey.getBoundingClientRect();const distance=journey.offsetHeight-innerHeight;const p=Math.max(0,Math.min(.999,(-r.top+110)/distance));setStep(Math.min(2,Math.floor(p*3)))}const photo=$('.hero-photo');if(photo&&!reduced&&innerWidth>800&&y<innerHeight)photo.style.translate=`0 ${y*.13}px`}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update();
addEventListener('pageshow',update);document.fonts?.ready.then(update);
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(other=>{if(other!==d)other.open=false})}));
function mobileStoreUrl() {
  const { appStore, googlePlay } = document.body.dataset;
  const { userAgent, userAgentData, platform, maxTouchPoints } = navigator;
  if (userAgentData?.platform === 'Android' || /Android/i.test(userAgent)) {
    return googlePlay;
  }
  // iPad can present a desktop Safari user agent.
  if (/iPhone|iPad|iPod/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)) {
    return appStore;
  }
}

const storeUrl = mobileStoreUrl();
const downloadLinks = $$('a[href="#ilovani-yuklash"], a[href="/#ilovani-yuklash"]');
downloadLinks.forEach(link => {
  if (storeUrl) link.href = storeUrl;
  link.addEventListener('click', closeMenu);
});
$$('[data-download]').forEach(button => button.addEventListener('click', () => {
  location.href = storeUrl || '/#ilovani-yuklash';
}));
$$('.lead-form').forEach(form=>{
const phone=$('[name="phone"]',form);phone.addEventListener('blur',()=>{const val=phone.value.replace(/\D/g,'');if(val.length===9)phone.value='+998 '+val.slice(0,2)+' '+val.slice(2,5)+' '+val.slice(5,7)+' '+val.slice(7);else if(val.length===12&&val.startsWith('998'))phone.value='+'+val.slice(0,3)+' '+val.slice(3,5)+' '+val.slice(5,8)+' '+val.slice(8,10)+' '+val.slice(10)});
form.addEventListener('submit',e=>{e.preventDefault();const result=$('.form-result',form);result.hidden=true;phone.setCustomValidity('');const digits=phone.value.replace(/\D/g,'');if(!((digits.length===12&&digits.startsWith('998'))||digits.length===9)){phone.setCustomValidity('O‘zbekiston telefon raqamini to‘liq kiriting: +998 90 123 45 67.');phone.reportValidity();return}if(!form.reportValidity())return;const data=new FormData(form);let drafts=[];try{drafts=JSON.parse(localStorage.getItem('asaxiy-demo-leads')||'[]');if(!Array.isArray(drafts))drafts=[];drafts.push({name:String(data.get('name')).trim(),phone:phone.value,question:String(data.get('question')||'').trim(),consent:true,created:new Date().toISOString()});localStorage.setItem('asaxiy-demo-leads',JSON.stringify(drafts.slice(-20)));result.textContent='So‘rov shu qurilmada saqlandi. Jamoa bilan bog‘lanish: +998 78 555 05 22.';form.reset()}catch{result.textContent='Brauzer so‘rovni saqlashga ruxsat bermadi. Bevosita bog‘lanish: +998 78 555 05 22.'}result.hidden=false;result.scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'})})});
$('[data-clear-leads]')?.addEventListener('click',()=>{try{localStorage.removeItem('asaxiy-demo-leads');$('#clear-status').textContent='Ushbu brauzerdagi so‘rovlar o‘chirildi.'}catch{$('#clear-status').textContent='Brauzer xotirasiga kirish cheklangan.'}});
})();
