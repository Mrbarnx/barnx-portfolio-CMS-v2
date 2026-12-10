import 'server-only';
import { barnxSkillNotes, recommendations, resourceTopic, type LibraryItem } from '@/data/studio-recommendations';
import { getPublishedStudioResources, getPublishedPrompts, getPublishedLearningPaths } from '@/lib/cms/publicStudio';

export type LibraryQuery = { q?: string | string[]; topic?: string | string[]; source?: string | string[]; collection?: string | string[] };

export async function getLibraryItems(): Promise<LibraryItem[]> {
  const [resources, prompts, paths] = await Promise.all([
    getPublishedStudioResources(), getPublishedPrompts(), getPublishedLearningPaths(),
  ]);
  const items: LibraryItem[] = resources.map(item => ({
    id: 'barnx-resource-' + item.slug, title: item.title, summary: item.short, kind: item.type,
    topics: [resourceTopic(item.type + ' ' + item.tech.join(' '))], tags: item.tech, source: 'barnx',
    href: '/barnx-studio/' + encodeURIComponent(item.slug), access: item.free ? 'Free' : 'Premium',
    featured: item.slug === 'frontend-release-checklist',
  }));
  items.push(...prompts.map((item): LibraryItem => ({
    id: 'barnx-prompt-' + item.slug, title: item.title, summary: item.short, kind: 'Prompt',
    topics: [resourceTopic(item.category)], tags: item.tools, source: 'barnx',
    href: '/barnx-studio/prompts/' + encodeURIComponent(item.slug), access: 'Free',
  })));
  items.push(...paths.map((item): LibraryItem => ({
    id: 'barnx-path-' + item.slug, title: item.title, summary: item.summary, kind: 'Learning path',
    topics: ['learning'], tags: item.difficulty ? [item.difficulty] : [], source: 'barnx',
    href: '/barnx-studio/learning-paths/' + encodeURIComponent(item.slug), access: 'Free',
  })));
  if (!paths.some(item => item.slug === 'docker-fundamentals')) items.push({
    id:'barnx-docker', title:'Docker Fundamentals', summary:'A hands-on learning path from containers and images to Docker Compose and a practice project.',
    kind:'Learning path', topics:['learning','engineering'], tags:['Docker','Beginner'], source:'barnx',
    href:'/barnx-studio/learning-paths/docker-fundamentals', access:'Free',
  });
  const featured = items.filter(item => item.featured);
  return [...featured, ...recommendations.filter(item => item.featured), ...items.filter(item => !item.featured), ...recommendations.filter(item => !item.featured), ...barnxSkillNotes];
}
