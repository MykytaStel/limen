import test from 'node:test';import assert from 'node:assert/strict';import {createFlock,stepFlock} from '../src/flock.js';import {publishSpectrum,audioEnergy} from '../src/audio-signal.js';
test('deterministic 3D flock',()=>assert.deepEqual(createFlock(42),createFlock(42)));
test('flock remains bounded',()=>{let a=createFlock(42,40);for(let i=0;i<100;i++)a=stepFlock(a);assert.ok(a.every(x=>x.p.every(v=>Math.abs(v)<=1)&&Math.hypot(...x.v)<=.02500001));});
test('audio normalization',()=>{assert.equal(publishSpectrum([0,255]),.5);assert.equal(audioEnergy(),.5);assert.equal(publishSpectrum([]),0);});
