const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function setup(blocked=false){
 const handlers=new Map(),storage=new Map();
 const button=()=>({hidden:false,addEventListener(e,fn){handlers.set(this.id+e,fn)}});
 const fields=['founder','phone','company','tin','activity','location','description','purpose','amount','plan','consent'].map(name=>({name,value:name==='phone'?'+998901234567':name==='tin'?'123456789':name==='amount'?'50000000':'Test',custom:'',valid:true,focus(){},setCustomValidity(v){this.custom=v},checkValidity(){return this.valid&&!this.custom&&this.value!==''},reportValidity(){return this.checkValidity()},addEventListener(){}}));
 const groups=[fields.slice(0,4),fields.slice(4,7),fields.slice(7)];
 const sections=groups.map(items=>({hidden:false,querySelectorAll(){return items},querySelector(){return items[0]}}));
 const progress=[0,1,2].map(()=>({setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}}));
 const controls={'.biz-next':button(),'.biz-back':button(),'.biz-submit':button(),'.biz-form-status':{},'.form-result':{hidden:true,scrollIntoView(){}}};for(const [id,b]of Object.entries(controls))b.id=id;
 const form={elements:Object.fromEntries(fields.map(f=>[f.name,f])),querySelectorAll(s){return s==='fieldset'?sections:progress},querySelector(s){return controls[s]},addEventListener(e,f){handlers.set('form'+e,f)}};
 const context={document:{querySelector(){return form}},FormData:class{constructor(){return fields.map(f=>[f.name,f.value])}},Date,matchMedia:()=>({matches:true}),localStorage:{getItem:k=>storage.get(k),setItem(k,v){if(blocked)throw Error('denied');storage.set(k,v)}}};
 vm.runInNewContext(fs.readFileSync('dist/assets/for-business.js','utf8'),context);
 const event={preventDefault(){}};
 return {form,fields,sections,controls,storage,next:()=>handlers.get('.biz-nextclick')(),back:()=>handlers.get('.biz-backclick')(),submit:()=>handlers.get('formsubmit')(event)};
}
let x=setup();assert.deepEqual(x.sections.map(s=>s.hidden),[false,true,true]);
x.form.elements.phone.value='123';x.next();assert.equal(x.sections[0].hidden,false);assert.match(x.form.elements.phone.custom,/Telefon/);
x.form.elements.phone.value='+998901234567';x.form.elements.tin.valid=false;x.next();assert.equal(x.sections[0].hidden,false);
x.form.elements.tin.valid=true;x.next();assert.equal(x.sections[1].hidden,false);x.back();assert.equal(x.form.elements.company.value,'Test');x.submit();assert.equal(x.sections[1].hidden,false);x.next();assert.equal(x.sections[2].hidden,false);
x.form.elements.amount.valid=false;x.submit();assert.equal(x.storage.size,0);assert.equal(x.sections[2].hidden,false);
x.form.elements.amount.valid=true;x.submit();const saved=JSON.parse(x.storage.get('asaxiy-demo-business-applications'));assert.equal(saved.length,1);for(const f of x.fields)assert.equal(saved[0][f.name],f.value);assert.match(x.controls['.form-result'].textContent,/saqlandi/);
x=setup(true);x.next();x.next();x.submit();assert.match(x.controls['.form-result'].textContent,/saqlab bo‘lmadi/);
console.log('Passed: step navigation, phone and field validation, Enter progression, value retention, full application persistence, storage failure.');
