const assert=require('node:assert/strict');
const {projectInvestment:project}=require('../dist/assets/calculator.js');
// Cross-checked against the official calculator's displayed results.
for(const [args,total] of [ [[5000000,0,12,true],6050000], [[5000000,0,12,false],5976177], [[5000000,1000000,3,true],8341662], [[5000000,0,3,true],5244044], [[5000000,1000000,1,true],6000000] ]) assert.equal(Math.round(project(...args).total),total);
for(const reinvest of [true,false])for(const months of [1,2,3,12,60]){const r=project(200000,200000,months,reinvest);assert.equal(r.invested,200000+200000*months);assert.ok(r.total>=r.invested);assert.equal(r.points.length,months+1);assert.ok(Math.abs(r.profit-(r.total-r.invested))<.001)}
assert.ok(project(5000000,1000000,60,true).total>project(5000000,1000000,60,false).total);
for(const [reinvest,total] of [[true,1856095385],[false,1210348832]]){
  const projection=project(5000000,5000000,121,reinvest);
  assert.equal(Math.round(projection.total),total);
  assert.equal(projection.points.at(-1).total,projection.total);
}
assert.ok(!Number.isFinite(project(5000000,5000000,1000000,true,false).total));
assert.ok(Number.isFinite(project(5000000,5000000,1000000,false,false).total));
console.log('Calculator: 5 official examples and contribution/reinvestment checks passed.');
