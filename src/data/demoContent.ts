/**
 * Demo content for Cairn's "try it with sample data" mode.
 *
 * Persona: a final-year Software Engineering student juggling a capstone,
 * a Flutter uni subject, React for web, and a slow-burn interest in cloud & AI.
 * Everything here is plain data — the seeding logic lives elsewhere.
 */

export type DemoCourseStatus = 'planned' | 'active' | 'paused' | 'completed';

export interface DemoLesson {
  title: string;
  minutes: number;
}

export interface DemoModule {
  title: string;
  lessons: DemoLesson[];
}

export interface DemoCourse {
  title: string;
  provider: string;
  url?: string;
  color: string;
  icon: string;
  skill: string;
  status: DemoCourseStatus;
  rating?: number;
  notes?: string;
  modules: DemoModule[];
  /** fraction of lessons done, 0–1, applied in order */
  progress: number;
}

export interface DemoCard {
  front: string;
  back: string;
}

export interface DemoDeck {
  title: string;
  description: string;
  color: string;
  skill: string;
  cards: DemoCard[];
}

export interface DemoNote {
  title: string;
  tags: string[];
  /** markdown */
  content: string;
  skill?: string;
  pinned?: boolean;
}

export interface DemoJournalEntry {
  daysAgo: number;
  text: string;
  tags: string[];
}

export type DemoProjectStatus = 'idea' | 'building' | 'shipped';

