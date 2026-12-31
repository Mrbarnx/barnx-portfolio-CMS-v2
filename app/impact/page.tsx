import { EditionArt } from '@/components/EditionArt';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ImpactArchive } from './ImpactArchive';
import { getPublishedImpactStories } from '@/lib/cms/publicImpact';
import styles from './impact.module.css';

export const metadata: Metadata = {
  title: 'Impact Stories',
  description: 'How Barnabas Mikel investigates business problems, chooses the right technical response and documents the evidence behind the work.',
  alternates: { canonical: '/impact' },
  openGraph: {
    title: 'Impact Stories — Barnx',
    description: 'Problem, decision, system and evidence — documented without fabricated outcomes.',
    url: '/impact',
  },
};

export const dynamic = 'force-dynamic';

export default async function ImpactPage() {
  const stories = await getPublishedImpactStories();
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span>PROBLEM → DECISION → SYSTEM → EVIDENCE</span>
        <EditionArt kind="impact"/>
      <h1>Real problems. Thoughtful systems. Verifiable outcomes.</h1>
        <p>
          A closer look at how I investigate business problems, choose the right technical response and document the proof behind the work.
        </p>
      </section>

      <section className={styles.serviceBridge} aria-label="Explore Barnx services">
        <div>
          <span>SERVICES</span>
          <p>These stories show the thinking and evidence behind the work. Explore the services Barnx offers to see how similar business problems can be approached.</p>
        </div>
        <Link href="/services">Explore services →</Link>
      </section>

      <section className={styles.archive}>
        <div className={styles.sectionIntro}>
          <span>IMPACT STORIES</span>
          <h2>Business context before technology.</h2>
          <p>A curated selection, not the complete project library. Each story explains the problem investigated, the decisions made and the evidence available, distinguishing demonstrated functionality from measured business results.</p>
        </div>
        <ImpactArchive initialStories={stories} />
      </section>
    </main>
  );
}
