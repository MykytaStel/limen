import test from 'node:test';import assert from 'node:assert/strict';import {signal,spectrum,life,neural,particleStep} from '../src/lab-math.js';
test('DFT recovers fundamental and harmonic',()=>{const s=spectrum(signal(5,.4));assert.ok(Math.abs(s[5]-1)<1e-9);assert.ok(Math.abs(s[15]-.4)<1e-9);});
test('life blinker',()=>{const a=Array(25).fill(0);[11,12,13].forEach(i=>a[i]=1);assert.deepEqual(life(a,5,5).flatMap((v,i)=>v?[i]:[]),[7,12,17]);});
test('neural output bounded',()=>assert.ok(Math.abs(neural(2,-1).output)<=1));
test('particle attracts toward origin',()=>assert.ok(particleStep({x:2,y:0,vx:0,vy:0},.1,1).x<2));
