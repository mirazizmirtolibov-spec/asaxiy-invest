(()=>{'use strict';
const motion=matchMedia('(prefers-reduced-motion:reduce)'),opening=document.querySelector('.rv-opening'),stage=document.querySelector('.rv-opening-stage'),hero=document.querySelector('.rv-hero'),goals=document.querySelector('.rv-goals'),slides=[...document.querySelectorAll('[data-story]')],tabs=[...document.querySelectorAll('[data-goal]')];
if(!opening)return;
// Keep all foreground cards above the frosted sheet in the same WebKit layer.
slides.forEach(slide=>goals.prepend(slide));
const heroPhoto=hero.querySelector('.rv-hero-photo'),initialHero={src:heroPhoto.getAttribute('src'),alt:heroPhoto.alt,width:heroPhoto.getAttribute('width'),height:heroPhoto.getAttribute('height')};
function rememberHero(i){const photo=i===0?initialHero:slides[i].querySelector('.rv-slide-photo');heroPhoto.src=i===0?photo.src:photo.getAttribute('src');heroPhoto.alt=photo.alt;heroPhoto.width=Number(i===0?photo.width:photo.getAttribute('width'));heroPhoto.height=Number(i===0?photo.height:photo.getAttribute('height'));heroPhoto.classList.toggle('is-selected-story',i!==0);metrics=null;}
let order=[2,0,1],selected=0,busy=false,pending=null,ticking=false,progress=0,metrics=null,sceneAnimation=null,lastScroll=scrollY;
const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n)},out=n=>1-Math.pow(1-clamp(n),3);
function layout(){slides.forEach((slide,i)=>{const slot=order.indexOf(i)-1;slide.dataset.slot=String(slot);slide.classList.toggle('is-active',i===selected);slide.style.setProperty('--slot',slot);slide.style.setProperty('--slot-scale',slot===0?1:(413/451));slide.style.setProperty('--slot-opacity',1);slide.style.setProperty('--slot-scale-y',slot===0?1:(583/643));slide.setAttribute('aria-hidden',String(progress<.65&&i!==selected));slide.querySelector('.rv-slide-copy').inert=progress<.72||i!==selected;slide.querySelector('.rv-slide-select').tabIndex=-1;});tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===selected));t.tabIndex=i===selected?0:-1});document.querySelectorAll('[data-goal-photo]').forEach(photo=>photo.classList.toggle('active',Number(photo.dataset.goalPhoto)===selected));const current=slides[selected];goals.querySelector('[data-goal-description]').textContent=current.querySelector('.rv-slide-copy p').textContent;goals.querySelector('[data-goal-title]').textContent=current.querySelector('.rv-slide-copy h3').textContent;}
function choose(i){if(i===selected)return;if(busy){pending=i;return;}const from=order.indexOf(i),direction=from===2?-1:1,wrapping=slides[direction===-1?order[0]:order[2]];busy=true;
 const r=wrapping.getBoundingClientRect(),s=getComputedStyle(wrapping),offset=parseFloat(getComputedStyle(stage).getPropertyValue('--side-offset'))||r.width;
 order=direction===-1?[order[1],order[2],order[0]]:[order[2],order[0],order[1]];selected=i;rememberHero(i);geometry(progress);layout();if(opening.classList.contains('is-motion')&&progress>.72)requestAnimationFrame(()=>scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'instant'}));
 if(opening.classList.contains('is-motion')){stage.classList.add('is-rotating');const start=direction===-1?-offset:offset,end=-start;wrapping.style.zIndex='1';wrapping.animate([{transform:`translateX(-50%) translateX(${start}px) scale(.9157428,.9066874)`,opacity:1,offset:0},{transform:`translateX(-50%) translateX(${start*1.65}px) scale(.7)`,opacity:0,offset:.42},{transform:`translateX(-50%) translateX(${end*1.65}px) scale(.7)`,opacity:0,offset:.58},{transform:`translateX(-50%) translateX(${end}px) scale(.9157428,.9066874)`,opacity:1,offset:1}],{duration:480,easing:'cubic-bezier(.22,.7,.25,1)'}).finished.then(finish,finish);}else finish();
 function finish(){wrapping.style.removeProperty('z-index');stage.classList.remove('is-rotating');busy=false;if(pending!==null){const next=pending;pending=null;choose(next)}}
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>choose(i));t.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();choose(n);tabs[n].focus()})});
document.querySelectorAll('[data-story-select]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.storySelect))));
function geometry(p){
 if(!metrics){const photo=hero.querySelector('.rv-hero-photo');metrics={w:stage.clientWidth,h:stage.clientHeight,mobile:innerWidth<=560,rect:stage.getBoundingClientRect(),start:hero.querySelector('.rv-glass-frame').getBoundingClientRect(),pr:photo.getBoundingClientRect(),objectPosition:getComputedStyle(photo).objectPosition};if(selected===0)document.querySelector('.rv-aperture-photo img').style.objectPosition=metrics.objectPosition;}
 const {w,h,mobile,rect,start,pr}=metrics;
 const sx=start.left-rect.left,sy=start.top-rect.top,sw=start.width,sh=start.height;
 const fw=mobile?Math.min(w*.56,h*.29):w*(451/2880),fh=fw*(643/451),fy=mobile?Math.max(h*.43,Math.min(310,h*.46)):h*(709/1620),q=smooth(p/.9),reveal=out(p/.82);
 const cw=sw+(fw-sw)*q,ch=sh+(fh-sh)*q,cy=sy+(fy-sy)*q,k=cw/sw;
 const css=(key,value)=>stage.style.setProperty(key,typeof value==='number'?value.toFixed(4)+'px':value);
 css('--card-w',cw);css('--card-h',ch);css('--card-y',cy);css('--side-offset',cw*(466/451));
 // Side cards travel in from outside the viewport, with a small stagger.
 const left=out((p-.12)/.8),right=out((p-.22)/.78),travel=w*.52;
 css('--left-entry-x',travel*(1-left));css('--right-entry-x',travel*(1-right));
 css('--left-entry-y',h*.055*(1-left));css('--right-entry-y',h*.055*(1-right));
 css('--left-entry-opacity',String(smooth((p-.12)/.3)));css('--right-entry-opacity',String(smooth((p-.22)/.3)));
 css('--left-entry-scale',String(.88+.12*left));css('--right-entry-scale',String(.88+.12*right));
 // Morph the selected landscape photo back into the matching full hero image.
 const blend=smooth(p);
 css('--selected-photo-w',pr.width*k*(1-blend)+cw*blend);css('--selected-photo-h',pr.height*k*(1-blend)+ch*blend);
 css('--selected-photo-x',(pr.left-start.left)*k*(1-blend));css('--selected-photo-y',(pr.top-start.top)*k*(1-blend));
 css('--crop-w',pr.width*k);css('--crop-h',pr.height*k);css('--crop-x',(pr.left-start.left)*k);css('--crop-y',(pr.top-start.top)*k);
 css('--paper-x',sx*(1-reveal));css('--paper-y',sy*(1-reveal));css('--paper-w',sw+(w-sw)*reveal);css('--paper-h',sh+(h-sh)*reveal);
 css('--paper-radius',(16+32*smooth(reveal/.8))*(1-smooth((reveal-.85)/.15)));
 css('--paper-opacity',String(smooth(p/.04)));css('--cards-opacity',String(smooth(p/.12)));css('--cards-copy-opacity',String(smooth((p-.38)/.52)));css('--gallery-opacity',String(smooth((p-.3)/.6)));css('--hero-opacity',String(1-smooth(p/.7)));css('--frame-opacity',String(1-smooth(p/.18)));css('--hero-shift',-h*.4*smooth(p));css('--gallery-shift',h*.035*(1-q));css('--hero-bottom-opacity',String(1-smooth(p/.12)));
}
// Scroll is a trigger, not a scrubber: once started, the scene finishes on its own clock.
function renderScene(p){const header=document.querySelector('.site-header');header?.classList.toggle('over-frosted-scene',p>.08&&opening.getBoundingClientRect().bottom>header.offsetHeight);progress=clamp(p);geometry(progress);hero.inert=progress>.45;goals.inert=progress<.72;opening.classList.toggle('is-gallery',progress>.72);layout();}
function sceneBounds(){const start=scrollY+opening.getBoundingClientRect().top;return {start,end:start+opening.offsetHeight-stage.offsetHeight};}
function transitionScene(target){
 if(sceneAnimation||!opening.classList.contains('is-motion'))return;
 const bounds=sceneBounds(),from=progress,startY=scrollY,endY=target?bounds.end:bounds.start;
 sceneAnimation={target,start:null};opening.classList.add('is-transitioning');
 function frame(now){if(!sceneAnimation)return;if(sceneAnimation.start===null)sceneAnimation.start=now;
  const t=clamp((now-sceneAnimation.start)/600),e=t;
  renderScene(from+(target-from)*e);scrollTo({top:startY+(endY-startY)*e,behavior:'instant'});lastScroll=scrollY;
  if(t<1)requestAnimationFrame(frame);else{sceneAnimation=null;opening.classList.remove('is-transitioning');lastScroll=scrollY;}
 }
 requestAnimationFrame(frame);
}
function update(){ticking=false;const enabled=opening.classList.contains('is-motion');if(!enabled){progress=1;layout();hero.inert=false;goals.inert=false;lastScroll=scrollY;return;}if(sceneAnimation)return;
 const {start,end}=sceneBounds(),y=scrollY,delta=y-lastScroll;lastScroll=y;
 if(y<=start){renderScene(0);return;}if(y>=end){renderScene(1);return;}
 if(delta>0&&progress<1)transitionScene(1);else if(delta<0&&progress>0)transitionScene(0);else renderScene(progress>=.5?1:0);
}
// Trigger immediately on wheel/touch, then suppress momentum until the scene settles.
function triggerDirection(direction){
 if(!opening.classList.contains('is-motion')||sceneAnimation)return false;
 const {start,end}=sceneBounds(),y=scrollY;
 if(y<start-1||y>end+1)return false;
 if(direction>0&&progress<1){transitionScene(1);return true;}
 if(direction<0&&progress>0){transitionScene(0);return true;}
 return false;
}
addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(sceneAnimation||triggerDirection(e.deltaY))e.preventDefault();},{passive:false});
let touchY=null;
addEventListener('touchstart',e=>{touchY=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
addEventListener('touchmove',e=>{if(e.touches.length!==1||touchY===null)return;const dy=touchY-e.touches[0].clientY;if(sceneAnimation||(Math.abs(dy)>8&&triggerDirection(dy)))e.preventDefault();},{passive:false});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select,[contenteditable]')||e.metaKey||e.ctrlKey||e.altKey)return;const d=['ArrowDown','PageDown',' '].includes(e.key)?(e.shiftKey?-1:1):['ArrowUp','PageUp'].includes(e.key)?-1:0;if(d&&(sceneAnimation||triggerDirection(d)))e.preventDefault();});
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function configure(){metrics=null;opening.classList.toggle('is-motion',!motion.matches && !hero.querySelector('.rv-triangle-light'));update();}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{metrics=null;schedule()});addEventListener('pageshow',schedule);motion.addEventListener('change',configure);configure();
function endScene(){transitionScene(1)}
hero.querySelector('a[href="#maqsadlar"]')?.addEventListener('click',e=>{if(!opening.classList.contains('is-motion'))return;e.preventDefault();endScene()});
function anchor(){if(location.hash==='#maqsadlar'&&opening.classList.contains('is-motion'))requestAnimationFrame(()=>scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'instant'}));}addEventListener('hashchange',anchor);anchor();
})();

