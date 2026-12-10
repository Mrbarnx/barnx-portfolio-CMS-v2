'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { topics, type LibraryItem } from '@/data/studio-recommendations';
import type { LibraryQuery } from './library-data';
import styles from './directory.module.css';

const first = (value?: string | string[]) => Array.isArray(value) ? value[0] || '' : value || '';
const sources = [['all', 'All sources'], ['barnx', 'Made by Barnx'], ['external', 'Recommended']] as const;
const collections = [['all','All collections'],['nick','Nick’s picks'],['stack','Barnx skill stack']] as const;
const limit = 12;

function parse(query: LibraryQuery) {
  const topic = first(query.topic);
  const source = first(query.source);
  const collection = first(query.collection);
  return {
    q: first(query.q).slice(0, 120),
    collection: collections.find(([id]) => id === collection)?.[0] ?? 'all',
    topic: topics.find(([id]) => id === topic)?.[0] ?? 'all',
    source: sources.find(([id]) => id === source)?.[0] ?? 'all',
  };
}

function ResourceLink({ item }: { item: LibraryItem }) {
  if (!item.href) return null;
  return item.source === 'barnx'
    ? <Link className={styles.action} href={item.href}>Open resource <ArrowRight aria-hidden size={15}/></Link>
    : <a className={styles.action} href={item.href} target="_blank" rel="noopener noreferrer">
      {item.setup ? 'Setup guide' : 'Official source'} <ArrowUpRight aria-hidden size={15}/>
    </a>;
}

