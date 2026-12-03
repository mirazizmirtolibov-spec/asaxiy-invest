(()=>{'use strict';
// Effective annual scenario observed on the official calculator, paid quarterly.
function projectInvestment(initial,monthly,months,reinvest,includePoints=true){
 const quarterlyRate=Math.pow(1.21,1/4)-1;
 const quarterlyFactor=1+quarterlyRate;
 function at(month){
  const quarters=Math.floor(month/3);
  const invested=initial+monthly*month;
  if(!quarters||!invested)return {invested,total:invested};
  if(!reinvest){
   const paidProfit=quarterlyRate*quarters*(initial+monthly*(3*quarters+1)/2);
   return {invested,total:invested+paidProfit};
  }
  const growth=Math.expm1(quarters*Math.log1p(quarterlyRate));
  if(!Number.isFinite(growth))return {invested,total:Infinity};
  // Each quarter earns on the opening balance plus two payments. The third is added afterward.
  const accumulatedPayments=monthly*(2*quarterlyFactor+1)*(growth/quarterlyRate);
  const total=initial*(1+growth)+accumulatedPayments+monthly*(month%3);
  return {invested,total};
 }
 const {invested,total}=at(months);
 const samples=Math.min(months,120);
 const points=includePoints
  ? Array.from({length:samples+1},(_,i)=>at(samples?Math.round(months*(i/samples)):0))
  : [];
 return {invested,total,profit:total-invested,percentage:invested?(total-invested)/invested*100:0,points};
}
if(typeof module!=='undefined'&&module.exports)module.exports={projectInvestment};
if(typeof document==='undefined')return;
const form=document.querySelector('#investment-form');if(!form)return;
const $=s=>document.querySelector(s);
const scientific=new Intl.NumberFormat('uz-UZ',{notation:'scientific',maximumSignificantDigits:4});
const money=n=>n>Number.MAX_SAFE_INTEGER
 ? scientific.format(n)
 : Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ');
const initial=$('#calc-initial'),monthly=$('#calc-monthly'),range=$('#calc-months'),number=$('#calc-months-number'),reinvest=$('#calc-reinvest'),error=$('#calc-error');
const chartTicks=$('#calc-chart-ticks');
const graphScale=$('#calc-graph-scale');

function panelCurves(start, result, visualProfit, y) {
 // The light band is a magnified visual trend. The displayed profit amount
 // still comes from the calculator's projection.
 const capitalGrowth=result.invested-start;
 const startY=y(start);
 const startPoint='M-1 '+startY+' L0 '+startY;
 const first=520/3+' '+y(start+capitalGrowth/3+visualProfit*.055);
 const second=1040/3+' '+y(start+2*capitalGrowth/3+visualProfit*.23);
 const closeArea=endY=>' L521 '+endY+' L521 191 L-1 191 Z';
 const capitalY=y(result.invested),totalY=y(result.invested+visualProfit);
 return {
  capital:startPoint+' L520 '+capitalY+closeArea(capitalY),
  total:startPoint+' C'+first+' '+second+' 520 '+totalY+closeArea(totalY)
 };
}

const amount=el=>Number(el.value.replace(/\s/g,''));
function invalid(el,message){el.setCustomValidity(message);el.setAttribute('aria-invalid','true');error.textContent=message;error.hidden=false;return false;}
function render(){
 error.hidden=true;[initial,monthly,number].forEach(e=>{e.setCustomValidity('');e.removeAttribute('aria-invalid')});
 const start=amount(initial),extra=amount(monthly),months=Number(number.value);
 if(!/^\d[\d\s]*$/.test(initial.value)||!Number.isSafeInteger(start)||start<200000||start>50000000000)return invalid(initial,'Boshlang‘ich sarmoyani 200 mingdan 50 milliard so‘mgacha kiriting.');
 if(!/^\d[\d\s]*$/.test(monthly.value)||!Number.isSafeInteger(extra)||extra<0||extra>50000000000)return invalid(monthly,'Oylik qo‘shimchani 0 dan 50 milliard so‘mgacha kiriting.');
 if(!Number.isSafeInteger(months)||months<1)return invalid(number,'Muddatni musbat butun oy sonida kiriting.');
 if(range){
  if(months>Number(range.max)){
   range.max=months;
   form.querySelector('.calc-range-labels span:last-child').textContent=months+' oy';
  }
  range.value=months;
  range.style.setProperty('--calc-range-progress',((months-1)/(Number(range.max)-1)*100)+'%');
 }
 document.querySelectorAll('[data-month-step]').forEach(b=>b.disabled=months===1&&Number(b.dataset.monthStep)<0);
 const result=projectInvestment(start,extra,months,reinvest.checked,!chartTicks);
 const chart=$('#calc-chart');
 if(!Number.isFinite(result.total)){
  $('#calc-invested').textContent=money(result.invested)+' so‘m';
  $('#calc-profit').textContent='—';
  chart.replaceChildren();
  chart.removeAttribute('aria-describedby');
  chart.setAttribute('aria-label','Natija hisoblash diapazonidan oshdi.');
  chartTicks?.replaceChildren();
  if(graphScale)graphScale.hidden=true;
  return invalid(number,'Bu muddat uchun natija hisoblash diapazonidan oshdi.');
 }
 $('#calc-invested').textContent=money(result.invested)+' so‘m';
 $('#calc-profit').textContent='+'+money(result.profit)+' so‘m';
 if(!chartTicks){
  $('#calc-total').value=money(result.total);
  $('#calc-yield').textContent=result.percentage.toLocaleString('uz-UZ',{maximumFractionDigits:2})+'%';
  $('#calc-status').textContent=months+' oy davomida · '+(reinvest.checked?'reinvestitsiya bilan':'foydani qayta kiritmasdan');$('#calc-chart-end').textContent=months+' oy';
 }
 chart.replaceChildren();
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 520 190');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 const shortTermMagnification=5.25;
 const progressToUnscaledTerm=Math.max(0,months-12)/(60-12);
 const magnification=Math.max(1,shortTermMagnification/(1+(shortTermMagnification-1)*progressToUnscaledTerm));
 const visualProfit=result.profit*magnification;
 const top=chartTicks?result.invested+visualProfit:Math.max(result.total,1)*1.08;
 const bottom=chartTicks?0:Math.max(0,Math.min(start,result.invested)*.65),span=top-bottom;
 const left=chartTicks?0:8,right=chartTicks?520:512;
 const x=i=>left+i/months*(right-left),y=chartTicks?v=>165-v/span*154:v=>180-(v-bottom)/span*168;
 const path=key=>result.points.map((p,i)=>(i?'L':'M')+x(Math.round(months*(i/(result.points.length-1)))).toFixed(2)+','+y(p[key]).toFixed(2)).join(' ');
 const add=(d,cls)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('class',cls);svg.append(p)};
 if(chartTicks){
  graphScale.hidden=visualProfit===result.profit;
  if(graphScale.hidden)chart.removeAttribute('aria-describedby');
  else chart.setAttribute('aria-describedby',graphScale.id);
  // Use a whole-month step that divides the term exactly.
  let intervals = Math.min(months>9999?2:4, months);
  while (months % intervals !== 0) intervals--;
  const monthStep = months / intervals;
  const tickPosition=i=>11+78*i/intervals;
  for(let i=1;i<intervals;i++)add('M'+tickPosition(i)*520/100+' 12V190','calc-gridline');
  const areas=panelCurves(start,result,visualProfit,y);
  add(areas.total,'calc-profit-area');
  add(areas.capital,'calc-area');
  const ticks=Array.from({length:intervals+1},(_,i)=>{
   const month = i * monthStep;
   const tick=document.createElement('span');
   tick.style.setProperty('--calc-tick-x',tickPosition(i)+'%');
   tick.textContent=month?(month>9999?scientific.format(month):month)+' oy':'Bugun';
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
 const chartLabel=months+' oyda kiritilgan mablag‘ '+money(result.invested)+' so‘m, taxminiy foyda '+money(result.profit)+' so‘m.';
 chart.setAttribute('aria-label',chartTicks?'O‘sish tendensiyasi. '+chartLabel:chartLabel);
 return true;
}
[initial,monthly].forEach(el=>{el.addEventListener('input',()=>{el.setCustomValidity('');el.removeAttribute('aria-invalid');if(chartTicks&&el.value.trim())render()});el.addEventListener('blur',()=>{if(/^\d[\d\s]*$/.test(el.value)&&Number.isSafeInteger(amount(el)))el.value=money(amount(el));render()})});
range?.addEventListener('input',()=>{number.value=range.value;render()});number.addEventListener('input',render);reinvest.addEventListener('change',render);
document.querySelectorAll('[data-calc-preset]').forEach(b=>b.addEventListener('click',()=>{$('#'+b.dataset.calcTarget).value=money(Number(b.dataset.calcPreset));render()}));
document.querySelectorAll('[data-month-step]').forEach(b=>b.addEventListener('click',()=>{number.value=Math.max(1,(Number(number.value)||1)+Number(b.dataset.monthStep));render()}));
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
