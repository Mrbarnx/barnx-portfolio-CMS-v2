import { EditionArt } from '@/components/EditionArt';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import s from './index.module.css';

export const metadata = {title:'Apps & experiments',description:'Explore software by Barnabas Mikel, from creator workflows to mobile prototypes.',alternates:{canonical:'/apps'}};
const groups = [
 {id:'creator',title:'Create & publish',items:[
 ['CutDispatch','Plan a week of social posts around your clips and see what’s scheduled.','Pilot','https://cutdispatch.online/'],
 ['Content Brain','Turn a loose idea into a script you can actually record.','Preview','https://barnx.xyz/'],
 ['Beyond AI Slop','Study how a rough AI draft becomes a piece with a point of view.','Preview','https://content.barnx.xyz/'],
 ['Nook','Explore the SkillVeranda classroom before you choose a lesson.','Preview','https://nook.barnx.xyz/'],
 ['AI Editor','A workshop for video editing, motion graphics and product demos.','Studio'],
 ['Creator Research Engine','Compare hooks, delivery and evidence before planning a shoot.','Prototype'],
 ['Creator Double','Experiment with a permission-based presenter for repeatable explainers.','Prototype']
 ]},
 {id:'mobile',title:'Mobile apps & personal tools',items:[
 ['Receipta','A phone-first receipt organiser for keeping PDFs and photos together offline.','Prototype'],
 ['FITCHECK AI','Explore outfit choices with a photo and a specific occasion in mind.','Prototype'],
 ['Event Finder','Narrow a list of events to ones worth making time for.','Prototype'],
 ['Barnx Pilot','Capture tasks before they disappear and review what needs attention.','Prototype']
 ]},
 {id:'teams',title:'Business & automation',items:[
 ['Subly','Explore digital tools and subscriptions. Compare what’s included before you choose.','Store','https://subly.click/'],
 ['Barnx Links','Give visitors one place to find your work, products and contact details.','Live','https://links.barnx.xyz/'],
 ['ClientFlow','Group client work by project so the next handoff is easy to find.','Prototype'],
 ['SyncSpace','A shared workspace for teams working across devices.','Prototype'],
 ['Barnx Acquisition','Review potential customers and plan a personal follow-up.','Prototype'],
 ['Barnx Ads AI','Review campaign ideas and creative before committing ad spend.','Prototype'],
 ['Mathal CRM','Track enquiries from the first conversation to the next action.','Prototype'],
 ['Job Opportunity Engine','Compare job requirements with experience before preparing an application.','Prototype'],
 ['Scholarship Intelligence Engine','Organise opportunities by eligibility and preparation steps.','Prototype'],
 ['AI Master Brain','A local workspace for connecting project decisions, research and reusable skills.','Studio']
 ]}
];
export default function Apps(){
 return <main className={s.page}>
  <header><a href="https://links.barnx.xyz/">← Barnx Links</a><EditionArt kind="apps"/>
      <h1>Things I’m building<span>.</span></h1>
  <p>Try a preview, explore a working product or ask about a prototype.</p>
  <nav>{groups.map(g=><a href={'#'+g.id} key={g.id}>{g.title} ↓</a>)}</nav></header>
  <Link className={s.feature} href="/relay"><div><small>FEATURED / EARLY ACCESS</small><h2>Barnx Relay</h2><p>Keep the reason you saved that clip. Bring the link, your note and the next step back to your PC.</p><strong>See how it works ↗</strong></div><div className={s.stack} aria-hidden="true"><i/><i/><i>↗</i></div></Link>
  {groups.map(g=><section key={g.id} id={g.id}><h2>{g.title}</h2>
   {g.items.map(([name,description,status,url])=><a className={s.row} key={name} href={url||'mailto:mrbarnx@gmail.com?subject='+encodeURIComponent('Tell me about '+name)}><strong>{name}</strong><span>{description}</span><small>{status} · {url?'Visit':'Enquire'} <ArrowUpRight size={16}/></small></a>)}
  </section>)}
  <footer><h2>Want one for your team?</h2><Link href="/quote">Describe the work you want to simplify ↗</Link></footer>
 </main>
}