export function ResourceDirectory({ items, initial, standalone = false }: {items: LibraryItem[]; initial: LibraryQuery; standalone?: boolean}) {
  const [filters, setFilters] = useState(() => parse(initial));
  const [visible, setVisible] = useState(limit);
  const searchInput = useRef<HTMLInputElement>(null);
  const tokens = filters.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const clear = () => update({q:'',topic:'all',source:'all',collection:'all'}, true);

  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(window.location.search);
      setFilters(parse({q:params.get('q') ?? '',topic:params.get('topic') ?? '',source:params.get('source') ?? '',collection:params.get('collection') ?? ''}));
      setVisible(limit);
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function update(next: typeof filters, push = false) {
    setFilters(next);
    setVisible(limit);
    const url = new URL(window.location.href);
    for (const [key,value] of Object.entries(next)) {
      if (value && (key === 'q' || value !== 'all')) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    if (!standalone) url.hash = 'library';
    if (url.href !== window.location.href) window.history[push ? 'pushState' : 'replaceState'](null,'',url);
  }

  const results = items.filter(item => {
    if (filters.collection !== 'all' && !item.collections?.includes(filters.collection)) return false;
    if (filters.source !== 'all' && item.source !== filters.source) return false;
    if (filters.topic !== 'all' && !item.topics.includes(filters.topic)) return false;
    const words = [item.title,item.summary,item.kind,item.setup ?? '',...item.tags,
      ...item.topics.map(topic=>topics.find(([id])=>id===topic)?.[1] ?? topic)].join(' ').toLowerCase();
    return tokens.every(word => words.includes(word));
  });
  const filtered = Boolean(tokens.length || filters.topic !== 'all' || filters.source !== 'all' || filters.collection !== 'all');

  return <section id="library" aria-labelledby="directory-title" className={styles.directory}>
    <div className={styles.head}>
      <div>
        <span className={styles.kicker}><span aria-hidden className={styles.dot}/> BARNX STUDIO / RESOURCES</span>
        {standalone ? <h1 id="directory-title">The resource library.</h1> : <h2 id="directory-title">Find your next build.</h2>}
        <p>Start with a Barnx build, or find the skills and tools to make your own.</p>
      </div>
      {!standalone && <Link href="/barnx-studio/resources" className={styles.directoryLink}>Open full library <ArrowUpRight aria-hidden size={16}/></Link>}
      {standalone && <ArrowDownRight className={styles.headArrow} size={54} strokeWidth={1.2} aria-hidden/>}
    </div>
    <div className={styles.quick} aria-label="Start here">
      <button type="button" aria-pressed={filters.topic==='skills' && filters.source==='all' && filters.collection==='all' && !filters.q} onClick={()=>update({q:'',topic:'skills',source:'all',collection:'all'},true)}><span><b>Skills to install</b><small>Give your agent a better starting point.</small></span><ArrowRight size={17} aria-hidden/></button>
      <button type="button" aria-pressed={filters.source==='barnx' && filters.topic==='all' && filters.collection==='all' && !filters.q} onClick={()=>update({q:'',topic:'all',source:'barnx',collection:'all'},true)}><span><b>Made by Barnx</b><small>Prompts, code and workflows from the Studio.</small></span><ArrowRight size={17} aria-hidden/></button>
      <button type="button" aria-pressed={filters.collection==='nick'} onClick={()=>update({q:'',topic:'all',source:'all',collection:'nick'},true)}><span><b>Nick’s picks</b><small>Selected links from Nick Saraev’s videos.</small></span><ArrowRight size={17} aria-hidden/></button>
      <button type="button" aria-pressed={filters.collection==='stack'} onClick={()=>update({q:'',topic:'all',source:'all',collection:'stack'},true)}><span><b>Barnx skill stack</b><small>Tools and workflow notes by category.</small></span><ArrowRight size={17} aria-hidden/></button>
    </div>
    {filters.collection==='nick' && <p className={styles.collectionNote}>Selected from <a href="https://go.nicksaraev.com/resources" rel="noopener noreferrer" target="_blank">Nick Saraev’s full resource library</a>. Each tool links to its original publisher.</p>}
    {filters.collection==='stack' && <p className={styles.collectionNote}>Barnx workflow notes explain when to use each skill. Public tools link to setup instructions; notes are not downloadable skills.</p>}
    <div className={styles.controls}>
      <div className={styles.search}>
        <Search size={20} aria-hidden/>
        <label htmlFor="studio-resource-search" className={styles.srOnly}>Search resources</label>
        <input id="studio-resource-search" ref={searchInput} type="search" maxLength={120} placeholder="Try MotionSites, Docker, or React…" value={filters.q} onChange={e=>update({...filters,q:e.target.value})} />
        {filters.q && <button type="button" aria-label="Clear search" onClick={()=>{update({...filters,q:''});searchInput.current?.focus();}}><X size={17} aria-hidden/></button>}
      </div>
      <label className={styles.source}><span className={styles.srOnly}>Resource source</span><select value={filters.source} onChange={e=>update({...filters,source:parse({source:e.target.value}).source},true)}>{sources.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
    </div>
    <div role="group" aria-label="Filter by topic" className={styles.topics}>
      {topics.map(([id,label])=><button type="button" key={id} aria-pressed={filters.topic===id} onClick={()=>update({...filters,topic:id},true)}>{label}</button>)}
    </div>
    <div className={styles.results}>
      <p role="status">{results.length} {results.length===1?'resource':'resources'}{filtered?' found':''}</p>
      {filtered && <button type="button" onClick={clear}>Reset filters</button>}
    </div>
    {results.length===0 ? <div className={styles.empty}><h3>No matches</h3><p>Try a broader term or choose a different topic.</p></div> :
      <ul className={styles.cards}>{results.slice(0,visible).map(item=><li className={styles.card} key={item.id}>
        <div className={styles.cardTop}><span data-source={item.source}>{item.kind==='Skill note'?'Barnx note':item.source==='barnx'?'Made by Barnx':item.collections?.includes('nick')?'Via Nick Saraev':'Recommended'}</span><span>{item.access ?? (item.featured?'Start here':item.kind)}</span></div>
        <h3>{item.title}</h3><p>{item.summary}</p>
        {item.setup && <details><summary>{item.kind==='Skill note'?'How to use it':'Before you install'}</summary><div>{item.setup}{item.kind!=='Skill note'?' Review the source and permissions first.':''}</div></details>}
        <ul aria-label="Tags" className={styles.tags}>{item.tags.slice(0,3).map((tag,index)=><li key={index}>{tag}</li>)}</ul>
        <ResourceLink item={item}/>
      </li>)}</ul>}
    {results.length>visible && <button type="button" className={styles.more} onClick={()=>setVisible(n=>n+limit)}>Show more resources <ArrowDownRight size={17} aria-hidden/></button>}
    <p className={styles.note}>Third-party recommendations link to their original sources. Nothing is installed from this page.</p>
  </section>;
}
