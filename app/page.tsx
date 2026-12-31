import { barnixAgency } from '@/data/permanent-projects';
import { HomeClient } from '@/components/HomeClient';
import { getPublishedProjects } from '@/lib/cms/publicProjects';
import { getPublicSiteSettings } from '@/lib/cms/publicSettings';
import { getProfessionalContent } from '@/lib/cms/publicProfessional';

export const dynamic = 'force-dynamic';

export default async function HomePage(){
  const [projects, settings, professional] = await Promise.all([getPublishedProjects(), getPublicSiteSettings(), getProfessionalContent()]);
  return <HomeClient projects={[...projects.filter(p => p.slug !== 'neatflow-cleaning-automation' && p.slug !== barnixAgency.slug && (p.caseStudyEnabled !== false || p.live)).slice(0, 2), barnixAgency]} settings={settings} professional={professional}/>;
}
