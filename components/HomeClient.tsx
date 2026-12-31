'use client';

import { CreativeWork } from './CreativeWork';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, Layers3, Rocket, Sparkles, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Portrait, ToolBench } from './Portrait';
import { type Project } from '@/data/content';
import type { ProfessionalContent } from '@/data/professional';
import { ImpactTeaser } from '@/components/ImpactTeaser';
import type { PublicSiteSettings } from '@/data/site';


function ProjectPrint({slug}:{slug:string}){
  if(slug==='barnix-agency')return <svg className="projectPrint" viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="300" fill="#e8ebf0"/>
    {Array.from({length:14},(_,i)=><path key={i} transform={`translate(${125+i*3} ${91-i*3})`} d="M0 0H75C130 0 135 59 98 75C145 90 136 159 77 159H0ZM42 34V62H68C90 62 90 34 68 34ZM42 94V125H72C95 125 94 94 72 94Z" fillRule="evenodd" fill={i===13?'#0b0c10':'#123ff5'} stroke="#e8ebf0"/>)}
  </svg>;
  const style = ({'clario-ops':'layers','relay-ai-support':'sound','neatflow-cleaning-automation':'flow'} as Record<string,string>)[slug];
  if(!style)return null;
  return <svg className={'projectPrint '+style} viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id={style} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff"/><stop offset=".32" stopColor="#abbbdd"/>
        <stop offset=".48" stopColor="#fff"/><stop offset="1" stopColor="#2e55ff"/>
      </linearGradient>
    </defs>
    {style==='layers'&&Array.from({length:7},(_,i)=><g key={i} transform={'translate(200 '+(213-i*21)+') scale(1 .49) rotate(45)'}>
      <rect x="-96" y="-96" width="192" height="192" rx="18" stroke="url(#layers)" strokeWidth="2" fill={i===6?'url(#layers)':'#15161c'}/>
      <circle cx="-60" cy="60" r="9" fill="#123ff5"/>
    </g>)}
    {style==='sound'&&Array.from({length:29},(_,i)=>{
      const h=18+Math.sin(i*Math.PI/28)**2*(52+128*Math.cos((i-12)*.33)**2);
      return <rect key={i} x={57+10*i} y={150-h/2} width="7" height={h} rx="3.5" fill="url(#sound)"/>;
    })}
    {style==='flow'&&Array.from({length:24},(_,i)=><path key={i} d="M-32 175 C100 175 90 10 200 150 S310 125 439 115" fill="none" stroke={i<14?'#0e1118':'#123ff5'} strokeWidth="3" transform={'rotate('+(i-12)*1.6+' 200 150) translate(0 '+((i-12)*5)+')'}/>)}
  </svg>
}

