(()=>{'use strict';const scenes=[...document.querySelectorAll('.biz-scene')];if(!scenes.length)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),header=document.querySelector('.site-header');
let raf=0;const states=scenes.map(el=>({el,media:el.querySelector('.biz-scene-media'),x:0,y:0,targetX:0,targetY:0,active:true}));
function schedule(){if(!raf&&!document.hidden)raf=requestAnimationFrame(render)}
function render(){raf=0;let moving=false;const vh=innerHeight,nav=header?.offsetHeight||80;let over=false;
 for(const s of states){const r=s.el.getBoundingClientRect();if(r.top<nav&&r.bottom>nav)over=true;
  if(reduced.matches){s.media.style.transform='none';s.el.style.setProperty('--biz-copy-y','0px');continue}
  if(!s.active)continue;s.x+=(s.targetX-s.x)*.13;s.y+=(s.targetY-s.y)*.13;
  const p=Math.max(-1,Math.min(1,(vh/2-r.top-r.height/2)/(vh/2+r.height/2))),parallax=innerWidth<=700?28:65;
  s.media.style.transform=`perspective(1600px) translate3d(${(-s.x*12).toFixed(2)}px,${(p*parallax-s.y*9).toFixed(2)}px,0) rotateX(${(s.y*1.5).toFixed(3)}deg) rotateY(${(-s.x*1.8).toFixed(3)}deg) scale(1.035)`;
  s.el.style.setProperty('--biz-copy-y',`${(-p*18).toFixed(2)}px`);
  if(Math.abs(s.targetX-s.x)+Math.abs(s.targetY-s.y)>.003)moving=true;
 }header?.classList.toggle('over-business-hero',over);if(moving)schedule();}
for(const s of states){s.el.addEventListener('pointermove',e=>{if(!fine.matches||reduced.matches)return;const r=s.el.getBoundingClientRect();s.targetX=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));s.targetY=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));schedule()},{passive:true});s.el.addEventListener('pointerleave',()=>{s.targetX=s.targetY=0;schedule()})}
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const s=states.find(s=>s.el===entry.target);s.active=entry.isIntersecting;s.media.style.willChange=s.active&&!reduced.matches?'transform':'auto'}schedule()},{rootMargin:'100px'});states.forEach(s=>observer.observe(s.el))}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);reduced.addEventListener('change',()=>{for(const s of states){s.x=s.y=s.targetX=s.targetY=0;s.media.style.willChange=s.active&&!reduced.matches?'transform':'auto'}schedule()});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else schedule()});schedule();
})();
