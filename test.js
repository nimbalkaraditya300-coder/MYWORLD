'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const gl=new Proxy({}, {get:(_,k)=>['getShaderParameter','getProgramParameter'].includes(k)?()=>true:()=>({})});
const elements=new Map();function el(){return {style:{},classList:{add(){},remove(){},toggle(){}},append(){},appendChild(){},replaceChildren(){},addEventListener(){},focus(){},getContext(){return gl;}};}
const document={getElementById(k){if(!elements.has(k))elements.set(k,el());return elements.get(k);},createElement:el,addEventListener(){}};
const ctx=vm.createContext({document,window:{addEventListener(){}},performance:{now:()=>0},setInterval(){},setTimeout(){},clearTimeout(){},requestAnimationFrame(){},innerWidth:1000,innerHeight:700,devicePixelRatio:1,console,localStorage:{setItem(){},getItem(){return null;}},assert});
vm.runInContext(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`enterGame(false);assert.equal(playing,true);inv.wood=20;inv.stone=20;inv.metal=20;craft(2);assert.equal(inv.ammo,12);extra.hunger=20;eat();assert.equal(extra.hunger,55);select(1);let b=candidate({t:5});assert.equal(b.ok,true);interact();assert.equal(parts.length,1);let s=JSON.parse(JSON.stringify(snapshot()));restore(s);assert.equal(parts.length,1);assert.equal(inv.ammo,12);select(8);fire();assert.equal(inv.ammo,11);extra.creative=true;let oldHunger=extra.hunger;updateExtra(1);assert.equal(extra.hunger,oldHunger);render();`,ctx);
console.log('PASS: startup fallback, crafting, food, construction, save/restore, fictional combat, creative mode, render control flow (mock WebGL)');
