export const topics = [
  ['all', 'All topics'],
  ['skills', 'Skills to install'],
  ['skill-notes', 'Skill notes'],
  ['design', 'Web design & motion'],
  ['engineering', 'Engineering'],
  ['automation', 'Automation'],
  ['learning', 'Learning'],
  ['creative', 'Creative tools'],
  ['marketing', 'Sales & marketing'],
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
  href?: string;
  collections?: ('nick' | 'stack')[];
  featured?: boolean;
  access?: 'Free' | 'Premium' | 'Mixed access';
  setup?: string;
};

export const recommendations: LibraryItem[] = [
  {id:'motionsites',collections:['stack'],title:'MotionSites Web Builder',summary:'Plan cinematic heroes and scroll stories around a strong design reference.',kind:'Agent skill',topics:['skills','design'],tags:['Claude Code','Scroll','Landing pages'],source:'external',href:'https://github.com/Motionsites-AI/claude-skill',featured:true,setup:'Start with the upstream README. Choose a motion recipe that fits your layout, then check it on a phone.'},
  {id:'impeccable',collections:['nick','stack'],title:'Impeccable',summary:'Give a coding agent a vocabulary for finding weak hierarchy, spacing and visual polish.',kind:'Agent skill',topics:['skills','design'],tags:['Design review','Accessibility','UI'],source:'external',href:'https://github.com/pbakaus/impeccable',featured:true,setup:'Use the project’s install guide for your editor. Try a critique before asking it to rewrite anything.'},
  {id:'openai-skills',collections:['stack'],title:'OpenAI Skills',summary:'Find task-specific instructions and resources for Codex, from design to documents.',kind:'Skill collection',topics:['skills','engineering'],tags:['Codex','GitHub'],source:'external',href:'https://github.com/openai/skills',setup:'Install only the individual skill you need, using the upstream instructions.'},
  {id:'motion',collections:['stack'],title:'Motion for React',summary:'Build layout transitions and microinteractions without maintaining your own animation engine.',kind:'Library',topics:['design','engineering'],tags:['React','Animation','Reduced motion'],source:'external',href:'https://motion.dev/docs/react'},
  {id:'shadcn-ui',title:'shadcn/ui',summary:'Start with editable component source when you want a UI kit without committing to a fixed visual theme.',kind:'Component kit',topics:['design','engineering'],tags:['React','Components','Tailwind'],source:'external',href:'https://ui.shadcn.com/docs'},
  {id:'n8n-docs',title:'n8n Workflow Guide',summary:'Learn how triggers, nodes and executions fit together before connecting a real business workflow.',kind:'Guide',topics:['automation','learning'],tags:['n8n','Webhooks','Workflows'],source:'external',href:'https://docs.n8n.io/workflows/'},
  {id:'docker-docs',title:'Docker Get Started',summary:'Use the official walkthrough to practice images, containers and Compose alongside the Barnx learning path.',kind:'Guide',topics:['engineering','learning'],tags:['Docker','Containers','DevOps'],source:'external',href:'https://docs.docker.com/get-started/'},
  {id:'nick-library',title:'Nick Saraev’s resource library',summary:'Browse the full index of tools, repositories and prompts mentioned in Nick’s videos.',kind:'Resource index',topics:['learning'],tags:['Nick Saraev','Video resources','Full index'],source:'external',href:'https://go.nicksaraev.com/resources',collections:['nick']},
  {id:'anthropic-skills',title:'Anthropic Skills',summary:'Browse example skill folders and see how instructions, references and scripts fit together.',kind:'Skill collection',topics:['skills','engineering'],tags:['Claude','Skills'],source:'external',href:'https://github.com/anthropics/skills',collections:['nick'],setup:'Choose the individual skill you need and follow its own setup instructions.'},
  {id:'matt-pocock-skills',title:'Matt Pocock’s Skills',summary:'Find agent workflows for clarifying requirements, planning changes and testing software.',kind:'Skill collection',topics:['skills','engineering'],tags:['Planning','Testing'],source:'external',href:'https://github.com/mattpocock/skills',collections:['nick'],setup:'Read the skill you plan to use and start by trying it on a small, reversible change.'},
  {id:'addy-osmani-skills',title:'Addy Osmani’s Agent Skills',summary:'Explore engineering playbooks for building and reviewing software with a coding agent.',kind:'Skill collection',topics:['skills','engineering'],tags:['Code review','Engineering'],source:'external',href:'https://github.com/addyosmani/agent-skills',collections:['nick'],setup:'Pick the workflow for your editor and review the files before installation.'},
  {id:'obsidian-skills',title:'Obsidian Skills',summary:'Help an agent write note formats it can use with Obsidian, including Markdown and Canvas.',kind:'Skill collection',topics:['skills','engineering'],tags:['Obsidian','Notes','Markdown'],source:'external',href:'https://github.com/kepano/obsidian-skills',collections:['nick'],setup:'Try it in a sample vault before giving an agent access to your own notes.'},
  {id:'three-js',title:'Three.js',summary:'Build interactive 3D for the web when an illustration or a flat animation is not enough.',kind:'Library',topics:['design','creative'],tags:['3D','WebGL','JavaScript'],source:'external',href:'https://github.com/mrdoob/three.js',collections:['nick']},
  {id:'stanford-agents',title:'Engineering AI Agents',summary:'Explore Stanford’s course materials on building and evaluating AI agents.',kind:'Course',topics:['engineering','learning'],tags:['Stanford','AI agents','Evaluation'],source:'external',href:'https://cs329z.stanford.edu/',collections:['nick']},
  {id:'squoosh',title:'Squoosh',summary:'Compare image formats and compression settings before adding large visuals to a website.',kind:'Tool',topics:['creative','design'],tags:['Images','Performance'],source:'external',href:'https://squoosh.app/',collections:['nick']},
  {id:'hyperframes',collections:['nick','stack'],title:'HyperFrames',summary:'Build scripted video compositions when you need repeatable motion, captions and exports.',kind:'Tool',topics:['creative','design'],tags:['Video','Motion graphics','Captions'],source:'external',href:'https://github.com/heygen-com/hyperframes'},
];

