(()=>{'use strict';const gallery=document.querySelector('.ic-gallery');if(!gallery)return;const slides=[...gallery.querySelectorAll('[data-impact-photo]')],count=gallery.querySelector('[data-impact-photo-count]'),pause=gallery.querySelector('[data-impact-photo-pause]');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let active=0,paused=reduced,inView=false,timer=null;
function render(n){active=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle('is-active',i===active);s.setAttribute('aria-hidden',String(i!==active))});count.textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}
function schedule(){clearInterval(timer);timer=null;if(!paused&&inView&&!document.hidden&&!gallery.matches(':focus-within'))timer=setInterval(()=>render(active+1),6500)}
function select(n){render(n);schedule()}
gallery.querySelector('[data-impact-photo-next]').addEventListener('click',()=>select(active+1));gallery.querySelector('[data-impact-photo-prev]').addEventListener('click',()=>select(active-1));
function pauseState(){pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'Slayd almashishini davom ettirish':'Slayd almashishini to‘xtatish');pause.textContent=paused?'▷':'Ⅱ'}
pause.addEventListener('click',()=>{paused=!paused;pauseState();schedule()});pauseState();
gallery.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();select(active+1)}else if(e.key==='ArrowLeft'){e.preventDefault();select(active-1)}});
gallery.addEventListener('focusin',()=>{clearInterval(timer);timer=null});gallery.addEventListener('focusout',e=>{if(!gallery.contains(e.relatedTarget))schedule()});
document.addEventListener('visibilitychange',schedule);
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule()},{threshold:.2}).observe(gallery);else{inView=true;schedule()}
let startX=null;gallery.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});gallery.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)select(active+(dx<0?1:-1));startX=null},{passive:true});
})();

(()=>{const hero=document.querySelector('.ic-hero'),header=document.querySelector('#header');if(!hero||!header)return;let scheduled=false;const update=()=>{scheduled=false;header.classList.toggle('over-impact-hero',hero.getBoundingClientRect().bottom>header.offsetHeight)};addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update()})();
