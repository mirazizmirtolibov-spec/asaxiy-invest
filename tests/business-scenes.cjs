const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const handlers={},motion={matches:false,addEventListener(e,f){handlers.motion=f}},fine={matches:true},jobs=new Map();let id=0;
function scene(top){const events={},props={};return {top,events,props,media:{style:{}},style:{setProperty(k,v){props[k]=v}},querySelector(){return this.media},getBoundingClientRect(){return {top:this.top,bottom:this.top+900,left:0,width:1440,height:900}},addEventListener(e,f){events[e]=f}}}
const scenes=[scene(0),scene(2000)],header={offsetHeight:80,over:false,classList:{toggle(c,v){header.over=v}}};const doc={hidden:false,querySelectorAll:()=>scenes,querySelector:()=>header,addEventListener(e,f){handlers[e]=f}};
const context={document:doc,window:{},innerHeight:900,innerWidth:1440,matchMedia:q=>q.includes('reduced')?motion:fine,requestAnimationFrame(f){jobs.set(++id,f);return id},cancelAnimationFrame:i=>jobs.delete(i),addEventListener(e,f){handlers[e]=f}};
function flush(){let n=0;while(jobs.size){assert.ok(n++<200,'animation must settle');const [i,f]=jobs.entries().next().value;jobs.delete(i);f()}}
vm.runInNewContext(fs.readFileSync('dist/assets/business-scenes.js','utf8'),context);flush();assert.equal(header.over,true);assert.match(scenes[0].media.style.transform,/translate3d/);
assert.equal(scenes[0].events.pointermove,undefined);assert.equal(scenes[0].events.pointerleave,undefined);
scenes[0].top=-250;handlers.scroll();flush();assert.match(scenes[0].media.style.transform,/18\.06px/);assert.equal(jobs.size,0);
scenes[0].top=-1000;handlers.scroll();flush();assert.equal(header.over,false);
motion.matches=true;handlers.motion();flush();assert.equal(scenes[0].media.style.transform,'none');assert.equal(scenes[0].props['--biz-copy-y'],'0px');
console.log('Passed: header contrast at photo boundaries, no pointer listeners, scroll parallax, animation settles, reduced-motion fallback.');
