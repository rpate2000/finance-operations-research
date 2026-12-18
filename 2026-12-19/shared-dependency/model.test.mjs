import test from 'node:test';import assert from 'node:assert/strict';import {solve} from './model.mjs';
const base={minutes:45,rate:12,capacity:20,threshold:90,cutover:10};
test('independent benchmark',()=>assert.deepEqual(solve(base,false),{cases:120,clear:60,passes:true}));
test('shared benchmark',()=>assert.deepEqual(solve(base,true),{cases:540,clear:113,passes:false}));
test('ties, instant alternative and overloaded route',()=>{
 assert.deepEqual(solve({...base,cutover:50},false),solve(base,true));
 assert.equal(solve({...base,cutover:0},false).cases,0);
 assert.equal(solve({...base,capacity:12},false).clear,null);
 assert.equal(solve({...base,threshold:60},false).passes,true);
 assert.throws(()=>solve({...base,rate:0},false),RangeError);
});
test('bounded scenario sweep',()=>{for(let m=15;m<=90;m+=5)for(let c=0;c<=45;c+=5)for(let r=4;r<=24;r++)for(let cap=8;cap<=28;cap+=5){const x={...base,minutes:m,cutover:c,rate:r,capacity:cap};assert.ok(solve(x,true).cases>=solve(x,false).cases)}});
