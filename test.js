'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const gl=new Proxy({}, {get:(_,k)=>['getShaderParameter','getProgramParameter'].includes(k)?()=>true:()=>({})});
const elements=new Map();function el(){return {style:{},classList:{add(){},remove(){},toggle(){}},append(){},appendChild(){},replaceChildren(){},addEventListener(){},focus(){},getContext(){return gl;}};}
const document={getElementById(k){if(!elements.has(k))elements.set(k,el());return elements.get(k);},createElement:el,addEventListener(){}};
const ctx=vm.createContext({document,window:{addEventListener(){}},performance:{now:()=>0},setInterval(){},setTimeout(){},clearTimeout(){},requestAnimationFrame(){},innerWidth:1000,innerHeight:700,devicePixelRatio:1,console,localStorage:{setItem(){},getItem(){return null;}},assert});
vm.runInContext(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`enterGame(false);assert.equal(playing,true);inv.wood=20;inv.stone=20;inv.metal=20;craft(2);assert.equal(inv.ammo,12);extra.hunger=20;eat();assert.equal(extra.hunger,55);select(1);let b=candidate({t:5});assert.equal(b.ok,true);interact();assert.equal(parts.length,1);let s=JSON.parse(JSON.stringify(snapshot()));restore(s);assert.equal(parts.length,1);assert.equal(inv.ammo,12);select(8);fire();assert.equal(inv.ammo,11);extra.creative=true;let oldHunger=extra.hunger;updateExtra(1);assert.equal(extra.hunger,oldHunger);render();`,ctx);
console.log('PASS: startup fallback, crafting, food, construction, save/restore, fictional combat, creative mode, render control flow (mock WebGL)');

vm.runInContext(`assert.equal(SIZE,200);assert.equal(chunks.size,100);assert.equal(catalog.length,18);assert.ok(resources.some(r=>Math.abs(r.x)>100||Math.abs(r.z)>100));extra.creative=true;select(13);assert.ok(candidate({t:6}));const before=chunks.get('-200,-200').m;rebuildTerrain(0,0);assert.equal(chunks.get('-200,-200').m,before);let legacy=JSON.parse(JSON.stringify(snapshot()));legacy.parts.push({kind:17,x:150,y:ground(150,150)+.45,z:150,rot:0});restore(legacy);assert.equal(parts.at(-1).kind,17);assert.equal(parts.at(-1).x,150);`,ctx);
console.log('PASS: expanded world, chunk-local mesh updates, additional construction and save/restore');
