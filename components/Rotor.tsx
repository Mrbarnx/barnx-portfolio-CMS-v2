'use client';
import {useEffect,useRef} from 'react';

// Project a machined eight-spoke dial. Each rim has three bevel strips.
// Faces sort by camera depth. The moving highlight stays in studio space.
type Point = [number,number,number];
const {cos,sin,PI}=Math;
const turn=PI/4;
function ring(inset:number,z:number) {
  const points:Point[]=[];
  const w=.158-inset,r=.91-inset;
  for(let i=0;i<8;i++){
    const a=i*turn;
    for(const [x,y] of [[r,-w],[r,w],[w/Math.tan(turn/2),w]]){
      points.push([cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z]);
    }
  }
  return points;
}
const bands=[ring(.04,-.165),ring(.013,-.157),ring(0,-.134),ring(0,.134),ring(.013,.157),ring(.04,.165)];

function draw(canvas:HTMLCanvasElement,spin:number,tilt:number,yaw:number){
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const side=canvas.width;
  const project=([x,y,z]:Point):Point=>{
    const u=x*cos(spin)-y*sin(spin),v=x*sin(spin)+y*cos(spin);
    const h=v*cos(tilt)-z*sin(tilt),d=v*sin(tilt)+z*cos(tilt);
    const depth=d*cos(yaw)-u*sin(yaw),scale=.48/(1-depth*.16);
    return [.5+scale*(u*cos(yaw)+d*sin(yaw)),.5+scale*h,depth];
  }
  const layers=bands.map(row=>row.map(project));
  ctx.setTransform(side,0,0,side,0,0);
  ctx.clearRect(0,0,1,1);
  const polys:{p:Point[],z:number,c:string|CanvasGradient}[]=[];
  const face=(p:Point[],c:string|CanvasGradient)=>polys.push({p,c,z:p.reduce((t,v)=>t+v[2],0)/p.length});
  for(let j=0;j<layers.length-1;j++){
    const a=layers[j],b=layers[j+1];
    for(let k=0;k<a.length;k++){
      const n=(k+1)%a.length;
      const dx=a[n][0]-a[k][0],dy=a[n][1]-a[k][1];
      if(dx*(b[k][1]-a[k][1])-dy*(b[k][0]-a[k][0])<0)continue;
      const normal=Math.atan2(-dx,dy);
      const light=.5+.5*cos(normal+2.35);
      const shine=Math.pow(Math.abs(cos(normal+spin*.15+.4)),12);
      const value=(j===2?14+light*30:32+light*33)+shine*30;
      face([a[k],a[n],b[n],b[k]],'hsl(228 100% '+value+'%)');
    }
  }
  const paint=(p:Point[],color:string|CanvasGradient)=>{
    ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    ctx.fillStyle=ctx.strokeStyle=color;ctx.lineWidth=.002;ctx.stroke();ctx.fill();
  };
  polys.sort((a,b)=>a.z-b.z).forEach(({p,c})=>paint(p,c));
  const offset=sin(tilt*2)*.17;
  const gradient=ctx.createLinearGradient(.15,.08+offset,.72,.95+offset);
  ['#04195b','#163aff','#759fff','#244aff','#002aff','#00159f','#306fff','#020b54'].forEach((c,i)=>gradient.addColorStop([0,.23,.3,.34,.5,.73,.88,1][i],c));
  paint(layers[5],gradient);
}

export function Rotor({step}:{step:number}){
  const ref=useRef<HTMLCanvasElement>(null);
  const pos=useRef({spin:-.22,tilt:-.42,yaw:.45});
  useEffect(()=>{
    const el=ref.current!,hit=el.parentElement!;
    const state=pos.current,reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let id=0;
    const target={spin:step*turn*2.45-.22,tilt:-.42,yaw:.45};
    const tick=()=>{
      id=0;
      let dirty=false;
      for(const key of ['spin','tilt','yaw'] as const){
        const diff=target[key]-state[key];
        if(reduce.matches||Math.abs(diff)<.0008) state[key]=target[key];
        else {state[key]+=diff*.135;dirty=true}
      }
      draw(el,state.spin,state.tilt,state.yaw);
      if(dirty)id=requestAnimationFrame(tick);
    };
    const move=(e?:PointerEvent)=>{
      const box=hit.getBoundingClientRect();
      const active=e&&e.pointerType==='mouse'&&!reduce.matches;
      target.tilt=active?-.38+(e.clientY-box.top)/box.height*.86-.43:-.42;
      target.yaw=active?(e.clientX-box.left)/box.width*1.2-.6:.45;
      if(!id)id=requestAnimationFrame(tick);
    };
    const reset=()=>move();
    tick();
    hit.addEventListener('pointermove',move);hit.addEventListener('pointerleave',reset);
    reduce.addEventListener('change',reset);
    return ()=>{cancelAnimationFrame(id);hit.removeEventListener('pointermove',move);hit.removeEventListener('pointerleave',reset);reduce.removeEventListener('change',reset)};
  },[step]);
  return <canvas width="320" height="320" aria-hidden="true" ref={ref}/>;
}
