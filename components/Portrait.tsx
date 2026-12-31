'use client';

import Link from 'next/link';
import {useRef, useState, useEffect} from 'react';
import {ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown} from 'lucide-react';
import {Rotor} from './Rotor';
import s from './Portrait.module.css';

const work = [
  ['Apps', 'I build web, mobile and desktop apps for small teams.', '/projects', 'View projects'],
  ['Automation', 'I connect the tools your team uses so you can stop copying data by hand.', '/services', 'Explore services'],
  ['Motion', 'I turn a new feature into a short film your customers can follow.', '/creative', 'Watch my work']
];

// Original condensed lettering. Separate paths let the ink settle one glyph at a time.
function Masthead(){
  return <svg className={s.ink} aria-hidden="true" viewBox="0 0 1000 222" preserveAspectRatio="none" fill="currentColor" fillRule="evenodd">
    <path d="M0 0H109Q183 0 183 57Q183 95 149 105Q191 114 191 158Q191 222 117 222H0ZM63 48V87H98Q120 87 120 67Q120 48 98 48ZM63 131V174H103Q126 174 126 152Q126 131 102 131Z"/>
    <path d="M182 222L249 0H331L399 222H331L322 185H255L247 222ZM267 136H310L289 48Z"/>
    <path d="M404 0H509Q591 0 591 64Q591 109 552 122Q582 128 585 168L588 199Q589 214 595 222H527Q523 214 522 194L520 171Q518 146 492 146H468V222H404ZM468 51V97H501Q526 97 526 74Q526 51 501 51Z"/>
    <path d="M600 222V0H667L732 117V0H793V222H729L661 100V222Z"/>
    <path d="M800 0H872L900 61L928 0H998L940 107L1000 222H927L897 156L866 222H795L858 108Z"/>
  </svg>
}

export function Portrait({availability}:{availability:string}){
  const [turned, setTurned] = useState(false);
  const [step,setStep]=useState(0);
  const current=((step%3)+3)%3;
  const [name,copy,url,action]=work[current];
  const stage=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=stage.current!;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    function paint(){
      frame=0;
      const amount=reduce.matches?0:Math.min(1,Math.max(0,-el.getBoundingClientRect().top/el.offsetHeight));
      el.style.setProperty('--rise', (amount*-95)+'px');
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint)}
    paint();
    addEventListener('scroll',update,{passive:true});
    reduce.addEventListener('change',update);
    return ()=>{removeEventListener('scroll',update);reduce.removeEventListener('change',update);cancelAnimationFrame(frame)}
  },[]);
  return <section ref={stage} className={s.stage} aria-labelledby="identity">
    <div className={s.canvas}>
      <Masthead/>
      <button type="button" className={s.face} aria-pressed={turned}
        aria-label="Turn portrait" onClick={()=>setTurned(v=>!v)}>
        <span className={s.turn}>
          <span className={s.edge} aria-hidden="true"/>
          <img width="1254" height="1254" src="/photos/visor-wide.webp" fetchPriority="high" draggable={false} alt="Barnabas in a white cap and cobalt lenses"/>
        </span>
      </button>
    </div>
    <div className={s.intro}>
      <span className={s.status}><i/>{availability}</span>
      <h1 id="identity">Barnabas Mikel<span>.</span></h1>
      <p>Software engineer &amp;<br/>creative developer</p>
      <Link className={s.start} href="/quote">Start a project <ArrowUpRight size={19}/></Link>
    </div>
    <div className={s.discipline} role="group" aria-label="Explore my work">
      <div className={s.switcher}>
        <button className={s.art} aria-label="Show next discipline" onClick={()=>setStep(v=>v+1)}><Rotor step={step}/></button>
        <div className={s.controls}>
          <button aria-label="Previous discipline" onClick={()=>setStep(v=>v-1)}><ArrowLeft/></button>
          <button aria-label="Next discipline" onClick={()=>setStep(v=>v+1)}><ArrowRight/></button>
        </div>
      </div>
      <div className={s.copy} aria-live="polite" aria-atomic="true">
        <div key={current}>
          <p>{copy}</p>
          <Link href={url}>{action} <ArrowUpRight size={16}/></Link>
        </div>
      </div>
      <span className={s.number} aria-hidden="true">0{current+1} / {name}</span>
    </div>
    <a href="#work" className={s.down}><ArrowDown size={15}/> Selected work</a>
  </section>
}

const stack=[
  ['Interfaces','React, Vue 3, Next.js, TypeScript and Tailwind CSS','I use these to build the screens people work in, from a phone-sized booking flow to a desktop dashboard.','/projects','Browse projects'],
  ['Systems','Node.js, Express.js, PostgreSQL and n8n','I connect forms, databases and the next step in a workflow so your team only needs to enter the details once.','/services','See services'],
  ['Delivery','Git, GitHub and Docker','I keep changes reviewable and environments reproducible so the next developer can run the project.','/skills','Review my skills'],
];
export function ToolBench(){
  const [chosen,choose]=useState<number|null>(null);
  return <section className={s.bench} aria-label="Tools I use">
    <div className={s.rail}><span>My toolkit</span>
      {stack.map(([title],i)=><button key={title} type="button" aria-controls="tool-proof" aria-expanded={chosen===i} onClick={()=>choose(chosen===i?null:i)}>{title}<span>{chosen===i?'−':'+'}</span></button>)}
      <Link href="/apps">Product index <ArrowUpRight size={17}/></Link>
    </div>
    <div className={s.info} id="tool-proof" hidden={chosen===null}>
      {chosen!==null&&<div key={chosen}><strong>{stack[chosen][1]}</strong><p>{stack[chosen][2]}</p><Link href={stack[chosen][3]}>{stack[chosen][4]} ↗</Link></div>}
    </div>
  </section>
}
