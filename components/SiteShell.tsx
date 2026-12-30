'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowRight,ArrowUp,ArrowUpRight,Github,Instagram,Linkedin,Mail,Menu,X as Close} from 'lucide-react';
import styles from './SiteShell.module.css';
import type { PublicSiteSettings } from '@/data/site';

const nav=[['Home','/'],['Projects','/projects'],['Impact','/impact'],['Barnx Studio','/barnx-studio']];

function XSocial(){return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.26-8.3L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.73L8.44 4.05H6.58L17.8 19.84Z"/></svg>}
function TikTokSocial(){return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.1 2h3.25c.28 1.72 1.24 3.16 2.65 4.15V9.4a8.28 8.28 0 0 1-2.62-.66v6.35A6.91 6.91 0 1 1 12.4 8.2v3.3a3.67 3.67 0 1 0 2.7 3.54V2Z"/></svg>}

export function Logo(){return <Link href="/" className="logo"><img className="logoMark" src="/brand/barnx-mark-exact.svg" alt="" aria-hidden="true"/><span>Barnx</span></Link>}

function OriginalSiteShell({children,settings}:{children:React.ReactNode;settings:PublicSiteSettings}){
  const path=usePathname();
  const[open,setOpen]=useState(false);
  const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const f=()=>setScrolled(scrollY>20);addEventListener('scroll',f);f();return()=>removeEventListener('scroll',f)},[]);
  if(path.startsWith('/admin')) return <>{children}</>;
  return <>
    <header className={`navWrap ${scrolled?'scrolled':''}`}>
      <nav className="nav">
        <Logo/>
        <div className="navLinks">{nav.map(([n,h])=><Link className={(h==='/'?path===h:path.startsWith(h))?'active':''} href={h} key={h}>{n}</Link>)}</div>
        <div className="navRight"><Link className="resume" href="/resume">Résumé ↓</Link><button className="mobileButton" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<Close/>:<Menu/>}</button></div>
      </nav>
      {open&&<div className="mobileMenu">{nav.map(([n,h])=><Link onClick={()=>setOpen(false)} href={h} key={h}>{n}</Link>)}<Link onClick={()=>setOpen(false)} href="/resume">View résumé ↓</Link></div>}
    </header>
    {children}
    <footer>
      <div className="footerGrid">
        <div>
          <Logo/>
          <p>Full-stack software, AI-powered systems, API integrations and practical business automation.</p>
          <div className="socials">
            <a href="https://www.instagram.com/mrbarn_x/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>
            <a href={settings.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href={settings.x.toLowerCase()==="https://x.com/mrbarnx"?"https://x.com/mrbarnxx":settings.x} target="_blank" rel="noreferrer" aria-label="X"><XSocial/></a>
            <a href={settings.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TikTokSocial/></a>
            <a href={`mailto:${settings.email}`} aria-label="Email"><Mail/></a>
          </div>
        </div>
        <div><b>Navigation</b><Link href="/">Home</Link><Link href="/projects">Projects</Link><Link href="/capabilities">Capabilities</Link><Link href="/services">Services</Link><Link href="/skills">Skills</Link><Link href="/experience">Experience</Link><Link href="/impact">Impact</Link><Link href="/barnx-studio">Barnx Studio</Link></div>
        <div><b>Resources</b><Link href="/resume">Résumé</Link><Link href="/barnx-studio">Free resources</Link><Link href="/quote">Request a quote</Link></div>
        <div><b>Let's connect</b><a href={`mailto:${settings.email}`}>{settings.email}</a><span>{settings.location}</span></div>
      </div>
      <div className="copyright">© 2026 Barnx. Built with Next.js.</div>
    </footer>
    <style jsx global>{`
      .techMarquee::before {
        content: 'SKILLS / TOOLS I WORK WITH';
        display: block;
        width: 100%;
        padding: 0 0 10px 4px;
        color: #777;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: .12em;
        line-height: 1.2;
      }
      @media (min-width: 768px) {
        .navWrap .navRight .resume { display: inline-flex !important; }
      }
      @media (max-width: 767px) {
        .navWrap .navLinks { display: none !important; }
        .navWrap .navRight .resume { display: none !important; }
        .navWrap .mobileButton { display: grid !important; place-items: center; }
        .navWrap .nav { justify-content: space-between !important; }
      }
    `}</style>
  </>;
}

const primarySections = [...nav, ['Résumé','/resume']];
const footerGroups = [
  { title: 'Explore', links: [['Home','/'],['Projects','/projects'],['Impact','/impact'],['Experience','/experience']] },
  { title: 'Work with me', links: [['Capabilities','/capabilities'],['Services','/services'],['Skills','/skills'],['Request a quote','/quote']] },
  { title: 'Resources', links: [['Barnx Studio','/barnx-studio'],['Product index','/apps'],['Resource library','/barnx-studio/resources'],['Résumé','/resume']] },
];

function isCurrent(path:string, href:string){
  return path===href || (href!=='/' && path.startsWith(href+'/'));
}

function PortfolioHeader({path}:{path:string}){
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const group=nav.find(([,href])=>isCurrent(path,href));
  const current=group?.[0] || (path==='/resume'?'Résumé':'Explore');

  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>24);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return()=>window.removeEventListener('scroll',update);
  },[]);
  useEffect(()=>{if(dialog.current?.open)dialog.current.close();},[path]);
  useEffect(()=>{
    const screen=window.matchMedia('(min-width: 768px)');
    const onChange=(event:MediaQueryListEvent)=>{if(event.matches)dialog.current?.close();};
    screen.addEventListener('change',onChange);
    return()=>screen.removeEventListener('change',onChange);
  },[]);

  function close(restoreFocus=true){
    dialog.current?.close();
    if(restoreFocus) trigger.current?.focus({preventScroll:true});
  }

  return <header className={styles.header} data-home={path==='/'} data-scrolled={scrolled}>
    <div className={styles.headerInner}>
      <div className={styles.brand}><Logo/></div>
      <nav className={styles.desktopNav} aria-label="Primary">
        {nav.map(([label,href])=><Link href={href} key={href} aria-current={isCurrent(path,href)?(path===href?'page':'location'):undefined}>{label}</Link>)}
      </nav>
      <div className={styles.right}>
        <Link className={styles.resumeLink} href="/resume" aria-current={path==='/resume'?'page':undefined}>Résumé <ArrowDown size={15} aria-hidden/></Link>
        <button className={styles.trigger} ref={trigger} type="button" aria-expanded={open} aria-controls="portfolio-mobile-nav" aria-haspopup="dialog" aria-label="Open navigation" onClick={()=>{
          const sheet=dialog.current;
          if(sheet && !sheet.open){sheet.showModal();setOpen(true);}
        }}><Menu size={22} aria-hidden/></button>
      </div>
    </div>
    <dialog id="portfolio-mobile-nav" aria-labelledby="portfolio-menu-title" className={styles.sheet} ref={dialog}
      onClose={()=>setOpen(false)}
      onClick={e=>{
        if(e.target!==e.currentTarget)return;
        const r=e.currentTarget.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) close();
      }}>
      <div className={styles.grip} aria-hidden/>
      <div className={styles.sheetHead}>
        <div><p>YOU’RE IN {current.toUpperCase()}</p><h2 id="portfolio-menu-title">Explore Barnx.</h2></div>
        <button type="button" aria-label="Close navigation" onClick={()=>close()} className={styles.sheetClose} autoFocus><Close size={20} aria-hidden/></button>
      </div>
      <nav className={styles.sheetNav} aria-label="Mobile primary">
        {primarySections.map(([label,href],index)=><Link href={href} key={href} aria-current={isCurrent(path,href)?(path===href?'page':'location'):undefined} onClick={()=>close(path===href)}>
          <span className={styles.rowIndex} aria-hidden>{String(index+1).padStart(2,'0')}</span><span>{label}</span><ArrowUpRight size={18} aria-hidden/>
        </Link>)}
      </nav>
      <Link href="/barnx-studio/resources" className={styles.sheetResources} onClick={()=>close(path==='/barnx-studio/resources')}>Open the resource library <ArrowRight size={16} aria-hidden/></Link>
    </dialog>
  </header>;
}

