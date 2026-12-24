import test from 'node:test';import assert from 'node:assert/strict';import {universe,orbit} from '../src/cosmos-model.js';import {recommend,frameStats} from '../src/observer-model.js';
test('galaxy reproducibility',()=>{assert.deepEqual(universe(42,10),universe(42,10));assert.notDeepEqual(universe(42,10),universe(43,10));});
test('orbit preserves radius',()=>{for(let t=0;t<100;t++)assert.ok(Math.abs(Math.hypot(...orbit(8,t))-8)<1e-9);});
test('recommend least visited',()=>assert.equal(recommend({a:3,b:1},['a','b']),'b'));
test('frame statistics',()=>{assert.equal(frameStats([10,10]).fps,100);assert.equal(frameStats([]),null);});
