'use client';
import {useState} from 'react';
import {ArrowRight, RotateCcw} from 'lucide-react';
import s from './relay.module.css';

export default function Example(){
 const [study, show] = useState(false);
 return <section className={s.demo} aria-label="Illustrated example of a saved clip and its study brief">
  <div className={s.sleeve} data-study={study}>
   <div className={s.frame} aria-hidden>
    <svg viewBox="0 0 420 244" width="100%">
     <defs>
      <linearGradient id="dusk" x2="0" y2="1"><stop stopColor="#ff693d"/><stop offset=".68" stopColor="#ffcd84"/></linearGradient>
      <filter id="grain"><feTurbulence baseFrequency=".57" numOctaves="3" stitchTiles="stitch"/></filter>
     </defs>
     <path fill="url(#dusk)" d="M0 0h420v244H0z"/>
     <circle cx="309" cy="99" r="57" fill="#fff9d4"/>
     <path fill="#cc5035" d="M0 131L68 95l73 31 56-21 68 26 38-14 37 6 80-36v157H0z"/>
     <path fill="#6c3445" d="M0 97l34 15 53 28 39-5 31 14 67-6 32 10 71-10 93-39v140H0z"/>
     <path fill="#191d39" d="M0 121l53 27 48 9 66 24 52 4 34 17 41-25 43-9 83-40v116H0z"/>
     <path filter="url(#grain)" opacity=".26" d="M0 0h420v244H0z"/>
     <text x="22" y="40" fill="white" fontFamily="monospace" fontSize="15" letterSpacing="2">01 / TITLE TEST</text>
     <text className={s.title} x="18" y="132" fill="#fffbe7" fontFamily="Georgia" fontStyle="italic" fontSize="96">Dusk</text>
    </svg>
   </div>
   <div className={s.paper} aria-live="polite">
    <div key={String(study)}><small>{study?'02 / Study brief':'01 / Your note'}</small>
     <strong>{study?'Slow the last few frames.':'“Why does the title feel like it lands so softly?”'}</strong>
     <p>{study?'Move the title the same distance. Ease it to a stop, then compare both versions at normal speed.':'Dusk.mp4  ·  Title motion'}</p>
    </div>
   </div>
   <div className={s.flap} aria-hidden><b>Relay</b><span>▰ ▰ ▰ ▰</span></div>
  </div>
  <div className={s.controls}><small>Example only</small><button type="button" onClick={()=>show(!study)}>{study?<>Replay example <RotateCcw size={16}/></>:<>Open study brief <ArrowRight size={17}/></>}</button></div>
 </section>
}
