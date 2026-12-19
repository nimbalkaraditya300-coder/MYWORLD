/* GENESIS experimental volumetric terrain kernel. Units: metres. */
(function(root){
'use strict';
const STEP=.5,N=16,B={x0:-32,x1:32,y0:-32,y1:16,z0:-32,z1:32};
const MAT=[{name:'Air',rho:0,color:[.12,.20,.25]},{name:'Topsoil',rho:1500,color:[.39,.29,.17]},{name:'Clay',rho:1750,color:[.59,.37,.24]},{name:'Rock',rho:2700,color:[.45,.48,.47]},{name:'Iron ore',rho:4000,color:[.64,.37,.22]},{name:'Sand',rho:1600,color:[.76,.65,.43]},{name:'Fill soil',rho:1600,color:[.48,.34,.21]}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),key=(x,y,z)=>x+','+y+','+z;
const OFF=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
// Six tetrahedra along the same body diagonal in every cell; shared faces match.
const TETS=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
function address(x,y,z){let a=Math.floor(x/N),b=Math.floor(y/N),c=Math.floor(z/N);return [key(a,b,c),(x-a*N)+N*((y-b*N)+N*(z-c*N))];}
function get(map,x,y,z){let [k,i]=address(x,y,z);return map.get(k)?.get(i);}
function put(map,x,y,z,v){let [k,i]=address(x,y,z);if(v===undefined){let m=map.get(k);if(m){m.delete(i);if(!m.size)map.delete(k);}return;}if(!map.has(k))map.set(k,new Map());map.get(k).set(i,v);}
function fieldShape(p,o){let x=p[0]-o.x,y=p[1]-o.y,z=p[2]-o.z;if(o.shape==='box'){let q=[Math.abs(x)-o.r,Math.abs(y)-o.r,Math.abs(z)-o.r];return Math.hypot(...q.map(v=>Math.max(0,v)))+Math.min(0,Math.max(...q));}if(o.shape==='tunnel')x-=clamp(x,-o.length/2,o.length/2);return Math.hypot(x,y,z)-o.r;}
class World{
constructor(seed=4207){this.seed=seed;this.samples=new Map();this.materials=new Map();this.revision=0;this.mass=new Float64Array(MAT.length);}
height(x,z){return 1.6*Math.sin(x*.27+this.seed*.003)+.9*Math.cos(z*.32)+.45*Math.sin((x+z)*.72);}
base(x,y,z){return clamp(y*STEP-this.height(x*STEP,z*STEP),-4,4);}
sample(x,y,z){return get(this.samples,x,y,z)??this.base(x,y,z);}
inside(x,y,z){return x>=B.x0&&x<B.x1&&y>=B.y0&&y<B.y1&&z>=B.z0&&z<B.z1;}
value(x,y,z){let i=Math.floor(x/STEP),j=Math.floor(y/STEP),k=Math.floor(z/STEP),a=x/STEP-i,b=y/STEP-j,c=z/STEP-k,v=0;for(let q of OFF)v+=this.sample(i+q[0],j+q[1],k+q[2])*(q[0]?a:1-a)*(q[1]?b:1-b)*(q[2]?c:1-c);return v;}
cellValue(i,j,k){return OFF.reduce((v,q)=>v+this.sample(i+q[0],j+q[1],k+q[2]),0)/8;}
geology(i,j,k){let x=(i+.5)*STEP,y=(j+.5)*STEP,z=(k+.5)*STEP,d=this.height(x,z)-y;if(d<.75)return 1;if(d<2.5)return Math.sin(x*.4+z*.6)>0?2:5;let vein=Math.abs(Math.sin(x*.65+y*.55+z*.18+this.seed*.01));return d>3&&vein<.12&&Math.cos(z*.4-y*.3)>.15?4:3;}
material(i,j,k){return get(this.materials,i,j,k)??this.geology(i,j,k);}
edit(o){if(!o||!['dig','fill'].includes(o.mode)||!['sphere','box','tunnel'].includes(o.shape)||![o.x,o.y,o.z,o.r].every(Number.isFinite)||o.r<.5||o.r>4||o.shape==='tunnel'&&(!Number.isFinite(o.length)||o.length<0||o.length>12)||o.mode==='fill'&&(!Number.isInteger(o.mat)||o.mat<1||o.mat>=MAT.length))throw Error('Invalid brush');
let ext=o.r+(o.shape==='tunnel'?o.length/2:0),lo=[Math.max(B.x0,Math.floor((o.x-ext)/STEP)-1),Math.max(B.y0,Math.floor((o.y-o.r)/STEP)-1),Math.max(B.z0,Math.floor((o.z-o.r)/STEP)-1)],hi=[Math.min(B.x1,Math.ceil((o.x+ext)/STEP)+1),Math.min(B.y1,Math.ceil((o.y+o.r)/STEP)+1),Math.min(B.z1,Math.ceil((o.z+o.r)/STEP)+1)];
const before=new Map(),dirty=new Set(),removed=new Float64Array(MAT.length),added=new Float64Array(MAT.length);
for(let x=lo[0]-1;x<=hi[0];x++)for(let y=lo[1]-1;y<=hi[1];y++)for(let z=lo[2]-1;z<=hi[2];z++)if(this.inside(x,y,z))before.set(key(x,y,z),[this.cellValue(x,y,z)<0,this.material(x,y,z)]);
let changed=0;for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){let b=fieldShape([x*STEP,y*STEP,z*STEP],o);if(b>STEP)continue;let old=this.sample(x,y,z),v=clamp(o.mode==='dig'?Math.max(old,-b):Math.min(old,b),-4,4);if(Math.abs(v-old)<1e-6)continue;put(this.samples,x,y,z,Math.abs(v-this.base(x,y,z))<1e-6?undefined:v);changed++;for(let dx of [-1,0])for(let dy of [-1,0])for(let dz of [-1,0])if(this.inside(x+dx,y+dy,z+dz))dirty.add(key(Math.floor((x+dx)/N),Math.floor((y+dy)/N),Math.floor((z+dz)/N)));}
for(let [k,[was,m]] of before){let [x,y,z]=k.split(',').map(Number),solid=this.cellValue(x,y,z)<0;if(was&&!solid){removed[m]+=STEP**3;this.mass[m]+=STEP**3*MAT[m].rho;put(this.materials,x,y,z,undefined);}else if(!was&&solid){let mat=o.mat||this.geology(x,y,z);added[mat]+=STEP**3;put(this.materials,x,y,z,mat);this.mass[mat]-=STEP**3*MAT[mat].rho;}}
if(changed)this.revision++;return {changed,dirty:[...dirty],removed:Array.from(removed),added:Array.from(added)};
}
allChunks(){let out=[];for(let x=B.x0/N;x<B.x1/N;x++)for(let y=B.y0/N;y<B.y1/N;y++)for(let z=B.z0/N;z<B.z1/N;z++)out.push(key(x,y,z));return out;}
mesh(k){let [cx,cy,cz]=k.split(',').map(Number),out=[],q=N+1,grid=new Float32Array(q**3),ix=(x,y,z)=>x+q*(y+q*z),sx=cx*N,sy=cy*N,sz=cz*N;for(let z=0;z<=N;z++)for(let y=0;y<=N;y++)for(let x=0;x<=N;x++)grid[ix(x,y,z)]=this.sample(sx+x,sy+y,sz+z)||1e-6;
function tri(a,b,c,inside,outside,color){let u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);if(len<1e-9)return;let d=outside.map((v,i)=>v-inside[i]);if(n.reduce((s,v,i)=>s+v*d[i],0)<0){[b,c]=[c,b];n=n.map(v=>-v);}n=n.map(v=>v/len);let light=.54+.46*Math.max(0,(n[0]*.35+n[1]*.85+n[2]*.39));let tint=color.map(v=>v*light);for(let p of [a,b,c])out.push(...p,...tint);}
for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){let val=OFF.map(p=>grid[ix(x+p[0],y+p[1],z+p[2])]),count=val.filter(v=>v<0).length;if(!count||count===8)continue;let pts=OFF.map(p=>[(sx+x+p[0])*STEP,(sy+y+p[1])*STEP,(sz+z+p[2])*STEP]),m=this.material(sx+x,sy+y,sz+z),color=MAT[m].color;if(m===1&&this.height((sx+x)*STEP,(sz+z)*STEP)-(sy+y)*STEP<.6)color=[.32,.48,.22];let edge=(a,b)=>{let t=val[a]/(val[a]-val[b]);return pts[a].map((v,i)=>v+(pts[b][i]-v)*t);};for(let tet of TETS){let a=tet.filter(i=>val[i]<0),b=tet.filter(i=>val[i]>=0);if(!a.length||!b.length)continue;if(a.length===1)tri(...b.map(j=>edge(a[0],j)),pts[a[0]],pts[b[0]],color);else if(b.length===1)tri(...a.map(j=>edge(j,b[0])),pts[a[0]],pts[b[0]],color);else{let p=edge(a[0],b[0]),q=edge(a[0],b[1]),r=edge(a[1],b[0]),s=edge(a[1],b[1]);tri(p,q,r,pts[a[0]],pts[b[0]],color);tri(q,s,r,pts[a[0]],pts[b[0]],color);}}}
return new Float32Array(out);}
raycast(origin,dir,max=120){let last=null;for(let t=0;t<=max;t+=STEP/4){let p=origin.map((v,i)=>v+t*dir[i]);if(!this.inside(...p.map(v=>Math.floor(v/STEP)))){last=null;continue;}let v=this.value(...p);if(v<=0&&last&&last.v>0){let a=last.p,b=p;for(let i=0;i<8;i++){let m=a.map((v,j)=>(v+b[j])/2);if(this.value(...m)<0)b=m;else a=m;}return b;}last={p,v};}return null;}
snapshot(){return {version:1,seed:this.seed,revision:this.revision,samples:[...this.samples].map(([k,v])=>[k,[...v]]),materials:[...this.materials].map(([k,v])=>[k,[...v]]),mass:[...this.mass]};}
static restore(s){if(!s||s.version!==1||!Number.isSafeInteger(s.seed)||!Number.isSafeInteger(s.revision)||s.revision<0||!Array.isArray(s.mass)||s.mass.length!==MAT.length||!s.mass.every(Number.isFinite))throw Error('Invalid save');let w=new World(s.seed);for(let [field,check] of [['samples',v=>Number.isFinite(v)&&v>=-4&&v<=4],['materials',v=>Number.isInteger(v)&&v>0&&v<MAT.length]]){if(!Array.isArray(s[field])||s[field].length>100)throw Error('Invalid chunks');for(let entry of s[field]){if(!Array.isArray(entry)||entry.length!==2)throw Error('Invalid chunk');let [k,a]=entry;if(typeof k!=='string'||!/^[-]?\d+,[-]?\d+,[-]?\d+$/.test(k)||!Array.isArray(a)||a.length>N**3)throw Error('Invalid chunk');let [cx,cy,cz]=k.split(',').map(Number);for(let pair of a){if(!Array.isArray(pair)||pair.length!==2)throw Error('Invalid sample');let [i,v]=pair;if(!Number.isInteger(i)||i<0||i>=N**3||!check(v))throw Error('Invalid sample');let x=cx*N+i%N,y=cy*N+Math.floor(i/N)%N,z=cz*N+Math.floor(i/(N*N));if(x<B.x0||x>B.x1||y<B.y0||y>B.y1||z<B.z0||z>B.z1)throw Error('Sample outside lab');put(w[field],x,y,z,v);}}}w.revision=s.revision;w.mass.set(s.mass);return w;}
}
root.TerrainLab={World,STEP,N,B,MAT};
})(typeof globalThis!=='undefined'?globalThis:this);
