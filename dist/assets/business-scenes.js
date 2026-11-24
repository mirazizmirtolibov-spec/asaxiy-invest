(()=>{'use strict';const scenes=[...document.querySelectorAll('.biz-scene')];if(!scenes.length)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),header=document.querySelector('.site-header');
let raf=0;const states=scenes.map(el=>({el,media:el.querySelector('.biz-scene-media'),active:true}));
function schedule(){if(!raf&&!document.hidden)raf=requestAnimationFrame(render)}
function render(){raf=0;const vh=innerHeight,nav=header?.offsetHeight||80;let over=false;
 for(const s of states){const r=s.el.getBoundingClientRect();if(r.top<nav&&r.bottom>nav)over=true;
  if(reduced.matches){s.media.style.transform='none';s.el.style.setProperty('--biz-copy-y','0px');continue}
  if(!s.active)continue;
  const p=Math.max(-1,Math.min(1,(vh/2-r.top-r.height/2)/(vh/2+r.height/2))),parallax=innerWidth<=700?28:65;
  s.media.style.transform=`translate3d(0,${(p*parallax).toFixed(2)}px,0) scale(1.035)`;
  s.el.style.setProperty('--biz-copy-y',`${(-p*18).toFixed(2)}px`);
 }header?.classList.toggle('over-business-hero',over);}
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const s=states.find(s=>s.el===entry.target);s.active=entry.isIntersecting;s.media.style.willChange=s.active&&!reduced.matches?'transform':'auto'}schedule()},{rootMargin:'100px'});states.forEach(s=>observer.observe(s.el))}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);reduced.addEventListener('change',()=>{for(const s of states)s.media.style.willChange=s.active&&!reduced.matches?'transform':'auto';schedule()});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else schedule()});schedule();
const cover = states.find(({media}) => media.classList?.contains('biz-cover-slides'));
if (cover) {
  const slides = [...cover.media.querySelectorAll('img')];
  let currentSlide = 0;
  setInterval(() => {
    if (document.hidden || reduced.matches || !cover.active) return;
    const next = (currentSlide + 1) % slides.length;
    if (!slides[next].complete || !slides[next].naturalWidth) return;
    slides[currentSlide].classList.remove('is-current');
    slides[next].classList.add('is-current');
    currentSlide = next;
  }, 10000);
}
})();
