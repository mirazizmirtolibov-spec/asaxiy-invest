(()=>{'use strict';
// Effective annual scenario observed on the official calculator, paid quarterly.
function projectInvestment(initial,monthly,months,reinvest){
 const quarterlyRate=Math.pow(1.21,1/4)-1;
 let capital=initial,paidProfit=0;const points=[{invested:initial,total:initial}];
 for(let month=1;month<=months;month++){
  if(month%3===0){const profit=capital*quarterlyRate;if(reinvest)capital+=profit;else paidProfit+=profit;}
  capital+=monthly;points.push({invested:initial+monthly*month,total:capital+paidProfit});
 }
 const invested=initial+monthly*months,total=capital+paidProfit;
 return {invested,total,profit:total-invested,percentage:invested?(total-invested)/invested*100:0,points};
}
if(typeof module!=='undefined'&&module.exports)module.exports={projectInvestment};
if(typeof document==='undefined')return;
const form=document.querySelector('#investment-form');if(!form)return;
const $=s=>document.querySelector(s),money=n=>Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ');
const initial=$('#calc-initial'),monthly=$('#calc-monthly'),range=$('#calc-months'),number=$('#calc-months-number'),reinvest=$('#calc-reinvest'),error=$('#calc-error');
const chartTicks=$('#calc-chart-ticks');

function panelCurves(points, months, x, y) {
 // Quarterly samples show the overall trend while keeping payout dates and final values exact.
 const samples=points.flatMap((point, month)=>month%3===0||month===months?[{...point,month}]:[]);
 const capital=samples.map(point=>point.invested);
 const profit=samples.map(point=>point.total-point.invested);
 function slopes(values) {
  const rates=values.slice(1).map((value,i)=>(value-values[i])/(samples[i+1].month-samples[i].month));
  return values.map((_,i)=>{
   if(i===0)return 0;
   if(i===values.length-1)return rates[i-1];
   const left=rates[i-1],right=rates[i];
   return left>0&&right>0?2*left*right/(left+right):0;
  });
 }
 const capitalSlopes=slopes(capital),profitSlopes=slopes(profit);
 function area(values,tangents) {
  let path='M'+x(0)+','+y(values[0]);
  for(let i=1;i<samples.length;i++){
   const from=samples[i-1].month,to=samples[i].month,third=(to-from)/3;
   path+=' C'+x(from+third)+','+y(values[i-1]+tangents[i-1]*third)+
     ' '+x(to-third)+','+y(values[i]-tangents[i]*third)+' '+x(to)+','+y(values[i]);
  }
  return path+' L520 190 L0 190 Z';
 }
 return {
  capital:area(capital,capitalSlopes),
  total:area(samples.map(point=>point.total),capitalSlopes.map((rate,i)=>rate+profitSlopes[i]))
 };
}

const amount=el=>Number(el.value.replace(/\s/g,''));
function invalid(el,message){el.setCustomValidity(message);el.setAttribute('aria-invalid','true');error.textContent=message;error.hidden=false;return false;}
function render(){
 error.hidden=true;[initial,monthly,number].forEach(e=>{e.setCustomValidity('');e.removeAttribute('aria-invalid')});
 const start=amount(initial),extra=amount(monthly),months=Number(number.value);
 if(!/^\d[\d\s]*$/.test(initial.value)||!Number.isSafeInteger(start)||start<200000||start>50000000000)return invalid(initial,'Boshlang‘ich sarmoyani 200 mingdan 50 milliard so‘mgacha kiriting.');
 if(!/^\d[\d\s]*$/.test(monthly.value)||!Number.isSafeInteger(extra)||extra<0||extra>50000000000)return invalid(monthly,'Oylik qo‘shimchani 0 dan 50 milliard so‘mgacha kiriting.');
 if(!Number.isInteger(months)||months<1||months>60)return invalid(number,'Muddatni 1 dan 60 oygacha kiriting.');
 range?.style.setProperty('--calc-range-progress',((months-1)/59*100)+'%');
 document.querySelectorAll('[data-month-step]').forEach(b=>b.disabled=(months===1&&Number(b.dataset.monthStep)<0)||(months===60&&Number(b.dataset.monthStep)>0));
 const result=projectInvestment(start,extra,months,reinvest.checked);
 $('#calc-invested').textContent=money(result.invested)+' so‘m';
 $('#calc-profit').textContent='+'+money(result.profit)+' so‘m';
 if(!chartTicks){
  $('#calc-total').value=money(result.total);
  $('#calc-yield').textContent=result.percentage.toLocaleString('uz-UZ',{maximumFractionDigits:2})+'%';
  $('#calc-status').textContent=months+' oy davomida · '+(reinvest.checked?'reinvestitsiya bilan':'foydani qayta kiritmasdan');$('#calc-chart-end').textContent=months+' oy';
 }
 const chart=$('#calc-chart');chart.replaceChildren();
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 520 190');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 const top=Math.max(result.total,1)*(chartTicks?1.035:1.08),bottom=chartTicks?0:Math.max(0,Math.min(start,result.invested)*.65),span=top-bottom;
 const left=chartTicks?0:8,right=chartTicks?520:512;
 const x=i=>left+i/months*(right-left),y=chartTicks?v=>185-v/span*181:v=>180-(v-bottom)/span*168;
 const path=key=>result.points.map((p,i)=>(i?'L':'M')+x(i).toFixed(2)+','+y(p[key]).toFixed(2)).join(' ');
 const add=(d,cls)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('class',cls);svg.append(p)};
 if(chartTicks){
  // Use a whole-month step that divides the term exactly.
  let intervals = Math.min(4, months);
  while (months % intervals !== 0) intervals--;
  const monthStep = months / intervals;
  for(let i=1;i<intervals;i++)add('M'+x(i*monthStep)+' 0V180','calc-gridline');
  const areas=panelCurves(result.points,months,x,y);
  add(areas.total,'calc-profit-area');
  add(areas.capital,'calc-area');
  const ticks=Array.from({length:intervals+1},(_,i)=>{
   const month = i * monthStep;
   const tick=document.createElement('span');
   tick.style.setProperty('--calc-tick-x',Math.min(89,Math.max(11,i/intervals*100))+'%');
   tick.textContent=month?month+' oy':'Bugun';
   return tick;
  });
  chartTicks.replaceChildren(...ticks);
 }else{
  [44,108,180].forEach(v=>add('M8 '+v+'H512','calc-gridline'));
  add(path('total')+' L512 180 L8 180 Z','calc-area');
  add(path('invested'),'calc-capital-line');add(path('total'),'calc-total-line');
  const dot=document.createElementNS(ns,'circle');dot.setAttribute('cx','512');dot.setAttribute('cy',y(result.total));dot.setAttribute('r','4');dot.setAttribute('class','calc-endpoint');svg.append(dot);
 }
 chart.append(svg);
 document.querySelectorAll('[data-calc-preset]').forEach(b=>{const active=amount($('#'+b.dataset.calcTarget))===Number(b.dataset.calcPreset);b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))});
 chart.setAttribute('aria-label',months+' oyda kiritilgan mablag‘ '+money(result.invested)+' so‘m, taxminiy foyda '+money(result.profit)+' so‘m.');
 return true;
}
[initial,monthly].forEach(el=>{el.addEventListener('input',()=>{el.setCustomValidity('');el.removeAttribute('aria-invalid');if(chartTicks&&el.value.trim())render()});el.addEventListener('blur',()=>{if(/^\d[\d\s]*$/.test(el.value)&&Number.isSafeInteger(amount(el)))el.value=money(amount(el));render()})});
range?.addEventListener('input',()=>{number.value=range.value;render()});number.addEventListener('input',()=>{if(range&&Number(number.value)>=1&&Number(number.value)<=60)range.value=number.value;render()});reinvest.addEventListener('change',render);
document.querySelectorAll('[data-calc-preset]').forEach(b=>b.addEventListener('click',()=>{$('#'+b.dataset.calcTarget).value=money(Number(b.dataset.calcPreset));render()}));
document.querySelectorAll('[data-month-step]').forEach(b=>b.addEventListener('click',()=>{const value=Math.max(1,Math.min(60,(Number(number.value)||1)+Number(b.dataset.monthStep)));number.value=value;range.value=value;render()}));
form.addEventListener('submit',e=>{e.preventDefault();if(!render())form.reportValidity()});
render();

