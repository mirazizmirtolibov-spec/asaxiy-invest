(()=>{'use strict';
const motion=matchMedia('(prefers-reduced-motion:reduce)'),opening=document.querySelector('.rv-opening'),stage=document.querySelector('.rv-opening-stage'),hero=document.querySelector('.rv-hero'),goals=document.querySelector('.rv-goals'),slides=[...document.querySelectorAll('[data-story]')],tabs=[...document.querySelectorAll('[data-goal]')];
if(!opening)return;
let order=[2,0,1],selected=0,busy=false,pending=null,ticking=false,progress=0,metrics=null;
const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n)},out=n=>1-Math.pow(1-clamp(n),3);
function layout(){slides.forEach((slide,i)=>{const slot=order.indexOf(i)-1;slide.dataset.slot=String(slot);slide.classList.toggle('is-active',i===selected);slide.style.setProperty('--slot',slot);slide.style.setProperty('--slot-scale',slot===0?1:(413/451));slide.style.setProperty('--slot-opacity',1);slide.style.setProperty('--slot-scale-y',slot===0?1:(583/643));slide.setAttribute('aria-hidden',String(progress<.65&&i!==0));slide.querySelector('.rv-slide-copy').inert=progress<.72||i!==selected;slide.querySelector('.rv-slide-select').tabIndex=-1;});tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===selected));t.tabIndex=i===selected?0:-1});document.querySelectorAll('[data-goal-photo]').forEach(photo=>photo.classList.toggle('active',Number(photo.dataset.goalPhoto)===selected));const current=slides[selected];goals.querySelector('[data-goal-description]').textContent=current.querySelector('.rv-slide-copy p').textContent;goals.querySelector('[data-goal-title]').textContent=current.querySelector('.rv-slide-copy h3').textContent;}
function choose(i){if(i===selected)return;if(busy){pending=i;return;}const from=order.indexOf(i),direction=from===2?-1:1,wrapping=slides[direction===-1?order[0]:order[2]];busy=true;
 const r=wrapping.getBoundingClientRect(),s=getComputedStyle(wrapping),offset=parseFloat(getComputedStyle(stage).getPropertyValue('--side-offset'))||r.width;
 order=direction===-1?[order[1],order[2],order[0]]:[order[2],order[0],order[1]];selected=i;layout();if(opening.classList.contains('is-motion')&&progress>.72)requestAnimationFrame(()=>scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'instant'}));
 if(opening.classList.contains('is-motion')){stage.classList.add('is-rotating');const start=direction===-1?-offset:offset,end=-start;wrapping.style.zIndex='1';wrapping.animate([{transform:`translateX(-50%) translateX(${start}px) scale(.9157428,.9066874)`,opacity:1,offset:0},{transform:`translateX(-50%) translateX(${start*1.65}px) scale(.7)`,opacity:0,offset:.42},{transform:`translateX(-50%) translateX(${end*1.65}px) scale(.7)`,opacity:0,offset:.58},{transform:`translateX(-50%) translateX(${end}px) scale(.9157428,.9066874)`,opacity:1,offset:1}],{duration:760,easing:'cubic-bezier(.22,.7,.25,1)'}).finished.then(finish,finish);}else finish();
 function finish(){wrapping.style.removeProperty('z-index');stage.classList.remove('is-rotating');busy=false;if(pending!==null){const next=pending;pending=null;choose(next)}}
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>choose(i));t.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();choose(n);tabs[n].focus()})});
document.querySelectorAll('[data-story-select]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.storySelect))));
function geometry(p){
 if(!metrics){const photo=hero.querySelector('.rv-hero-photo');metrics={w:stage.clientWidth,h:stage.clientHeight,mobile:innerWidth<=560,rect:stage.getBoundingClientRect(),start:hero.querySelector('.rv-glass-frame').getBoundingClientRect(),pr:photo.getBoundingClientRect(),objectPosition:getComputedStyle(photo).objectPosition};document.querySelector('.rv-aperture-photo img').style.objectPosition=metrics.objectPosition;}
 const {w,h,mobile,rect,start,pr}=metrics;
 const sx=start.left-rect.left,sy=start.top-rect.top,sw=start.width,sh=start.height;
 const fw=w*(mobile?.56:(451/2880)),fh=fw*(643/451),fy=h*(mobile?.43:(709/1620)),q=smooth(p/.78),reveal=out(p/.82);
 const cw=sw+(fw-sw)*q,ch=sh+(fh-sh)*q,cy=sy+(fy-sy)*q,k=cw/sw;
 const css=(key,value)=>stage.style.setProperty(key,typeof value==='number'?value.toFixed(4)+'px':value);
 css('--card-w',cw);css('--card-h',ch);css('--card-y',cy);css('--side-offset',cw*(466/451));
 css('--crop-w',pr.width*k);css('--crop-h',pr.height*k);css('--crop-x',(pr.left-start.left)*k);css('--crop-y',(pr.top-start.top)*k);
 css('--paper-x',sx*(1-reveal));css('--paper-y',sy*(1-reveal));css('--paper-w',sw+(w-sw)*reveal);css('--paper-h',sh+(h-sh)*reveal);
 css('--paper-radius',(16+32*smooth(reveal/.8))*(1-smooth((reveal-.85)/.15)));
 css('--paper-opacity',String(smooth(p/.04)));css('--cards-opacity',String(smooth(p/.12)));css('--cards-copy-opacity',String(smooth((p-.08)/.35)));css('--gallery-opacity',String(smooth((p-.12)/.5)));css('--hero-opacity',String(1-smooth(p/.7)));css('--frame-opacity',String(1-smooth(p/.18)));css('--hero-shift',-h*.4*smooth(p));css('--gallery-shift',h*.035*(1-q));css('--hero-bottom-opacity',String(1-smooth(p/.12)));
}
function update(){ticking=false;const enabled=opening.classList.contains('is-motion');if(!enabled){progress=1;layout();hero.inert=false;goals.inert=false;return;}const rect=opening.getBoundingClientRect(),distance=opening.offsetHeight-stage.offsetHeight;progress=clamp(-rect.top/Math.max(1,distance));geometry(progress);hero.inert=progress>.45;goals.inert=progress<.72;opening.classList.toggle('is-gallery',progress>.72);layout();}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function configure(){metrics=null;opening.classList.toggle('is-motion',!motion.matches);update();}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{metrics=null;schedule()});addEventListener('pageshow',schedule);motion.addEventListener('change',configure);configure();
function endScene(){scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'smooth'})}
hero.querySelector('a[href="#maqsadlar"]')?.addEventListener('click',e=>{if(!opening.classList.contains('is-motion'))return;e.preventDefault();endScene()});
function anchor(){if(location.hash==='#maqsadlar'&&opening.classList.contains('is-motion'))requestAnimationFrame(()=>scrollTo({top:scrollY+opening.getBoundingClientRect().top+opening.offsetHeight-stage.offsetHeight,behavior:'instant'}));}addEventListener('hashchange',anchor);anchor();
})();
