'use strict';
const assert=require('node:assert/strict');
require('./terrain.js');
const {World,MAT}=globalThis.TerrainLab;
const w=new World(4207), sum=a=>a.reduce((s,v)=>s+v,0);
assert.equal(w.allChunks().length,48);
assert.ok(w.value(0,-8,0)<0);
const e=w.edit({mode:'dig',shape:'sphere',x:0,y:-8,z:0,r:2});
assert.ok(w.value(0,-8,0)>0);
assert.ok(w.value(0,-5,0)<0);
assert.ok(sum(e.removed)>0);
assert.ok(e.dirty.length<48);
for(let i=1;i<MAT.length;i++)assert.equal(w.mass[i],e.removed[i]*MAT[i].rho);
const repeat=w.edit({mode:'dig',shape:'sphere',x:0,y:-8,z:0,r:2});
assert.equal(sum(repeat.removed),0);
assert.equal(repeat.changed,0);
const copy=World.restore(JSON.parse(JSON.stringify(w.snapshot())));
assert.deepEqual(copy.snapshot(),w.snapshot());
const fill=copy.edit({mode:'fill',shape:'sphere',x:0,y:-8,z:0,r:1,mat:6});
assert.ok(copy.value(0,-8,0)<0);
assert.ok(fill.added[6]>0);
const tunnel=new World();tunnel.edit({mode:'dig',shape:'tunnel',x:0,y:-8,z:0,r:1.5,length:8});
assert.ok(tunnel.value(-3,-8,0)>0&&tunnel.value(3,-8,0)>0&&tunnel.value(0,-5,0)<0);
const shaft=new World();shaft.edit({mode:'dig',shape:'box',x:0,y:-2,z:0,r:3});
assert.ok(shaft.value(0,-4,0)>0);
const hit=w.raycast([0,7,0],[0,-1,0]);
assert.ok(hit&&Math.abs(w.value(...hit))<.01);
let tris=0;
for(let k of w.allChunks()){let mesh=w.mesh(k);assert.equal(mesh.length%18,0);assert.ok(mesh.every(Number.isFinite));tris+=mesh.length/18;}
assert.ok(tris>0);
// Compare boundary vertices within numerical tolerance; ignore degenerate duplicates.
function boundary(mesh,x){let out=[];for(let i=0;i<mesh.length;i+=6)if(Math.abs(mesh[i]-x)<1e-5)out.push([mesh[i+1],mesh[i+2]]);return out;}
for(let y of [-2,-1,0])for(let z of [-2,-1,0,1]){let a=boundary(w.mesh('-1,'+y+','+z),0),b=boundary(w.mesh('0,'+y+','+z),0);for(let [p,q] of [[a,b],[b,a]])assert.ok(p.every(v=>q.some(u=>Math.hypot(v[0]-u[0],v[1]-u[1])<3e-5)));}
assert.throws(()=>World.restore({...w.snapshot(),samples:[['0,0,0',[[0,999]]]]}));
assert.throws(()=>w.edit({mode:'dig',shape:'sphere',x:0,y:0,z:0,r:99}));
console.log('PASS: closed cave, intact roof, idempotent digging, material balance, refill, tunnel, shaft, raycast, persistence, mesh seams and validation; '+tris+' triangles.');

const natural=new World(4207);let counts=new Map();for(let i=-32;i<32;i++)for(let j=-32;j<0;j++)for(let k=-32;k<32;k++){if(natural.cellValue(i,j,k)>=0)continue;let m=natural.material(i,j,k);counts.set(m,(counts.get(m)||0)+1);}for(let m of [4,7,8,9,10,11,12])assert.ok(counts.get(m)>0);
const oldSave=new World(4207,1).snapshot();oldSave.version=1;delete oldSave.model;oldSave.mass=oldSave.mass.slice(0,7);assert.equal(World.restore(oldSave).model,1);
for(let method of ['blocks','tetra','nets']){let n=0;for(let k of w.allChunks()){let mesh=w.mesh(k,method);assert.equal(mesh.length%18,0);assert.ok(mesh.every(Number.isFinite));n+=mesh.length/18;}assert.ok(n>0);console.log(method+': '+n+' triangles');}
console.log('PASS: geological deposits, legacy migration, three mesh modes');
