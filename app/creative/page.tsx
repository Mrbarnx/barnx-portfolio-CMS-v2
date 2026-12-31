import Link from 'next/link';
import { CreativeWork } from '@/components/CreativeWork';
import { EditionArt } from '@/components/EditionArt';

export const metadata = {
  title: 'Motion graphics, video editing and UI design | Barnx',
  description: 'Watch launch ads, short-form edits and interactive motion studies by Barnabas Mikel. Request a quote for your next project.',
  alternates: {canonical:'/creative'},
};

export default function CreativePage(){
  return <main className="page">
    <section className="pageHero">
      <span className="eyebrow">Creative work</span>
      <EditionArt kind="services"/>
      <h1>Show what your product does.</h1>
      <p>I design interfaces, edit founder videos and animate the moments that make a new product click.</p>
      <Link className="button black" href="/quote?service=creative">Start a project ↗</Link>
    </section>
    <CreativeWork/>
  </main>
}