if(chartTicks){
 const calculator=form.closest('#kalkulyator');
 const heading=calculator.querySelector('h2');
 const header=$('#header');
 let userMoved=false;
 let nearHeading=false;
 let width=innerWidth;
 const isTarget=()=>location.hash==='#kalkulyator';
 const align=()=>calculator.scrollIntoView({block:'start',behavior:'instant'});
 const rememberPosition=()=>{
  const top=heading.getBoundingClientRect().top;
  nearHeading=isTarget()&&top>=0&&top<((header?.offsetHeight??0)+100);
 };
 const markUserMovement=()=>{userMoved=true;};
 addEventListener('wheel',markUserMovement,{once:true,passive:true});
 addEventListener('touchmove',markUserMovement,{once:true,passive:true});
 addEventListener('pointerdown',markUserMovement,{once:true,passive:true});
 addEventListener('keydown',markUserMovement,{once:true});
 const alignAfterLoad=()=>{
  document.fonts.ready.then(()=>{
   if(isTarget()&&!userMoved)requestAnimationFrame(()=>{if(isTarget()&&!userMoved)align();});
  });
 };
 if(document.readyState==='complete')alignAfterLoad();
 else addEventListener('load',alignAfterLoad,{once:true});
 addEventListener('hashchange',()=>{if(isTarget())align();});
 addEventListener('scroll',rememberPosition,{passive:true});
 addEventListener('resize',()=>{
  if(innerWidth===width)return;
  width=innerWidth;
  if(!nearHeading)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(isTarget())align();}));
 });
 rememberPosition();
}
})();