(()=>{const photo=document.querySelector('.home-page .rv-impact'),header=document.querySelector('.home-page .site-header');if(!photo||!header)return;let ticking=false;const update=()=>{ticking=false;const r=photo.getBoundingClientRect(),h=header.offsetHeight;header.classList.toggle('over-photo-section',r.top<h&&r.bottom>h)};addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update()})();

(()=>{const root=document.querySelector('.rv-money-path');if(!root)return;const tabs=[...root.querySelectorAll('[data-money-step]')],panels=[...root.querySelectorAll('[role="tabpanel"]')];function select(i,focus=false){tabs.forEach((b,n)=>{b.classList.toggle('is-active',n===i);b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;panels[n].hidden=n!==i});if(focus)tabs[i].focus()}tabs.forEach((b,i)=>{b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();select(n,true)})})})();

// Keep the decorative light separate from the existing scroll transition.
(() => {
  const hero = document.querySelector('.rv-hero');
  if (!hero || !hero.querySelector('.rv-triangle-light') ||
      !matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  let x = 50, y = 0, targetX = x, targetY = y;
  function paint() {
    x += (targetX - x) * .18;
    y += (targetY - y) * .18;
    hero.style.setProperty('--light-x', x.toFixed(2) + '%');
    hero.style.setProperty('--light-y', y.toFixed(2) + '%');
    frame = Math.abs(targetX - x) + Math.abs(targetY - y) > .15
      ? requestAnimationFrame(paint) : 0;
  }
  function follow() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
    const nextX = inside ? (event.clientX - rect.left) / rect.width * 100 : 50;
    const nextY = inside ? (event.clientY - rect.top) / rect.height * 100 : 0;
    if (nextX === targetX && nextY === targetY) return;
    targetX = nextX;
    targetY = nextY;
    follow();
  }, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', () => {
    targetX = 50;
    targetY = 0;
    follow();
  });
})();
