'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import s from './Portrait.module.css';

const disciplines = [
  ['Apps', 'I build web, mobile and desktop apps for small teams.', '/projects', 'View projects'],
  ['Automation', 'I connect the tools you use so your team can stop copying data by hand.', '/services', 'Explore services'],
  ['Motion', 'I turn the feature your customers miss into a launch video they can follow.', '/quote', 'Plan a demo']
];

export function Portrait({ availability }: { availability: string }) {
  const [current, select] = useState(0);
  const [,pitch,href,cta] = disciplines[current];
  return <section className={s.stage} aria-labelledby="identity" onPointerMove={e=>{
    if (e.pointerType !== 'mouse') return;
    const b=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--yaw', ((e.clientX-b.left)/b.width*17-8.5)+'deg');
    e.currentTarget.style.setProperty('--roll', ((e.clientY-b.top)/b.height*14-7)+'deg');
  }} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--yaw');e.currentTarget.style.removeProperty('--roll')}}>
    <div className={s.kicker}><span>Software engineer</span><i/>{availability}</div>
    <h1 id="identity">Barnabas Mikel</h1>
    <div className={s.object} data-angle={current}>
      <div className={s.orbit} aria-hidden="true"><i/><i/><i/></div>
      <img className={s.face} src="/photos/barnx-avatar.webp" width="640" height="640" fetchPriority="high" alt="Portrait of Barnabas in a white cap"/>
      <div className={s.fore} aria-hidden="true"><div className={s.orbit}><i/><i/><i/></div></div>
    </div>
    <div className={s.mode} role="group" aria-label="Explore what I do">
      {disciplines.map(([label],index)=><button key={label} type="button" aria-pressed={index===current} onClick={()=>select(index)}>{label}</button>)}
    </div>
    <div aria-live="polite" className={s.promise}><p key={current}>{pitch}</p></div>
    <div className={s.cta}>
      <Link href={href}>{cta} <ArrowUpRight size={18}/></Link>
      <Link href={current===2?'/projects':'/quote'}>{current===2?'View projects':'Start a project'} <ArrowRight size={17}/></Link>
    </div>
    <aside className={s.sides}><a href="/barnx-studio">Barnx Studio ↗</a><Link href="/apps">Product index ↗</Link></aside>
  </section>
}
