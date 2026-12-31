'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, MousePointer2, Play } from 'lucide-react';
import s from './Creative.module.css';

const studies = [
  ['interface','UI design','From brief to booked','A booking flow for a small studio. One selection lifts out of the calendar and becomes a confirmation.'],
  ['type','Kinetic typography','Make it move','A title sequence for a launch. The O in move bounces into place, turning the word into a demonstration.'],
  ['signal','Animated explainers','From voice to signal','An audio explainer that turns one spoken phrase into a waveform and a clean transcript.']
] as const;

function Study({item}:{item:typeof studies[number]}){
  const [take,play] = useState(0);
  const [id,label,title,text]=item;
  return <article id={id} className={s.item}>
    <button type="button" className={s.sample} aria-label={'Play '+title} onClick={()=>play(n=>n+1)}>
      <span key={take} aria-hidden="true" className={s[id]+' '+(take?s.playing:'')}>
        {id==='interface' && <span className={s.booking}>
          <b>Studio session</b><span className={s.times}><i>09:00</i><i>11:30</i><i>14:00</i></span>
          <span className={s.confirm}><Check/>Booked for 11:30</span><MousePointer2 className={s.pointer} fill="#123ff5"/>
        </span>}
        {id==='type' && <span className={s.words}><b>Make it</b><strong>m<i/>ve.</strong></span>}
        {id==='signal' && <span className={s.track}>
          <span className={s.wave}>{Array.from({length:38},(_,i)=><i key={i} style={{height:Number((12+72*Math.sin(i*.4)**2*Math.sin(i*.21)**2).toFixed(3))+'%',animationDelay:(i*22/1000)+'s'}}/>)}</span>
          <b>Meet me at eleven.</b>
        </span>}
      </span>
      <span className={s.play}><Play size={15} fill="currentColor"/>{take?'Replay':'Play'}</span>
    </button>
    <div><small>{label} · Concept</small><h3>{title}</h3><p>{text}</p></div>
  </article>
}

function Film({portrait=false}){
  const name=portrait?'paper-story':'subly-open';
  const title=portrait?'Paper Story':'Subly';
  return <article id={portrait?'editing':'motion'} className={s.item}>
    <div className={portrait?s.portrait:s.movie}>
      <video controls playsInline preload="none" poster={'/creative/'+name+'.jpg'} aria-label={title+' excerpt'} onPlay={e=>{for(const v of Array.from(document.querySelectorAll('video')))if(v!==e.currentTarget)v.pause()}}>
        <source src={'/creative/'+name+'.mp4'} type="video/mp4"/>
        <track kind="captions" srcLang="en" label="English" src={'/creative/'+name+'.vtt'}/>
        <a href={'/creative/'+name+'.mp4'}>Open {title}</a>
      </video>
    </div>
    <div><small>{portrait?'AI-assisted video editing · 11 seconds':'Product motion · 8 seconds'}</small>
    <h3>{title}</h3><p>{portrait?'A founder introduction cut for the phone. My own voice, timed captions and screen footage show how I work.':'A launch ad in miniature. Familiar tools gather around a single question before the brand takes the screen.'}</p></div>
  </article>
}

export function CreativeWork({preview=false}:{preview?:boolean}){
  return <section className={s.work} aria-label="Creative work" id="creative">
    {preview?<div className={s.head}><div><small>Motion &amp; editing</small><h2>Work in motion.</h2></div><Link href="/creative">All creative work <ArrowUpRight/></Link></div>:<nav aria-label="Jump to a sample">{[['motion','Product ads'],['editing','Video editing'],['interface','UI design'],['type','Kinetic type'],['signal','Explainers']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>}
    <div className={s.films}><Film/><Film portrait/></div>
    {!preview&&<div className={s.studies}>{studies.map(item=><Study key={item[0]} item={item}/>)}</div>}
    <div className={s.tail}><p>{preview?'Need a product demo, an edited reel or a launch ad?':'Tell me what you’re launching, who it’s for and where they’ll see it.'}</p>
    <Link href={preview?'/creative':'/quote?service=creative'}>{preview?'Explore the creative studio':'Request a creative quote'} <ArrowUpRight size={18}/></Link></div>
  </section>
}
