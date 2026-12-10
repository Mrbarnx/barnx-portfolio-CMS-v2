export const topics = [
  ['all', 'All topics'],
  ['skills', 'Skills to install'],
  ['design', 'Web design & motion'],
  ['engineering', 'Engineering'],
  ['automation', 'Automation'],
  ['learning', 'Learning'],
  ['creative', 'Creative tools'],
] as const;

export type Topic = Exclude<(typeof topics)[number][0], 'all'>;
export type LibraryItem = {
  id: string;
  title: string;
  summary: string;
  kind: string;
  topics: Topic[];
  tags: string[];
  source: 'barnx' | 'external';
  href: string;
  featured?: boolean;
  access?: 'Free' | 'Premium' | 'Mixed access';
  setup?: string;
};

export const recommendations: LibraryItem[] = [
  {id:'motionsites',title:'MotionSites Web Builder',summary:'Plan cinematic heroes and scroll stories around a strong design reference.',kind:'Agent skill',topics:['skills','design'],tags:['Claude Code','Scroll','Landing pages'],source:'external',href:'https://github.com/Motionsites-AI/claude-skill',featured:true,setup:'Start with the upstream README. Choose a motion recipe that fits your layout, then check it on a phone.'},
  {id:'impeccable',title:'Impeccable',summary:'Give a coding agent a vocabulary for finding weak hierarchy, spacing and visual polish.',kind:'Agent skill',topics:['skills','design'],tags:['Design review','Accessibility','UI'],source:'external',href:'https://github.com/pbakaus/impeccable',featured:true,setup:'Use the project’s install guide for your editor. Try a critique before asking it to rewrite anything.'},
  {id:'openai-skills',title:'OpenAI Skills',summary:'Find task-specific instructions and resources for Codex, from design to documents.',kind:'Skill collection',topics:['skills','engineering'],tags:['Codex','GitHub'],source:'external',href:'https://github.com/openai/skills',setup:'Install only the individual skill you need, using the upstream instructions.'},
  {id:'motion',title:'Motion for React',summary:'Build layout transitions and microinteractions without maintaining your own animation engine.',kind:'Library',topics:['design','engineering'],tags:['React','Animation','Reduced motion'],source:'external',href:'https://motion.dev/docs/react'},
  {id:'shadcn-ui',title:'shadcn/ui',summary:'Start with editable component source when you want a UI kit without committing to a fixed visual theme.',kind:'Component kit',topics:['design','engineering'],tags:['React','Components','Tailwind'],source:'external',href:'https://ui.shadcn.com/docs'},
  {id:'n8n-docs',title:'n8n Workflow Guide',summary:'Learn how triggers, nodes and executions fit together before connecting a real business workflow.',kind:'Guide',topics:['automation','learning'],tags:['n8n','Webhooks','Workflows'],source:'external',href:'https://docs.n8n.io/workflows/'},
  {id:'docker-docs',title:'Docker Get Started',summary:'Use the official walkthrough to practice images, containers and Compose alongside the Barnx learning path.',kind:'Guide',topics:['engineering','learning'],tags:['Docker','Containers','DevOps'],source:'external',href:'https://docs.docker.com/get-started/'},
  {id:'hyperframes',title:'HyperFrames',summary:'Build scripted video compositions when you need repeatable motion, captions and exports.',kind:'Tool',topics:['creative','design'],tags:['Video','Motion graphics','Captions'],source:'external',href:'https://github.com/heygen-com/hyperframes'},
];

export function resourceTopic(value: string): Topic {
  if (/workflow|automation|blueprint/i.test(value)) return 'automation';
  if (/learning|guide|tutorial|course/i.test(value)) return 'learning';
  if (/visual|video|image|3d/i.test(value)) return 'creative';
  if (/design|ui|component|motion/i.test(value)) return 'design';
  return 'engineering';
}
