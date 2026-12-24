import test from 'node:test';import assert from 'node:assert/strict';import {nextScale} from '../src/render-budget.js';
test('reduces resolution on slow frames',()=>assert.ok(nextScale(1,30)<1));
test('respects bounds',()=>{assert.equal(nextScale(.65,40),.65);assert.equal(nextScale(1.5,10),1.5);});
test('stable on normal frame timing',()=>assert.equal(nextScale(1,17),1));
