import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceDirectory } from './ResourceDirectory';
import { getLibraryItems, type LibraryQuery } from './library-data';

export const metadata: Metadata = {
  title: 'Resource Library | Barnx Studio',
  description: 'Search Barnx originals, recommended agent skills, design tools, workflows and learning paths.',
  alternates: { canonical: '/barnx-studio/resources' },
};
export const dynamic = 'force-dynamic';

export default async function ResourcesPage({searchParams}: {searchParams: Promise<LibraryQuery>}) {
  const [initial,items] = await Promise.all([searchParams,getLibraryItems()]);
  return <main className="page resourceDetail">
    <Link className="back" href="/barnx-studio">← Barnx Studio</Link>
    <ResourceDirectory items={items} initial={initial} standalone/>
  </main>;
}
