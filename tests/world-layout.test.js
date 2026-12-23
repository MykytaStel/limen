import test from 'node:test';
import assert from 'node:assert/strict';
import {zones,artifactPosition,graphicsBudget} from '../src/world-layout.js';
test('four unique worlds',()=>assert.equal(new Set(zones.map(z=>z.id)).size,4));
test('artifact positions remain on orbital radius',()=>{for(let i=0;i<8;i++){const [x,y,z]=artifactPosition(i,8);assert.ok(Math.abs(Math.hypot(x,z)-3.2)<1e-9);assert.ok(Number.isFinite(y));}});
test('invalid orbital input rejected',()=>assert.throws(()=>artifactPosition(0,0),RangeError));
test('mobile budget bounded',()=>assert.deepEqual(graphicsBudget(390,3),{pixelRatio:1,stars:700}));
test('desktop budget bounded',()=>assert.deepEqual(graphicsBudget(1440,3),{pixelRatio:1.5,stars:2200}));