export function HomeClient({ projects, settings, professional }: { projects: Project[]; settings: PublicSiteSettings; professional: ProfessionalContent }) {
  const publicCapabilities = professional.capabilities.filter(item=>item.published).sort((a,b)=>a.sortOrder-b.sortOrder);
  const publicExperience = professional.experience.filter(item=>item.published).sort((a,b)=>a.sortOrder-b.sortOrder);
  const stories = professional.profile.aboutStories;
  const about = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    let raf = 0;
    let currentIndex = -1;

    const updateActiveStory = () => {
      if (desktop.matches && about.current) {
        const items = Array.from(about.current.querySelectorAll<HTMLElement>('[data-story]'));

        if (items.length) {
          const targetY = window.innerHeight * 0.52;
          let nextIndex = 0;
          let nearest = Number.POSITIVE_INFINITY;

          items.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const distance = Math.abs(center - targetY);

            if (distance < nearest) {
              nearest = distance;
              nextIndex = index;
            }
          });

          if (nextIndex !== currentIndex) {
            currentIndex = nextIndex;
            setActive(nextIndex);
          }
        }
      }

      raf = 0;
    };

    const handleBreakpointChange = () => {
      currentIndex = -1;
    };

    desktop.addEventListener('change', handleBreakpointChange);
    const schedule = () => { if (!raf) raf = requestAnimationFrame(updateActiveStory); };
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      cancelAnimationFrame(raf);
      desktop.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  const advanceMobileStory = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      setActive((current) => (current + 1) % stories.length);
    }
  };

  return <main className="portfolioHome">
    <Portrait availability={settings.availability}/>
    <ToolBench/>

    <section className="featured" id="work"><div className="sectionHead"><div><h2>Selected Projects</h2><p>Explore the interface, the code and the decisions behind each build.</p></div><Link className="button" href="/projects">View all projects <ArrowRight/></Link></div><div className="projectGrid">{projects.filter(p=>p.caseStudyEnabled!==false||p.live).slice(0,3).map(p=>{const label={public_build:'Public Build',client_work:'Client Work',private_project:'Case Study',template:'Template'}[p.projectType??'private_project'];return <Link className="projectCard" href={p.caseStudyEnabled!==false?`/projects/${p.slug}`:p.live||'/projects'} key={p.slug}><div className={`projectVisual ${p.tone}${p.coverImage?' hasCover':''}`}><div className="browser"><i/><i/><i/></div>{p.coverImage?<img className="projectCoverImage" src={p.coverImage.url} alt={p.coverImage.alt}/>:<><ProjectPrint slug={p.slug}/><strong>{p.display}</strong><small>{p.visualSubtitle}</small></>}</div><div className="projectBody"><span>{label} · {p.status}</span><h3>{p.title}</h3><p>{p.short}</p><em>View project →</em></div></Link>})}</div></section>
    <CreativeWork preview/>
    <motion.section className="capabilitiesTeaser" initial={{opacity:0,y:38}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.78,ease:[.22,1,.36,1]}}>
      <div className="sectionHead"><div><span className="eyebrow">CAPABILITIES</span><h2>What I can help build.</h2><p>{professional.profile.positioningStatement}</p></div><Link className="button" href="/capabilities">Choose services or skills <ArrowRight/></Link></div>
      <div className="capabilityPreviewGrid">{publicCapabilities.slice(0,3).map((item,index)=>{const Icon=[Code2,Layers3,Bot][index]??Code2;return <article key={item.title}><Icon/><span>{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.summary}</p></article>})}</div>
    </motion.section>

    <ImpactTeaser/>
    <div className="workEvidence"><span>42 healthcare screens built</span><span>21 SocialFi screens designed and coded</span><span>3+ years building web products</span></div>

    <section className="aboutSection" ref={about}>
      <div className="aboutVisual mobileStoryTap" onClick={advanceMobileStory}>
        <div className={`aboutImage state${active}`}><Image src="/photos/hero-exact.svg" fill alt="Barnabas Mikel — engineering story" sizes="45vw"/></div>
        <div className="progress">{stories.map((_,i)=><i className={i===active?'active':''} key={i}/>)}</div>
      </div>
      <div className="aboutStories"><span className="eyebrow">ABOUT / STORY</span><h2>{professional.profile.aboutHeading}</h2>{stories.map((story,i)=><article data-story className={active===i?'active':''} key={`${story.title}-${i}`}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{story.title}</h3><p>{story.body}</p></div></article>)}</div>
    </section>


    <section className="experience"><div className="sectionHead"><div><span className="eyebrow">EXPERIENCE</span><h2>Where I’ve worked.</h2><p>Selected roles, responsibilities and the work behind each chapter.</p></div><Link className="button" href="/experience">View full experience <ArrowRight/></Link></div>{publicExperience.map(x=><Link className="experienceLink" href={`/experience#${x.slug}`} key={x.slug}><time>{x.date}</time><div><h3>{x.role} · {x.company}</h3><p>{x.lead}</p></div><ArrowRight/></Link>)}</section>
    <section className="focus"><div><span className="eyebrow light">CURRENT FOCUS</span><h2>Software engineering.<br/>AI and automation.</h2></div><div className="focusCards"><article><Code2/><h3>Strongest now</h3><p>Full-stack applications, product interfaces, backend systems, databases, APIs and dependable software delivery.</p></article><article><Zap/><h3>Growing deeper</h3><p>AI-powered applications, API integrations, workflow automation, n8n, cloud deployment and DevOps practices.</p></article></div></section>



  </main>;
}
