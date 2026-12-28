/* Сцена «гидрат»: 20 молекул воды замыкаются в каркас вокруг метана, ингибитор связывает воду, каркас распадается.
   Ход сцены задаёт прокрутка секции, p от 0 до 1. */
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const sec=document.getElementById('how'),host=document.getElementById('howGl');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const steps=[...sec.querySelectorAll('.how__st')],marks=[...sec.querySelectorAll('.how__nav i')];
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cl=x=>Math.min(1,Math.max(0,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const rdir=()=>{const z=rnd()*2-1,a=rnd()*6.283,r=Math.sqrt(1-z*z);return V(r*Math.cos(a),r*Math.sin(a),z)};

let p=0,cur=-1;
const read=()=>{const r=sec.getBoundingClientRect();p=cl(-r.top/Math.max(1,r.height-innerHeight));
  const k=p<.24?0:p<.6?1:2;if(k!==cur){cur=k;steps.forEach((s,i)=>s.classList.toggle('on',i===k));marks.forEach((s,i)=>s.classList.toggle('on',i<=k))}};

function start(){
  let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return false}
  R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
  host.appendChild(R.domElement);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);
  scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(R),.04).texture;
  const light=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)};
  light(0xffffff,1.3,-4,6,6);light(0xff3b2e,1.8,5,-3,-6);light(0x6f86ff,1.2,6,3,2);
  const G=new THREE.Group();scene.add(G);
  const S=new THREE.SphereGeometry(1,32,22),C=new THREE.CylinderGeometry(1,1,1,14,1,true);
  const inst=(geo,n,o)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshPhysicalMaterial({roughness:.26,metalness:.08,clearcoat:.9,clearcoatRoughness:.12,...o}),n);m.frustumCulled=false;G.add(m);return m};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),SC=V(1,1,1),UP=V(0,1,0),d=V(0,0,0),mid=V(0,0,0);
  const ball=(m,i,pos,s)=>m.setMatrixAt(i,M.compose(pos,Q.identity(),SC.setScalar(Math.max(1e-4,s))));
  const rod=(m,i,a,b,w)=>{d.subVectors(b,a);const l=d.length()||1e-4;mid.addVectors(a,b).multiplyScalar(.5);m.setMatrixAt(i,M.compose(mid,Q.setFromUnitVectors(UP,d.divideScalar(l)),SC.set(Math.max(1e-4,w),l,Math.max(1e-4,w))))};

  /* вершины додекаэдра = молекулы воды в каркасе */
  const f=(1+Math.sqrt(5))/2,vx=[];
  for(const a of[-1,1])for(const b of[-1,1]){for(const c of[-1,1])vx.push(V(a,b,c));vx.push(V(0,a/f,b*f),V(a/f,b*f,0),V(a*f,0,b/f))}
  vx.forEach(v=>v.normalize().multiplyScalar(2.25));
  const ed=[];let el=9;for(let i=0;i<20;i++)for(let j=0;j<i;j++)el=Math.min(el,vx[i].distanceTo(vx[j]));
  for(let i=0;i<20;i++)for(let j=0;j<i;j++)if(vx[i].distanceTo(vx[j])<el*1.05)ed.push([i,j]);

  /* шесть молекул ингибитора: шестичленное кольцо из логотипа */
  const RG=[V(1,.35,.2),V(-1,-.3,.25),V(.15,1,-.2),V(-.2,-1,.15),V(.3,-.2,1),V(-.25,.3,-1)].map((v,i)=>{const n=v.normalize();
    return{to:n.clone().multiplyScalar(3.05),from:n.clone().multiplyScalar(11).add(rdir().multiplyScalar(2)),q:new THREE.Quaternion().setFromUnitVectors(V(0,0,1),rdir()),ax:rdir(),pos:V(0,0,0),r:new THREE.Quaternion(),d:i*.016}});
  const RA=[],RB=[];for(let i=0;i<6;i++){const a=i*Math.PI/3;RA.push({p:V(Math.cos(a)*.6,Math.sin(a)*.6,(i%2?1:-1)*.12),t:i?'C':'O'})}
  for(let i=0;i<6;i++)RB.push([i,(i+1)%6]);
  for(let i=1;i<6;i++){const q=RA[i].p;RA.push({p:V(q.x*1.9,q.y*1.9,-q.z*1.6),t:'O'});RB.push([i,RA.length-1])}

  /* свободные молекулы держатся выше и ниже каркаса, чтобы его не заслонять */
  const far=i=>{const u=rnd()*6.283,k=1+rnd()*3.6;return V(Math.cos(u)*k,(i%2?1:-1)*(3+rnd()*1.7),Math.sin(u)*k)};
  const W=[];for(let i=0;i<44;i++){const cage=i<20,w={cage,a:cage?rdir().multiplyScalar(2.6+rnd()*2.4):far(i),ph:rnd()*6.28,h1:rdir(),h2:null,pos:V(0,0,0),ds:rnd()*.09,do:rnd()*.1};
    w.h2=w.h1.clone().applyAxisAngle(rdir().cross(w.h1).normalize(),1.82);
    if(cage){w.b=vx[i];const near=RG.map(g=>g.to.distanceTo(vx[i])),g=near.indexOf(Math.min(...near));w.g=RG[g];w.c=rdir().add(RG[g].to.clone().normalize().multiplyScalar(.5)).normalize().multiplyScalar(1.65)}W.push(w)}
  const ME=[{a:V(1.1,-.6,.4),b:V(0,0,0),c:V(.6,4.4,1.2)},{a:V(-2.2,3.3,-1)},{a:V(2.6,-3.4,-.8)},{a:V(-2.4,-3.9,1)}].map(m=>({...m,pos:V(0,0,0),ph:rnd()*6}));
  const TH=[V(1,1,1),V(1,-1,-1),V(-1,1,-1),V(-1,-1,1)].map(v=>v.normalize().multiplyScalar(.52));

  const mWO=inst(S,44,{color:0x7fa6f2}),mWH=inst(S,88,{color:0xe6ebf8}),mE=inst(C,ed.length,{color:0xa9c4ff,emissive:0x5f86e8,emissiveIntensity:.55});
  const mMC=inst(S,ME.length,{color:0xf0b24a}),mMH=inst(S,ME.length*4,{color:0xf3e6cc});
  const nR=RG.length,cN=RA.filter(a=>a.t==='C').length,oN=RA.length-cN;
  const mRC=inst(S,nR*cN,{color:0x39457c}),mRO=inst(S,nR*oN,{color:0xc22a20,emissive:0x7a0f08,emissiveIntensity:.35}),mRB=inst(C,nR*RB.length,{color:0x9097b2,metalness:.7});
  const all=[mWO,mWH,mE,mMC,mMH,mRC,mRO,mRB];

  let dist=17;const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;dist=w/h<1?17/Math.max(.62,w/h):17;cam.updateProjectionMatrix()};
  new ResizeObserver(()=>{size();if(reduce)draw(0)}).observe(host);size();
  const t1=V(0,0,0),t2=V(0,0,0),q2=new THREE.Quaternion();let q=reduce?.47:p,mx=0,my=0,gx=0,gy=0;
  sec.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*.5;my=(e.clientY/innerHeight-.5)*.35});

  function draw(t){
    const heat=1-sm(.12,.36,q)*(1-sm(.6,.8,q))*.88;
    const wob=(o,ph,a)=>o.set(o.x+Math.sin(t*.8+ph)*a,o.y+Math.cos(t*.65+ph*1.7)*a,o.z+Math.sin(t*.55+ph*2.3)*a);
    RG.forEach(g=>{const k=sm(.52+g.d,.74+g.d,q);g.k=k;g.pos.lerpVectors(g.from,g.to,k);wob(g.pos,g.d*90,.12);g.r.setFromAxisAngle(g.ax,t*.25+(1-k)*4).multiply(g.q)});
    W.forEach((w,i)=>{
      if(w.cage){const a=sm(.1+w.ds,.33+w.ds,q),b=sm(.62+w.do,.82+w.do,q);w.on=a;w.off=b;
        w.pos.lerpVectors(w.a,w.b,a);if(b>0){t1.copy(w.g.pos).add(w.c);w.pos.lerp(t1,b)}}
      else{w.pos.copy(w.a)}
      wob(w.pos,w.ph,.26*heat);ball(mWO,i,w.pos,.27);
      const an=t*.5*heat+w.ph;[w.h1,w.h2].forEach((h,n)=>{t2.copy(h).applyAxisAngle(UP,an).multiplyScalar(.3).add(w.pos);ball(mWH,i*2+n,t2,.145)})});
    ed.forEach(([i,j],n)=>{const k=sm(.8,1,Math.min(W[i].on,W[j].on))*(1-sm(0,.22,Math.max(W[i].off,W[j].off)));rod(mE,n,W[i].pos,W[j].pos,.055*k)});
    ME.forEach((m,i)=>{m.pos.copy(m.a);if(m.b){m.pos.lerp(m.b,sm(.1,.32,q)).lerp(m.c,sm(.76,.98,q))}wob(m.pos,m.ph,m.b?.05+.2*heat:.3);ball(mMC,i,m.pos,.38);
      TH.forEach((h,n)=>{t2.copy(h).applyAxisAngle(UP,t*.4+m.ph).add(m.pos);ball(mMH,i*4+n,t2,.19)})});
    let c=0,o=0,b=0;RG.forEach(g=>{const s=g.k>0?1:0,w=RA.map(a=>a.p.clone().applyQuaternion(g.r).add(g.pos));
      RA.forEach((a,i)=>a.t==='C'?ball(mRC,c++,w[i],.25*s):ball(mRO,o++,w[i],.23*s));RB.forEach(([i,j])=>rod(mRB,b++,w[i],w[j],.065*s))});
    all.forEach(m=>m.instanceMatrix.needsUpdate=true);
    gx+=(mx-gx)*.05;gy+=(my-gy)*.05;G.rotation.y=q*2.6+t*.05+gx;G.rotation.x=.22+gy;
    cam.position.z=dist-sm(.15,.42,q)*2.6+sm(.6,.85,q)*2.6;R.render(scene,cam)}

  if(reduce){draw(0);return true}
  let run=false,raf=0,t0=performance.now();
  const loop=n=>{raf=0;q+=(p-q)*.09;draw((n-t0)/1000);if(run&&!document.hidden)raf=requestAnimationFrame(loop)};
  const kick=()=>{if(run&&!document.hidden&&!raf)raf=requestAnimationFrame(loop)};
  new IntersectionObserver(([e])=>{run=e.isIntersecting;kick()}).observe(sec);document.addEventListener('visibilitychange',kick);
  return true;
}
if(!reduce){addEventListener('scroll',read,{passive:true});addEventListener('resize',read);read()}
const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();if(!start())sec.classList.add('nogl')},{rootMargin:'700px'});io.observe(sec);