export function resourceTopic(value: string): Topic {
  if (/workflow|automation|blueprint/i.test(value)) return 'automation';
  if (/learning|guide|tutorial|course/i.test(value)) return 'learning';
  if (/visual|video|image|3d/i.test(value)) return 'creative';
  if (/design|ui|component|motion/i.test(value)) return 'design';
  return 'engineering';
}

// Public Barnx notes describe the workflows, not the contents of installed skills.
type StackNote = [title:string, topic:Topic, summary:string, step:string];
const notes: StackNote[] = [
 ['Design Taste', 'design', 'Set a visual direction and remove filler before polishing the page.', 'Define the audience, the action and one strong reference.'],
 ['Emil Design Engineering', 'design', 'Review the small interaction details that make an interface feel deliberate.', 'Try the page with keyboard, touch and mouse before changing the styling.'],
 ['Apple Design', 'design', 'Plan responsive feedback and layers that feel natural on touch screens.', 'Keep the motion short and make every interaction easy to interrupt.'],
 ['Mobile Native', 'design', 'Make a website feel comfortable on a smaller screen.', 'Test a real phone layout with the keyboard open and safe-area padding in place.'],
 ['Break UI', 'design', 'Find layout failures with extreme but plausible inputs.', 'Test long names, empty lists and slow responses.'],
 ['Prototype', 'design', 'Compare genuinely different layouts before committing to one.', 'Build two routes to the same goal and test which is easier to use.'],
 ['Pick UI Library', 'engineering', 'Choose a component library that fits the constraints you actually have.', 'Compare accessibility, bundle cost and how easy it is to customize.'],
 ['Ask Sonner', 'engineering', 'Select useful toast feedback without interrupting the main action.', 'Use quiet confirmation for routine saves and specific instructions for errors.'],
 ['Animate', 'design', 'Introduce motion where it explains what changed.', 'Start with one interaction and test it with reduced motion enabled.'],
 ['Animate Expo', 'design', 'Plan animation for mobile interfaces built with Expo.', 'Check gestures and dropped frames on a phone, not just desktop.'],
 ['Animation Performance', 'design', 'Find expensive motion and improve how it runs.', 'Check transforms, opacity and unnecessary layout work before adding a library.'],
 ['Animation Vocabulary', 'design', 'Name the effect first so the team can discuss it precisely.', 'Describe the trigger, movement and ending state as three separate things.'],
 ['Choreograph', 'design', 'Sequence several moving elements so they do not compete.', 'Choose the focal point first, then stagger the supporting elements.'],
 ['Find Animation Opportunities', 'design', 'Look for moments when motion could clarify an interaction.', 'Prioritize orientation, feedback and continuity over decoration.'],
 ['Gestures', 'design', 'Plan touch interactions such as swipes, drags and sheets.', 'Check that a user can cancel or reverse the gesture mid-action.'],
 ['Improve Animations', 'design', 'Audit motion for timing, clarity and consistency.', 'Start with the two interactions users will repeat most often.'],
 ['Remove Animations', 'design', 'Cut motion that slows down reading or getting things done.', 'Turn off the effect and check whether the page gets easier to use.'],
 ['Review Animations', 'design', 'Check interaction motion against the original purpose and constraints.', 'Watch the transition in both directions and test slow devices.'],
 ['Plan First', 'engineering', 'Turn a broad idea into a build with clear boundaries.', 'Write the v1 goal and name what can wait.'],
 ['Write Swift', 'engineering', 'Structure Swift code for clarity, useful types and readable data flow.', 'Model the state before building the interface.'],
 ['Eyes', 'creative', 'Review video moments and find exact clips to use.', 'Capture timestamps and describe the shot before opening an editor.'],
 ['Ads', 'marketing', 'Plan campaigns around a specific audience and outcome.', 'Set the budget, test hypothesis and stop rule first.'],
 ['Ad Creative', 'marketing', 'Develop distinct hooks, messages and calls to action for ad tests.', 'Change one main message per version so the results are interpretable.'],
 ['Cold Email', 'marketing', 'Write a relevant first message to a carefully chosen prospect.', 'Use one specific reason for reaching out and one simple next step.'],
 ['CRO', 'marketing', 'Look for the biggest source of friction on a landing page or form.', 'Review the path from promise to action before changing button copy.'],
 ['Sales Enablement', 'marketing', 'Create material that helps someone move a sales conversation forward.', 'Start with the objection the buyer actually raised.'],
];

export const barnxSkillNotes: LibraryItem[] = notes.map(([title,topic,summary,step]) => ({
 id:'barnx-skill-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-'),title,summary,kind:'Skill note',
 topics:['skill-notes',topic],tags:['Barnx workflow'],source:'barnx',collections:['stack'],setup:step,
}));