export interface DemoProject {
  title: string;
  description: string;
  roadmapId: 'frontend-react' | 'mobile-flutter' | 'cloud-fundamentals' | 'data-ai-python';
  stageIndex: number;
  status: DemoProjectStatus;
  tech: string[];
  checklist: { text: string; done: boolean }[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface DemoWeeklyReview {
  weeksAgo: number;
  learned: string;
  blockers: string;
  nextFocus: string;
  mood: 1 | 2 | 3 | 4 | 5;
}

/* ------------------------------------------------------------------ */
/* Courses                                                             */
/* ------------------------------------------------------------------ */

export const demoCourses: DemoCourse[] = [
  {
    title: 'React — The Complete Guide (Hooks, Router, Redux)',
    provider: 'Udemy',
    url: 'https://www.udemy.com/',
    color: '#0ea5e9',
    icon: 'atom',
    skill: 'React',
    status: 'active',
    rating: 5,
    notes:
      'Bought on sale for the capstone. The instructor over-explains a bit, so I watch at 1.5x and code along in a separate repo.',
    progress: 0.55,
    modules: [
      {
        title: 'Getting Started',
        lessons: [
          { title: 'What is React and why use it?', minutes: 8 },
          { title: 'Setting up a Vite project', minutes: 12 },
          { title: 'JSX under the hood', minutes: 15 },
          { title: 'Course roadmap', minutes: 5 },
        ],
      },
      {
        title: 'Components, Props & JSX',
        lessons: [
          { title: 'Building your first component', minutes: 14 },
          { title: 'Passing data with props', minutes: 18 },
          { title: 'Composition and children', minutes: 16 },
          { title: 'Rendering lists with keys', minutes: 13 },
          { title: 'Conditional rendering patterns', minutes: 11 },
        ],
      },
      {
        title: 'State & Events',
        lessons: [
          { title: 'useState fundamentals', minutes: 20 },
          { title: 'Handling events', minutes: 12 },
          { title: 'Lifting state up', minutes: 17 },
          { title: 'Controlled form inputs', minutes: 22 },
          { title: 'Updating objects and arrays immutably', minutes: 19 },
        ],
      },
      {
        title: 'Side Effects & Data Fetching',
        lessons: [
          { title: 'useEffect and the dependency array', minutes: 24 },
          { title: 'Cleanup functions', minutes: 14 },
          { title: 'Fetching data from an API', minutes: 26 },
          { title: 'Loading and error states', minutes: 15 },
          { title: 'Custom hooks', minutes: 21 },
        ],
      },
      {
        title: 'Routing with React Router',
        lessons: [
          { title: 'Routes and links', minutes: 16 },
          { title: 'Dynamic route params', minutes: 14 },
          { title: 'Nested layouts', minutes: 18 },
          { title: 'Loaders and actions', minutes: 25 },
        ],
      },
      {
        title: 'State Management at Scale',
        lessons: [
          { title: 'Context API', minutes: 19 },
          { title: 'useReducer for complex state', minutes: 22 },
          { title: 'Redux Toolkit basics', minutes: 30 },
          { title: 'Async thunks', minutes: 24 },
          { title: 'When NOT to use global state', minutes: 10 },
        ],
      },
      {
        title: 'Performance & Deployment',
        lessons: [
          { title: 'React.memo, useMemo and useCallback', minutes: 23 },
          { title: 'Code splitting with lazy()', minutes: 15 },
          { title: 'Testing with Vitest & Testing Library', minutes: 35 },
          { title: 'Deploying to Netlify / Vercel', minutes: 12 },
        ],
      },
    ],
  },
  {
    title: 'Mobile Application Development (Flutter)',
    provider: 'University module',
    color: '#06b6d4',
    icon: 'smartphone',
    skill: 'Flutter',
    status: 'active',
    rating: 4,
    notes:
      'Core subject this semester. Assignment 2 (group app) due Week 11 — our team is building a campus lost-and-found app. Lab sessions on Thursday.',
    progress: 0.4,
    modules: [
      {
        title: 'Week 1 — Intro to Mobile & Dart',
        lessons: [
          { title: 'Lecture: native vs cross-platform', minutes: 50 },
          { title: 'Dart syntax crash course', minutes: 40 },
          { title: 'Lab: install Flutter SDK & emulator', minutes: 45 },
        ],
      },
      {
        title: 'Week 2 — Widgets & Layout',
        lessons: [
          { title: 'Lecture: everything is a widget', minutes: 50 },
          { title: 'Row, Column, Stack, Expanded', minutes: 30 },
          { title: 'Lab: build a profile card UI', minutes: 45 },
        ],
      },
      {
        title: 'Week 3 — Stateful Widgets',
        lessons: [
          { title: 'Lecture: StatelessWidget vs StatefulWidget', minutes: 50 },
          { title: 'setState and the widget lifecycle', minutes: 25 },
          { title: 'Lab: counter & todo app', minutes: 45 },
        ],
      },
      {
        title: 'Week 4 — Navigation & Routing',
        lessons: [
          { title: 'Lecture: Navigator 2.0 and go_router', minutes: 50 },
          { title: 'Passing arguments between screens', minutes: 20 },
          { title: 'Lab: multi-screen recipe app', minutes: 45 },
        ],
      },
      {
        title: 'Week 5 — Forms & Input Validation',
        lessons: [
          { title: 'Lecture: Form, TextFormField, validators', minutes: 50 },
          { title: 'Keyboard and focus handling', minutes: 15 },
          { title: 'Lab: sign-up form', minutes: 45 },
        ],
      },
      {
        title: 'Week 6 — Async & Networking',
        lessons: [
          { title: 'Lecture: Futures, async/await, Streams', minutes: 50 },
          { title: 'Calling REST APIs with http', minutes: 30 },
          { title: 'Lab: weather app with FutureBuilder', minutes: 45 },
        ],
      },
      {
        title: 'Week 7 — State Management',
        lessons: [
          { title: 'Lecture: Provider and Riverpod', minutes: 50 },
          { title: 'Comparing setState, Provider, Bloc', minutes: 25 },
          { title: 'Lab: shopping cart with Riverpod', minutes: 45 },
        ],
      },
      {
        title: 'Week 8 — Local Storage & Firebase',
        lessons: [
          { title: 'Lecture: shared_preferences and SQLite', minutes: 50 },
          { title: 'Firebase Auth & Firestore setup', minutes: 35 },
          { title: 'Lab: notes app with Firestore', minutes: 45 },
        ],
      },
    ],
  },
  {
    title: 'Docker & AWS for Beginners (playlist)',
    provider: 'YouTube',
    url: 'https://www.youtube.com/',
    color: '#f59e0b',
    icon: 'cloud',
    skill: 'Cloud',
    status: 'paused',
    rating: 4,
    notes:
      'Paused until after mid-sem exams. Pick back up at the EC2 videos — want to deploy the capstone API myself.',
    progress: 0.2,
    modules: [
      {
        title: 'Docker Fundamentals',
        lessons: [
          { title: 'Containers vs virtual machines', minutes: 12 },
          { title: 'Writing your first Dockerfile', minutes: 18 },
          { title: 'Images, layers and caching', minutes: 14 },
          { title: 'Volumes and bind mounts', minutes: 16 },
        ],
      },
      {
        title: 'Docker Compose',
        lessons: [
          { title: 'Multi-container apps', minutes: 20 },
          { title: 'Node + Postgres with Compose', minutes: 25 },
          { title: 'Environment variables and secrets', minutes: 11 },
        ],
      },
      {
        title: 'AWS Core Services',
        lessons: [
          { title: 'IAM users, roles and policies', minutes: 22 },
          { title: 'Launching an EC2 instance', minutes: 19 },
          { title: 'S3 buckets and static hosting', minutes: 15 },
          { title: 'RDS in 10 minutes', minutes: 10 },
        ],
      },
      {
        title: 'Deploying Containers',
        lessons: [
          { title: 'Pushing images to ECR', minutes: 13 },
          { title: 'ECS Fargate walkthrough', minutes: 28 },
          { title: 'CI/CD with GitHub Actions', minutes: 24 },
          { title: 'Keeping costs at $0 on the free tier', minutes: 9 },
        ],
      },
    ],
  },
  {
    title: 'CS50-style Introduction to AI with Python',
    provider: 'edX',
    color: '#8b5cf6',
    icon: 'brain',
    skill: 'AI',
    status: 'planned',
    notes: 'Summer break plan. Brush up on Python and probability first.',
    progress: 0,
    modules: [
      {
        title: 'Search',
        lessons: [
          { title: 'Lecture: uninformed search (BFS, DFS)', minutes: 60 },
          { title: 'A* and heuristics', minutes: 35 },
          { title: 'Project: degrees of separation', minutes: 60 },
        ],
      },
      {
        title: 'Knowledge',
        lessons: [
          { title: 'Lecture: propositional logic', minutes: 55 },
          { title: 'Inference and model checking', minutes: 30 },
          { title: 'Project: logic puzzles', minutes: 50 },
        ],
      },
      {
        title: 'Uncertainty',
        lessons: [
          { title: 'Lecture: probability and Bayes', minutes: 60 },
          { title: 'Bayesian networks', minutes: 35 },
          { title: 'Project: heredity model', minutes: 55 },
        ],
      },
      {
        title: 'Optimization',
        lessons: [
          { title: 'Lecture: hill climbing & simulated annealing', minutes: 50 },
          { title: 'Constraint satisfaction', minutes: 30 },
          { title: 'Project: crossword generator', minutes: 60 },
        ],
      },
      {
        title: 'Learning',
        lessons: [
          { title: 'Lecture: supervised learning', minutes: 60 },
          { title: 'Reinforcement learning basics', minutes: 40 },
          { title: 'Project: nim with Q-learning', minutes: 50 },
        ],
      },
      {
        title: 'Neural Networks',
        lessons: [
          { title: 'Lecture: perceptrons to deep nets', minutes: 60 },
          { title: 'Convolutional networks', minutes: 40 },
          { title: 'Project: traffic sign classifier', minutes: 60 },
        ],
      },
    ],
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    provider: 'freeCodeCamp',
    url: 'https://www.freecodecamp.org/learn',
    color: '#eab308',
    icon: 'braces',
    skill: 'JavaScript',
    status: 'completed',
    rating: 5,
    notes:
      'Finished in second year! Got the certification and finally understood closures. Revisit the regex section before interviews.',
    progress: 1,
    modules: [
      {
        title: 'Basic JavaScript',
        lessons: [
          { title: 'Variables, types and operators', minutes: 25 },
          { title: 'Functions and scope', minutes: 30 },
          { title: 'Arrays and objects', minutes: 35 },
          { title: 'Loops and control flow', minutes: 25 },
        ],
      },
      {
        title: 'ES6+',
        lessons: [
          { title: 'let, const and arrow functions', minutes: 15 },
          { title: 'Destructuring and spread', minutes: 20 },
          { title: 'Template literals', minutes: 8 },
          { title: 'Modules and classes', minutes: 22 },
        ],
      },
      {
        title: 'Regular Expressions',
        lessons: [
          { title: 'Character classes and quantifiers', minutes: 20 },
          { title: 'Lookaheads and capture groups', minutes: 18 },
          { title: 'Practice: validate usernames', minutes: 15 },
        ],
      },
      {
        title: 'Functional Programming',
        lessons: [
          { title: 'Pure functions and immutability', minutes: 18 },
          { title: 'map, filter, reduce', minutes: 25 },
          { title: 'Currying and composition', minutes: 20 },
        ],
      },
      {
        title: 'Certification Projects',
        lessons: [
          { title: 'Palindrome checker', minutes: 40 },
          { title: 'Roman numeral converter', minutes: 45 },
          { title: 'Cash register', minutes: 60 },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Flashcard decks                                                     */
/* ------------------------------------------------------------------ */

export const demoDecks: DemoDeck[] = [
  {
    title: 'JavaScript Essentials',
    description: 'The core language stuff interviewers love to poke at.',
    color: '#eab308',
    skill: 'JavaScript',
    cards: [
      {
        front: 'Difference between `==` and `===`?',
        back: '`==` coerces types before comparing; `===` compares value **and** type with no coercion.',
      },
      {
        front: 'What is a closure?',
        back: 'A function bundled with references to the variables of the scope it was created in, so it can still access them after that scope has returned.',
      },
      {
        front: '`let` vs `const` vs `var`',
        back: '`var` is function-scoped and hoisted as `undefined`. `let`/`const` are block-scoped and in the temporal dead zone until declared; `const` cannot be reassigned.',
      },
      {
        front: 'What does `this` refer to in an arrow function?',
        back: 'Arrow functions have no own `this`; they use `this` from the enclosing lexical scope.',
      },
      {
        front: 'What is hoisting?',
        back: 'Declarations are moved to the top of their scope at compile time. Function declarations are fully hoisted; `var` is hoisted as `undefined`.',
      },
      {
        front: 'Name the falsy values',
        back: '`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.',
      },
      {
        front: 'What does `Promise.all` do if one promise rejects?',
        back: 'It rejects immediately with that reason. Use `Promise.allSettled` to wait for all results regardless.',
      },
      {
        front: 'Microtask vs macrotask',
        back: 'Microtasks (promise callbacks, `queueMicrotask`) run after the current task, before the next macrotask (`setTimeout`, I/O, events).',
      },
      {
        front: '`map` vs `forEach`',
        back: '`map` returns a new array of transformed values; `forEach` returns `undefined` and is for side effects.',
      },
      {
        front: 'What does the spread operator do with objects?',
        back: 'Creates a **shallow** copy: `{ ...a, b: 2 }`. Nested objects are still shared references.',
      },
      {
        front: 'What is optional chaining?',
        back: '`a?.b?.c` short-circuits to `undefined` if any part is `null`/`undefined` instead of throwing.',
      },
      {
        front: '`??` vs `||`',
        back: '`??` only falls back on `null`/`undefined`; `||` falls back on any falsy value (so `0 || 5` is `5`, but `0 ?? 5` is `0`).',
      },
      {
        front: 'What is event delegation?',
        back: 'Attaching one listener to a parent and using `event.target` to handle events from its children, relying on bubbling.',
      },
      {
        front: 'How do you deep clone an object in modern JS?',
        back: '`structuredClone(obj)` — handles nested objects, Dates, Maps, Sets (not functions).',
      },
    ],
  },
  {
    title: 'React Hooks',
    description: 'Rules, gotchas and when to reach for which hook.',
    color: '#0ea5e9',
    skill: 'React',
    cards: [
      {
        front: 'Rules of Hooks',
        back: 'Only call hooks at the top level (not in loops/conditions) and only from React function components or custom hooks.',
      },
      {
        front: 'Why does `setCount(count + 1)` twice only add 1?',
        back: 'Both calls read the same stale `count` from that render. Use the updater form: `setCount(c => c + 1)`.',
      },
      {
        front: 'What does an empty dependency array in `useEffect` mean?',
        back: 'The effect runs once after mount (and its cleanup on unmount). In Strict Mode dev it runs mount→cleanup→mount.',
      },
      {
        front: 'When does an effect cleanup run?',
        back: 'Before the effect re-runs (deps changed) and when the component unmounts.',
      },
      {
        front: '`useMemo` vs `useCallback`',
        back: '`useMemo` caches a computed **value**; `useCallback` caches a **function** reference. `useCallback(fn, deps)` ≈ `useMemo(() => fn, deps)`.',
      },
      {
        front: 'What is `useRef` for?',
        back: 'A mutable `.current` box that persists across renders without causing re-renders — DOM refs, timers, previous values.',
      },
      {
        front: 'When to choose `useReducer` over `useState`?',
        back: 'When the next state depends on complex logic or multiple sub-values change together; it centralises transitions in a reducer.',
      },
      {
        front: 'What does `useContext` re-render?',
        back: 'Every component consuming that context re-renders when the provider value changes (by reference).',
      },
      {
        front: 'What is a custom hook?',
        back: 'A function whose name starts with `use` that calls other hooks to share stateful logic — not state itself — between components.',
      },
      {
        front: '`useLayoutEffect` vs `useEffect`',
        back: '`useLayoutEffect` fires synchronously after DOM mutations but before paint — use it to measure layout. `useEffect` runs after paint.',
      },
      {
        front: 'What does `useId` solve?',
        back: 'Generates stable unique IDs that match between server and client renders, e.g. for `htmlFor`/`aria-*` attributes.',
      },
      {
        front: 'What does `useTransition` do?',
        back: 'Marks a state update as non-urgent so React can keep the UI responsive; returns `[isPending, startTransition]`.',
      },
    ],
  },
  {
    title: 'Dart & Flutter',
    description: 'For the Mobile App Dev subject + lab quizzes.',
    color: '#06b6d4',
    skill: 'Flutter',
    cards: [
      {
        front: 'StatelessWidget vs StatefulWidget',
        back: 'Stateless widgets are immutable and rebuild only when their inputs change. Stateful widgets hold a `State` object that can call `setState()` to rebuild.',
      },
      {
        front: 'What does `const` before a widget do?',
        back: 'Creates a compile-time constant instance, so Flutter can skip rebuilding it — cheap performance win.',
      },
      {
        front: '`final` vs `const` in Dart',
        back: '`final` is set once at runtime; `const` must be known at compile time and is deeply immutable.',
      },
      {
        front: 'What is a `BuildContext`?',
        back: "A handle to a widget's location in the element tree; used to look up inherited data like `Theme.of(context)`.",
      },
      {
        front: 'Expanded vs Flexible',
        back: '`Expanded` forces the child to fill remaining space in a Row/Column; `Flexible` lets it be smaller (`fit: FlexFit.loose`).',
      },
      {
        front: 'Dart null safety: `?`, `!`, `??`',
        back: '`String?` is nullable; `x!` asserts non-null (throws if null); `a ?? b` uses `b` when `a` is null.',
      },
      {
        front: 'Future vs Stream',
        back: 'A `Future` delivers one async value (or error). A `Stream` delivers a sequence of async events over time.',
      },
      {
        front: 'What does `FutureBuilder` do?',
        back: 'Rebuilds its UI based on the latest `AsyncSnapshot` of a Future — loading, data or error.',
      },
      {
        front: 'Hot reload vs hot restart',
        back: 'Hot reload injects code and keeps state; hot restart re-runs `main()` and resets state.',
      },
      {
        front: 'Three trees in Flutter',
        back: 'Widget tree (config), Element tree (instances/lifecycle), RenderObject tree (layout & paint).',
      },
    ],
  },
  {
    title: 'Cloud & DevOps Basics',
    description: 'Just enough to deploy the capstone without panicking.',
    color: '#f59e0b',
    skill: 'Cloud',
    cards: [
      {
        front: 'IaaS vs PaaS vs SaaS',
        back: 'IaaS: you manage OS & up (EC2). PaaS: you deploy code (Elastic Beanstalk, Heroku). SaaS: you just use the software (Gmail).',
      },
      {
        front: 'Container vs virtual machine',
        back: 'Containers share the host OS kernel and isolate processes; VMs virtualise hardware and run a full guest OS — heavier but stronger isolation.',
      },
      {
        front: 'What is an IAM role?',
        back: 'An AWS identity with permissions that is **assumed** temporarily by users, services or apps — no long-term credentials.',
      },
      {
        front: 'What does `docker compose up` do?',
        back: 'Builds/pulls images and starts all services defined in `compose.yaml` on a shared network.',
      },
      {
        front: 'What is CI/CD?',
        back: 'Continuous Integration: automatically build & test every change. Continuous Delivery/Deployment: automatically release passing builds.',
      },
      {
        front: 'S3 storage class for rarely accessed backups?',
        back: 'S3 Glacier (Flexible Retrieval or Deep Archive) — very cheap storage, slower and paid retrieval.',
      },
      {
        front: 'Horizontal vs vertical scaling',
        back: 'Horizontal: add more machines. Vertical: give one machine more CPU/RAM.',
      },
      {
        front: 'What is a region vs availability zone?',
        back: 'A region is a geographic area (e.g. ap-southeast-1); AZs are isolated data centres within a region for redundancy.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Notes                                                               */
/* ------------------------------------------------------------------ */

export const demoNotes: DemoNote[] = [
  {
    title: 'useEffect mental model',
    tags: ['react', 'hooks'],
    skill: 'React',
    pinned: true,
    content: `# useEffect mental model

> Effects are for **synchronising with something outside React** — not for "doing stuff after render".

## The rule I keep repeating to myself
- Every render has its *own* props, state and effects.
- The dependency array is not "when to run" — it's **"what this effect reads"**.
- If I'm syncing state *from* other state, I probably don't need an effect. Derive it during render instead.

## Template

\`\`\`tsx
useEffect(() => {
  const controller = new AbortController();

  fetch(\`/api/courses/\${id}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setCourse)
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err);
    });

  return () => controller.abort(); // cleanup = undo the sync
}, [id]);
\`\`\`

## Smells
1. \`// eslint-disable-next-line react-hooks/exhaustive-deps\` → I'm lying about deps.
2. Effect that only calls \`setState\` from props → derive it.
3. Effect chains (A sets B, effect on B sets C) → use an event handler.

## To review
- [x] Re-read "You Might Not Need an Effect"
- [x] Fix the double-fetch in the capstone dashboard
- [ ] Try TanStack Query for server state
`,
  },
  {
    title: 'Flutter widget tree cheatsheet',
    tags: ['flutter', 'layout', 'cheatsheet'],
    skill: 'Flutter',
    pinned: true,
    content: `# Flutter widget tree cheatsheet

## Layout widgets I actually use
| Need | Widget |
| --- | --- |
| Stack vertically | \`Column\` |
| Side by side | \`Row\` |
| Overlap | \`Stack\` + \`Positioned\` |
| Fill leftover space | \`Expanded\` |
| Scroll a long list | \`ListView.builder\` |
| Spacing | \`SizedBox(height: 16)\` / \`Padding\` |

## "Constraints go down, sizes go up, parent sets position"
- Parent passes **constraints** to the child.
- Child picks a **size** within those constraints.
- Parent decides where to **place** the child.

\`\`\`dart
class CourseTile extends StatelessWidget {
  const CourseTile({super.key, required this.title, required this.progress});

  final String title;
  final double progress;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 8),
            LinearProgressIndicator(value: progress),
          ],
        ),
      ),
    );
  }
}
\`\`\`

> If you see *"RenderFlex overflowed"*, wrap the offender in \`Expanded\` or make it scrollable.

## Lab prep
- [x] Week 2 profile card
- [x] Week 3 todo app
- [ ] Week 7 Riverpod cart — re-watch the lecture first
`,
  },
  {
    title: 'Array methods I keep forgetting',
    tags: ['javascript', 'cheatsheet'],
    skill: 'JavaScript',
    content: `# Array methods I keep forgetting

## Mutating vs non-mutating
- **Mutate:** \`push\`, \`pop\`, \`shift\`, \`unshift\`, \`splice\`, \`sort\`, \`reverse\`, \`fill\`
- **Return new:** \`map\`, \`filter\`, \`slice\`, \`concat\`, \`toSorted\`, \`toReversed\`, \`with\`

## Snippets

\`\`\`js
// group by
const byStatus = Object.groupBy(courses, (c) => c.status);

// sum
const totalMinutes = lessons.reduce((sum, l) => sum + l.minutes, 0);

// unique values
const tags = [...new Set(notes.flatMap((n) => n.tags))];

// find from the end
const lastDone = lessons.findLast((l) => l.done);

// sort without mutating (React state!)
const sorted = items.toSorted((a, b) => a.title.localeCompare(b.title));
\`\`\`

> \`sort()\` with no comparator sorts as **strings** — \`[10, 9, 1].sort()\` gives \`[1, 10, 9]\`. Classic.

## Practice
- [x] Rewrite the leaderboard with \`reduce\`
- [ ] Do 5 array problems on LeetCode this week
`,
  },
  {
    title: 'Interview: explain the event loop',
    tags: ['interview', 'javascript'],
    skill: 'JavaScript',
    content: `# Interview: explain the event loop

## 30-second answer
JavaScript runs on a **single thread** with one call stack. Async work (timers, network, I/O) is handed to the browser/Node, and when it finishes its callback is queued. The **event loop** waits until the call stack is empty, then runs **all microtasks** (promise callbacks) and after that the next **macrotask** (e.g. a \`setTimeout\` callback), repeating forever.

## The classic question

\`\`\`js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// A, D, C, B
\`\`\`

## Why
1. \`A\` and \`D\` are synchronous.
2. \`C\` is a microtask → runs as soon as the stack is empty.
3. \`B\` is a macrotask → waits for the next loop iteration.

> Tip from the mock interview: draw the stack, the microtask queue and the task queue as three boxes. Interviewers love the diagram.

## Follow-ups to prepare
- [x] What does \`await\` do in terms of microtasks?
- [ ] How is Node's event loop different (phases, \`setImmediate\`)?
- [ ] What happens if a microtask keeps queueing microtasks?
`,
  },
  {
    title: 'Capstone project ideas',
    tags: ['capstone', 'ideas'],
    content: `# Capstone project ideas

Supervisor meeting on Friday — need to bring **two** solid options.

## 1. Campus Lost & Found (Flutter + Firebase) ⭐
- Post found items with a photo + location pin
- Push notifications when something matches your "lost" report
- Admin dashboard (React) for the student services office

## 2. Study-group matcher (React + Node)
- Match by subjects, timetable and preferred study style
- Shared pomodoro room with WebSockets

## 3. Accessible timetable reader
- Parses the uni timetable export, reads it aloud, adds to calendar

> "Pick the project you can *demo* convincingly in 10 minutes." — advice from last year's cohort

## Evaluation criteria
- [x] Solves a real problem I can interview users about
- [x] Uses at least one technology I'm learning this year
- [ ] Feasible in 12 weeks with a team of 3
- [ ] Has a clear MVP + stretch goals
`,
  },
  {
    title: 'AWS free-tier notes',
    tags: ['aws', 'cloud', 'cost'],
    skill: 'Cloud',
    content: `# AWS free-tier notes

## What I'm using
- **EC2** \`t2.micro\` / \`t3.micro\` — 750 hrs/month for 12 months (one instance running 24/7)
- **S3** — 5 GB standard storage
- **RDS** — 750 hrs of a micro DB instance
- **Lambda** — 1M requests/month (always free)

## Don't get billed checklist
- [x] Set up a **billing alarm** at $1 in CloudWatch
- [x] Enable MFA on the root account, use an IAM user day-to-day
- [ ] Delete unattached EBS volumes and Elastic IPs
- [ ] Tag everything with \`project=capstone\`

> Elastic IPs are free *only while attached* to a running instance. Stopping the instance = surprise charge.

## Deploy script for the API

\`\`\`js
// scripts/deploy.js — run after docker build
import { execSync } from 'node:child_process';

const repo = process.env.ECR_REPO;
execSync(\`docker tag capstone-api:latest \${repo}:latest\`, { stdio: 'inherit' });
execSync(\`docker push \${repo}:latest\`, { stdio: 'inherit' });
console.log('Pushed — now update the ECS service 🚀');
\`\`\`
`,
  },
];

/* ------------------------------------------------------------------ */
/* Journal ("Today I Learned")                                         */
/* ------------------------------------------------------------------ */

export const demoJournal: DemoJournalEntry[] = [
  {
    daysAgo: 1,
    text: 'TIL `Object.groupBy` exists natively now — deleted my little lodash helper from the capstone.',
    tags: ['javascript'],
  },
  {
    daysAgo: 3,
    text: 'Finally got Riverpod to click: a provider is just a global *recipe*, the ref decides when to cook it.',
    tags: ['flutter', 'state'],
  },
  {
    daysAgo: 5,
    text: 'Fixed a double fetch in dev — it was React Strict Mode mounting twice, not a bug. Added an AbortController cleanup anyway.',
    tags: ['react', 'hooks'],
  },
  {
    daysAgo: 8,
    text: 'Mock interview with a friend: explained the event loop with the 3-box diagram. Nailed it, but stumbled on `setImmediate`.',
    tags: ['interview', 'javascript'],
  },
  {
    daysAgo: 11,
    text: 'Learned that `const` constructors in Flutter let the framework skip rebuilds. Sprinkled `const` everywhere in the lab app.',
    tags: ['flutter', 'performance'],
  },
  {
    daysAgo: 14,
    text: 'Wrote my first multi-stage Dockerfile; the API image went from 1.1 GB to 180 MB.',
    tags: ['docker', 'cloud'],
  },
  {
    daysAgo: 17,
    text: 'Keys in lists matter! Using the index as a key scrambled input values when I reordered tasks.',
    tags: ['react'],
  },
  {
    daysAgo: 21,
    text: 'Set up a $1 AWS billing alarm after reading horror stories on Reddit. Peace of mind unlocked.',
    tags: ['aws', 'cloud'],
  },
  {
    daysAgo: 25,
    text: 'Group meeting for Assignment 2 — we split screens by feature. I own the "report found item" flow + camera.',
    tags: ['flutter', 'uni'],
  },
  {
    daysAgo: 29,
    text: '`git rebase -i` is less scary than I thought. Squashed 14 "wip" commits into 3 tidy ones before the PR.',
    tags: ['git'],
  },
  {
    daysAgo: 33,
    text: 'Two-pointer technique solved "container with most water" in O(n). Drew it on paper first, which helped a lot.',
    tags: ['dsa'],
  },
  {
    daysAgo: 38,
    text: 'Context re-renders every consumer when the value object changes identity — wrapped it in `useMemo`.',
    tags: ['react', 'performance'],
  },
  {
    daysAgo: 43,
    text: 'Started a tiny Python notebook to re-learn NumPy before the AI course. Broadcasting is wild.',
    tags: ['python', 'ai'],
  },
  {
    daysAgo: 49,
    text: 'First day using Cairn to plan the semester. Goal: 45 focused minutes a day, no zero days.',
    tags: ['reflection'],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const demoProjects: DemoProject[] = [
  {
    title: 'Campus Lost & Found',
    description:
      'Capstone mobile app: report lost or found items with a photo and location, get notified when there is a match. Built with a team of three.',
    roadmapId: 'mobile-flutter',
    stageIndex: 3,
    status: 'building',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Firebase Auth', 'Cloud Firestore'],
    checklist: [
      { text: 'Wireframes in Figma', done: true },
      { text: 'Firebase project + auth flow', done: true },
      { text: 'Report found item screen with camera', done: true },
      { text: 'Map view of recent items', done: false },
      { text: 'Push notifications on match', done: false },
      { text: 'Usability test with 5 students', done: false },
    ],
    repoUrl: 'https://github.com/knshielim/campus-lost-and-found',
  },
  {
    title: 'DevPortfolio',
    description:
      'Personal portfolio site with a project gallery, blog written in MDX, and a dark mode toggle. Used it for internship applications.',
    roadmapId: 'frontend-react',
    stageIndex: 4,
    status: 'shipped',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'MDX'],
    checklist: [
      { text: 'Responsive layout', done: true },
      { text: 'Project cards from JSON', done: true },
      { text: 'Blog with MDX', done: true },
      { text: 'Lighthouse score > 95', done: true },
      { text: 'Deploy to GitHub Pages', done: true },
    ],
    repoUrl: 'https://github.com/knshielim/dev-portfolio',
    demoUrl: 'https://knshielim.github.io/dev-portfolio/',
  },
  {
    title: 'Dockerised Capstone API',
    description:
      'Containerise the Node/Express API behind the lost-and-found admin dashboard and deploy it to AWS on the free tier with CI/CD.',
    roadmapId: 'cloud-fundamentals',
    stageIndex: 1,
    status: 'building',
    tech: ['Docker', 'Node.js', 'Express', 'AWS ECS', 'GitHub Actions'],
    checklist: [
      { text: 'Multi-stage Dockerfile', done: true },
      { text: 'docker-compose with Postgres for local dev', done: true },
      { text: 'Push image to ECR', done: false },
      { text: 'ECS Fargate service', done: false },
      { text: 'GitHub Actions deploy on main', done: false },
    ],
    repoUrl: 'https://github.com/knshielim/capstone-api',
  },
  {
    title: 'Study Buddy Chatbot',
    description:
      'A small Python chatbot that quizzes me from my own flashcards and explains wrong answers. Idea for after the AI course.',
    roadmapId: 'data-ai-python',
    stageIndex: 0,
    status: 'idea',
    tech: ['Python', 'FastAPI', 'LLM API'],
    checklist: [
      { text: 'Export flashcards to JSON', done: false },
      { text: 'Prototype prompt in a notebook', done: false },
      { text: 'Simple web UI', done: false },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Weekly reviews                                                      */
/* ------------------------------------------------------------------ */

export const demoWeeklyReviews: DemoWeeklyReview[] = [
  {
    weeksAgo: 0,
    learned:
      'Riverpod finally makes sense, and I finished the custom hooks section of the React course. Shipped the camera flow for the lost-and-found app.',
    blockers:
      'Firestore security rules keep rejecting image uploads. Also only slept ~6h most nights during assignment week.',
    nextFocus: 'Fix the security rules, start the map view, and do 3 interview questions a day.',
    mood: 4,
  },
  {
    weeksAgo: 1,
    learned:
      'Event loop deep-dive for interview prep; multi-stage Docker builds; `useMemo` for context values.',
    blockers: 'Mid-sem exam for Software Testing ate most of the week. Paused the AWS playlist.',
    nextFocus:
      'Get back to the React course (State Management section) and catch up on Week 7 Flutter lab.',
    mood: 3,
  },
  {
    weeksAgo: 2,
    learned:
      'Navigation and forms in Flutter, React Router nested layouts, and finally set up AWS billing alarms.',
    blockers: 'Group was slow to agree on the capstone scope — lost two evenings to meetings.',
    nextFocus: 'Lock in the capstone idea with the supervisor and finish the Week 5 lab.',
    mood: 2,
  },
];
