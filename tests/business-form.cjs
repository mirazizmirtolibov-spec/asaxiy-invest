const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function setup(blocked=false){
 const handlers=new Map(),storage=new Map();
 const button=()=>({hidden:false,addEventListener(e,fn){handlers.set(this.id+e,fn)}});
 const names=['founder','phone','company','tin','business_age','monthly_revenue','bank_turnover','gross_margin','net_profit','total_debt','credit_payment','purchase_type','amount','term','consent'];
 const make=name=>({name,value:name==='phone'?'+998901234567':name==='tin'?'123456789':name==='amount'?'50000000':'Test',custom:'',valid:true,focus(){},setCustomValidity(v){this.custom=v},checkValidity(){return this.valid&&!this.custom&&this.value!==''},reportValidity(){return this.checkValidity()},addEventListener(){}});
 const fields=names.map(make),channels=['Asaxiy','Uzum','Chakana','B2B'].map(value=>({...make('sales_channels'),value,checked:false}));
 const groups=[fields.slice(0,4),[...fields.slice(4,11),...channels],fields.slice(11)];
 const sections=groups.map(items=>({hidden:false,querySelectorAll(){return items},querySelector(){return items[0]}}));
 const progress=[0,1,2].map(()=>({setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}}));
 const controls={'.biz-next':button(),'.biz-back':button(),'.biz-submit':button(),'.biz-form-status':{},'.form-result':{hidden:true,scrollIntoView(){}}};for(const [id,b]of Object.entries(controls))b.id=id;
 const form={elements:Object.fromEntries(fields.map(f=>[f.name,f])),querySelectorAll(s){return s==='fieldset'?sections:s==='[name="sales_channels"]'?channels:[]},querySelector(s){return controls[s]},addEventListener(e,f){handlers.set('form'+e,f)}};
 class FormData{constructor(){this.items=[...fields,...channels.filter(c=>c.checked)].map(f=>[f.name,f.value])}[Symbol.iterator](){return this.items[Symbol.iterator]()}getAll(name){return this.items.filter(x=>x[0]===name).map(x=>x[1])}}
 const context={document:{querySelector(){return form},querySelectorAll(){return progress}},FormData,Date,matchMedia:()=>({matches:true}),localStorage:{getItem:k=>storage.get(k),setItem(k,v){if(blocked)throw Error('denied');storage.set(k,v)}}};
 vm.runInNewContext(fs.readFileSync('dist/assets/for-business.js','utf8'),context);
 const event={preventDefault(){}};
 return {form,fields,channels,sections,controls,storage,next:()=>handlers.get('.biz-nextclick')(),back:()=>handlers.get('.biz-backclick')(),submit:()=>handlers.get('formsubmit')(event)};
}
let x=setup();assert.deepEqual(x.sections.map(s=>s.hidden),[false,true,true]);
x.form.elements.phone.value='123';x.next();assert.equal(x.sections[0].hidden,false);
x.form.elements.phone.value='+998901234567';x.form.elements.tin.valid=false;x.next();assert.equal(x.sections[0].hidden,false);
x.form.elements.tin.valid=true;x.next();assert.equal(x.sections[1].hidden,false);x.next();assert.equal(x.sections[1].hidden,false);assert.match(x.channels[0].custom,/tanlang/);
x.channels[0].checked=x.channels[2].checked=true;x.next();assert.equal(x.sections[2].hidden,false);x.back();assert.equal(x.channels[2].checked,true);x.next();
x.form.elements.amount.valid=false;x.submit();assert.equal(x.storage.size,0);x.form.elements.amount.valid=true;x.submit();
const saved=JSON.parse(x.storage.get('asaxiy-demo-business-applications'));assert.equal(saved.length,1);for(const f of x.fields)assert.equal(saved[0][f.name],f.value);assert.deepEqual(saved[0].sales_channels,['Asaxiy','Chakana']);
x=setup(true);x.channels[1].checked=true;x.next();x.next();x.submit();assert.match(x.controls['.form-result'].textContent,/saqlab bo‘lmadi/);
console.log('Passed: official form navigation, phone/TIN checks, sales-channel validation, multiple selections, all fields retained, storage failure.');