function PortfolioFooter({settings}:{settings:PublicSiteSettings}){
  const home=usePathname()==="/";
  return <footer className={styles.footer}>
    <div className={styles.footerFrame}>
      <div className={styles.footerCta}>
        <div><p>WORK WITH BARNX</p><h2>{home?"What would you stop doing by hand?":"Have something to build?"}</h2>{home && <div className={styles.offer}>Walk me through one task. I’ll help you decide whether to connect your tools or build something new.</div>}</div>
        <Link href="/quote" className={styles.quote}>Request a quote <ArrowUpRight size={18} aria-hidden/></Link>
      </div>
      <div className={styles.footerColumns}>
        <div className={styles.footerBrand}>
          <Logo/>
          <p>Full-stack software, AI-powered products and practical automation.</p>
          <a className={styles.contact} href={`mailto:${settings.email}`}>{settings.email}</a>
          <span className={styles.location}>{settings.location}</span>
        </div>
        {footerGroups.map(group=><nav key={group.title} aria-label={`Footer: ${group.title}`} className={styles.footerNav}>
          <h3>{group.title}</h3>
          {group.links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}
        </nav>)}
      </div>
      <div className={styles.footerEnd}>
        <small>© 2026 Barnx. Built with Next.js.</small>
        <div className={styles.footerSocials}>
          <a href="https://www.instagram.com/mrbarn_x/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>
          <a href={settings.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
          <a href={settings.x.toLowerCase()==="https://x.com/mrbarnx"?"https://x.com/mrbarnxx":settings.x} target="_blank" rel="noreferrer" aria-label="X"><XSocial/></a>
          <a href={settings.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TikTokSocial/></a>
          <a href={`mailto:${settings.email}`} aria-label="Email"><Mail/></a>
        </div>
        <button className={styles.top} type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <ArrowUp size={16} aria-hidden/></button>
      </div>
    </div>
  </footer>;
}

export function SiteShell({children,settings}:{children:React.ReactNode;settings:PublicSiteSettings}){
  const path=usePathname();
  if (path==='/admin' || path.startsWith('/admin/')) return <>{children}</>;
  // Keep project detail and demo routes on their existing shell so embedded previews and their controls stay untouched.
  if(path.startsWith('/projects/')) return <OriginalSiteShell settings={settings}>{children}</OriginalSiteShell>;
  return <>
    <PortfolioHeader path={path}/>
    {children}
    <PortfolioFooter settings={settings}/>
    <style jsx global>{`.techMarquee::before{content:'SKILLS / TOOLS I WORK WITH';display:block;width:100%;padding:0 0 10px 4px;color:#777;font-size:10px;font-weight:800;letter-spacing:.12em;line-height:1.2}`}</style>
  </>;
}
