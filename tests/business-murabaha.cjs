const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {calculate}=require('../dist/assets/business-murabaha.js');
for(const [a,m,markup,total,monthly]of [[100000000,12,20000000,120000000,10000000],[50000000,6,10000000,60000000,10000000],[200000000,24,40000000,240000000,10000000]])assert.deepEqual(calculate(a,m),{amount:a,months:m,markup,total,monthly});
assert.equal(calculate(100000000,6).markup,calculate(100000000,24).markup);
for(const [a,m]of [[0,12],[-1,12],[NaN,12],[Infinity,12],[1e12+1,12],[100,0],[100,1.5],[100,61],[100,NaN],[100.5,12]])assert.equal(calculate(a,m),null);
assert.ok(calculate(1e12,60));assert.equal(calculate(123,7).total,147.6);
function field(value=''){return {value,attrs:{},events:{},textContent:'',setAttribute(k,v){this.attrs[k]=v},addEventListener(e,f){this.events[e]=f},focus(){this.focused=true},dispatchEvent(event){this.dispatched=event}}}
const amount=field('100 000 000'),months=field('12'),error=field(),apply=field(),target=field(),plan=field(),preset=field();preset.dataset={murAmount:'50000000'};
const outputs=Object.fromEntries(['mur-monthly','mur-capital','mur-markup','mur-total'].map(id=>[id,field()]));const period=field();
const form={querySelector(s){return {'#mur-amount':amount,'#mur-months':months,'#mur-error':error}[s]},querySelectorAll(s){return s==='[data-mur-amount]'?[preset]:[]},addEventListener(){}};
const document={querySelector(s){return {'#mur-form':form,'#mur-apply':apply,'#mur-period':period,'#biz-amount':target,'#biz-plan':plan}[s]},getElementById:id=>outputs[id]};
vm.runInNewContext(fs.readFileSync('dist/assets/business-murabaha.js','utf8'),{document,Event});
assert.equal(error.hidden,true);assert.equal(outputs['mur-monthly'].textContent.replace(/\s/g,''),'10000000');
amount.value='';amount.events.input();assert.equal(error.hidden,false);assert.equal(outputs['mur-monthly'].textContent,'—');let prevented=false;apply.events.click({preventDefault(){prevented=true}});assert.equal(prevented,true);
amount.value='100.5';amount.events.input();assert.equal(error.hidden,false);
preset.events.click();assert.equal(error.hidden,true);apply.events.click({preventDefault(){}});assert.equal(target.value,'50000000');assert.equal(target.dispatched.type,'input');assert.equal(target.dispatched.bubbles,true);assert.match(plan.value,/Murobaha/);
plan.value='My own business plan';apply.events.click({preventDefault(){}});assert.equal(plan.value,'My own business plan');
console.log('Passed: 3 payment examples, flat term markup, boundaries, invalid inputs, live results, presets and application handoff without overwriting user text.');
