import test from 'node:test';import assert from 'node:assert/strict';import {chapterAt} from '../src/continuum.js';
test('selects chapter at viewport anchor',()=>assert.equal(chapterAt([{id:'a',top:-10,bottom:30},{id:'b',top:30,bottom:90}],30),'b'));
test('handles gaps',()=>assert.equal(chapterAt([],10),null));
