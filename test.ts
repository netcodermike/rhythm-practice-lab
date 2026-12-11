import{test}from'node:test';import assert from'node:assert/strict';import{analyze}from'./core.ts';test('timing on grid and bounded drift',()=>{assert.equal(analyze([0,500,1000],120).rms,0);assert.equal(analyze([0,510,990],120).errors[1],10);assert.throws(()=>analyze([0,0],120));assert.throws(()=>analyze([0,500],0));});

test('an explicit beat origin detects steady late taps and stays fixed after cropping',()=>{
 const all=analyze([35,535,1035,1535],120,0);
 const cropped=analyze([1035,1535],120,0);
 assert.deepEqual(all.errors,[35,35,35,35]);
 assert.deepEqual(cropped.errors,[35,35]);
 assert.equal(cropped.meanSigned,35);
 assert.equal(analyze([1035,1535],120).meanSigned,0);
});

test('clock references support early taps and reject invalid origins',()=>{
 assert.deepEqual(analyze([450,950],120,500).errors,[-50,-50]);
 assert.throws(()=>analyze([0,500],120,Infinity),RangeError);
});
