/**
 * Interview practice bank for Cairn's interview-prep mode.
 * Model answers are intentionally concise (2–5 sentences) — enough to
 * check yourself against, not a textbook.
 */

export type InterviewCategory =
  | 'JavaScript'
  | 'React'
  | 'DSA'
  | 'System Design'
  | 'Behavioral'
  | 'Flutter'
  | 'Cloud';

export type InterviewDifficulty = 'easy' | 'medium' | 'hard';

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  difficulty: InterviewDifficulty;
  question: string;
  hint: string;
  answer: string;
}

export const interviewQuestions: InterviewQuestion[] = [
  // ---------------- JavaScript ----------------
  {
    id: 'iq-1',
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'What is the difference between `==` and `===`?',
    hint: 'Think about type coercion.',
    answer:
      '`===` (strict equality) compares both value and type without converting anything. `==` (loose equality) first coerces the operands to a common type, which leads to surprises like `0 == ""` being true. Prefer `===` except for the deliberate `x == null` check, which matches both null and undefined.',
  },
  {
    id: 'iq-2',
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'Explain closures and give a practical use case.',
    hint: 'A function "remembers" where it was created.',
    answer:
      'A closure is a function together with the lexical scope it was defined in, so it keeps access to those variables even after the outer function returns. They power data privacy (module pattern, factory functions with private counters), callbacks and event handlers that need context, and utilities like `debounce` and `memoize` that keep state between calls.',
  },
  {
    id: 'iq-3',
    category: 'JavaScript',
    difficulty: 'medium',
    question:
      'Explain the event loop. In what order do `setTimeout(fn, 0)` and `Promise.resolve().then(fn)` run?',
    hint: 'Call stack, microtask queue, macrotask queue.',
    answer:
      'JavaScript runs on a single call stack; async work is handed to the host (browser/Node) and its callbacks are queued when ready. When the stack is empty, the event loop drains the entire microtask queue (promise reactions, `queueMicrotask`) before taking the next macrotask (timers, I/O, UI events). So the promise callback runs before the `setTimeout` callback, even with a 0 ms delay.',
  },
  {
    id: 'iq-4',
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'What are the differences between `var`, `let` and `const`?',
    hint: 'Scope, hoisting, reassignment.',
    answer:
      '`var` is function-scoped, can be redeclared, and is hoisted and initialised to `undefined`. `let` and `const` are block-scoped and sit in the temporal dead zone until their declaration runs, so accessing them early throws. `const` prevents reassignment of the binding, but the object it points to can still be mutated.',
  },
  {
    id: 'iq-5',
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'How does `this` work in JavaScript?',
    hint: 'It depends on how the function is called, not where it is defined (except for arrows).',
    answer:
      "`this` is determined at call time: as a method (`obj.fn()`) it is `obj`; as a plain call it is `undefined` in strict mode (or the global object otherwise); with `new` it is the new instance; and `call`/`apply`/`bind` set it explicitly. Arrow functions don't have their own `this` and capture it lexically from the surrounding scope, which is why they are handy in callbacks.",
  },
  {
    id: 'iq-6',
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'Implement a `debounce` function. When would you use it?',
    hint: 'Closure + clearTimeout.',
    answer:
      'Keep a timer id in a closure; each call clears the previous timer and starts a new one, so `fn` only runs after `wait` ms of silence: `function debounce(fn, wait) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); }; }`. Use it for search-as-you-type, resize handlers or autosave, where you only care about the final value after the user pauses.',
  },
  {
    id: 'iq-7',
    category: 'JavaScript',
    difficulty: 'medium',
    question:
      'What is the difference between `Promise.all`, `Promise.allSettled`, `Promise.race` and `Promise.any`?',
    hint: 'How each one handles a rejection.',
    answer:
      '`Promise.all` resolves with all values or rejects as soon as one rejects. `allSettled` always waits for every promise and returns their `{status, value|reason}` objects. `race` settles with whichever promise settles first, fulfilled or rejected. `any` resolves with the first fulfilled value and only rejects (with an `AggregateError`) if all of them reject.',
  },
  {
    id: 'iq-8',
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'Explain prototypal inheritance and how `class` relates to it.',
    hint: '`__proto__`, `Object.create`, the prototype chain.',
    answer:
      "Every object has an internal `[[Prototype]]` link; when a property isn't found on the object, the lookup walks up that chain until it reaches `null`. `class` syntax is mostly sugar over this: methods are placed on `Constructor.prototype`, and `extends` links the child's prototype to the parent's. Unlike classical inheritance, objects delegate to other live objects rather than copying from a blueprint.",
  },

  // ---------------- React ----------------
  {
    id: 'iq-9',
    category: 'React',
    difficulty: 'easy',
    question: 'What is the virtual DOM and why does React use it?',
    hint: 'Diffing and batching updates.',
    answer:
      "React keeps a lightweight in-memory description of the UI. On each render it compares the new tree with the previous one (reconciliation) and applies only the minimal set of changes to the real DOM. This lets you write UI declaratively while React handles efficient updates; it isn't magic speed, but it avoids a lot of manual, error-prone DOM manipulation.",
  },
  {
    id: 'iq-10',
    category: 'React',
    difficulty: 'easy',
    question: 'Why do list items need a `key` prop? Why is using the index risky?',
    hint: 'Identity across re-renders.',
    answer:
      'Keys tell React which item is which between renders, so it can preserve state and DOM nodes for items that move rather than recreating them. Using the array index breaks when items are inserted, removed or reordered: state (like input values) sticks to the position instead of the item. Use a stable unique id from the data.',
  },
  {
    id: 'iq-11',
    category: 'React',
    difficulty: 'medium',
    question: 'Explain `useEffect` dependencies and cleanup.',
    hint: 'Synchronising with an external system.',
    answer:
      'The effect runs after render, and again whenever a value in its dependency array changes; the array should list every reactive value the effect reads. The returned cleanup function runs before the effect re-runs and on unmount, so you can unsubscribe, clear timers or abort fetches. An empty array means "sync once on mount", and omitting it runs the effect after every render.',
  },
  {
    id: 'iq-12',
    category: 'React',
    difficulty: 'medium',
    question: 'When would you use `useMemo` and `useCallback`? Can overusing them hurt?',
    hint: 'Referential equality and expensive computations.',
    answer:
      '`useMemo` caches an expensive computed value and `useCallback` caches a function reference, both until their deps change. They matter when a stable reference prevents re-renders of a `React.memo` child or avoids re-triggering an effect, or when the computation is genuinely costly. Overusing them adds complexity and memory overhead for no gain, so measure first.',
  },
  {
    id: 'iq-13',
    category: 'React',
    difficulty: 'medium',
    question: 'What is the difference between controlled and uncontrolled components?',
    hint: 'Who owns the input value?',
    answer:
      'A controlled input gets its value from React state and updates it via `onChange`, so React is the single source of truth, which makes validation and conditional UI easy. An uncontrolled input keeps its own value in the DOM, and you read it with a ref or `FormData` when needed. Uncontrolled inputs are simpler for basic forms and file inputs; controlled ones give more control.',
  },
  {
    id: 'iq-14',
    category: 'React',
    difficulty: 'hard',
    question: 'How would you avoid prop drilling, and what are the trade-offs of Context?',
    hint: 'Context, composition, state libraries.',
    answer:
      'Options include component composition (passing elements as `children`), React Context for widely shared values like theme or auth, and a state library (Zustand, Redux) for frequently changing global state. Context re-renders every consumer when its value changes identity, so put fast-changing state in separate contexts or memoise the value. Composition is often the simplest fix and is overlooked.',
  },
  {
    id: 'iq-15',
    category: 'React',
    difficulty: 'hard',
    question:
      'What causes a React component to re-render, and how would you debug unnecessary re-renders?',
    hint: 'State, parent, context.',
    answer:
      'A component re-renders when its state changes, its parent re-renders, or a context it consumes changes. Note that props changing is not required: a parent re-render re-renders children by default. To debug, use React DevTools Profiler ("why did this render?"), then fix by moving state down, memoising children with `React.memo`, stabilising props with `useMemo`/`useCallback`, or splitting contexts.',
  },
  {
    id: 'iq-16',
    category: 'React',
    difficulty: 'medium',
    question: 'What does React Strict Mode do in development?',
    hint: 'Why does my effect run twice?',
    answer:
      'Strict Mode intentionally double-invokes component bodies and runs effects mount→cleanup→mount in development to surface impure renders and missing cleanups. It also warns about deprecated APIs. It has no effect in production builds, so a double fetch in dev usually means your effect needs a proper cleanup, not that the app is broken.',
  },

  // ---------------- DSA ----------------
  {
    id: 'iq-17',
    category: 'DSA',
    difficulty: 'easy',
    question: 'Find two numbers in an array that add up to a target. What is the optimal approach?',
    hint: 'Trade space for time.',
    answer:
      "Iterate once while storing each value's index in a hash map; for each number check whether `target - num` is already in the map. That gives O(n) time and O(n) space, versus O(n²) for checking every pair. If the array is sorted, two pointers from both ends achieve O(n) with O(1) space.",
  },
  {
    id: 'iq-18',
    category: 'DSA',
    difficulty: 'easy',
    question:
      'What is Big-O notation, and what are the complexities of array access, search and insertion?',
    hint: 'Worst-case growth rate.',
    answer:
      'Big-O describes how runtime or memory grows with input size in the worst case, ignoring constants. For an array, index access is O(1), linear search is O(n), and inserting at the front or middle is O(n) because elements must shift; appending to a dynamic array is amortised O(1). Binary search on a sorted array is O(log n).',
  },
  {
    id: 'iq-19',
    category: 'DSA',
    difficulty: 'medium',
    question: 'How do you detect a cycle in a linked list?',
    hint: 'Tortoise and hare.',
    answer:
      "Use Floyd's algorithm: move a slow pointer one step and a fast pointer two steps at a time. If there is a cycle they will eventually meet; if fast reaches `null`, there is none. This is O(n) time and O(1) space, better than storing visited nodes in a Set.",
  },
  {
    id: 'iq-20',
    category: 'DSA',
    difficulty: 'medium',
    question: 'BFS vs DFS: how do they differ and when would you use each?',
    hint: 'Queue vs stack.',
    answer:
      'BFS explores level by level using a queue and finds the shortest path in an unweighted graph. DFS goes as deep as possible first using a stack or recursion, and suits path existence, topological sort, cycle detection and exhaustive search/backtracking. Both are O(V + E); BFS can use more memory on wide graphs, DFS on deep ones.',
  },
  {
    id: 'iq-21',
    category: 'DSA',
    difficulty: 'medium',
    question: 'Check whether a string of brackets like "({[]})" is balanced.',
    hint: 'Last opened, first closed.',
    answer:
      'Push each opening bracket onto a stack; for each closing bracket, pop and check it matches the corresponding opener, failing if the stack is empty or mismatched. At the end, the string is balanced only if the stack is empty. O(n) time and O(n) space.',
  },
  {
    id: 'iq-22',
    category: 'DSA',
    difficulty: 'hard',
    question: 'Find the length of the longest substring without repeating characters.',
    hint: 'Sliding window + map of last seen index.',
    answer:
      "Use a sliding window with a map of each character's last index. Move the right pointer forward; if the character was seen inside the current window, jump the left pointer to one past its last index. Track the maximum window size, giving O(n) time and O(k) space for the character set.",
  },
  {
    id: 'iq-23',
    category: 'DSA',
    difficulty: 'hard',
    question:
      'Explain dynamic programming using the climbing stairs problem (1 or 2 steps at a time).',
    hint: 'Overlapping subproblems.',
    answer:
      'The number of ways to reach step n is ways(n-1) + ways(n-2), since the last move is 1 or 2 steps; naive recursion recomputes the same subproblems exponentially. DP stores the answers, either top-down with memoisation or bottom-up with a table, making it O(n). Because only the last two values are needed, you can reduce space to O(1); it is Fibonacci in disguise.',
  },

  // ---------------- System Design ----------------
  {
    id: 'iq-24',
    category: 'System Design',
    difficulty: 'medium',
    question: 'Design a URL shortener. What are the key components?',
    hint: 'ID generation, storage, redirects, caching.',
    answer:
      'An API accepts a long URL, generates a short unique key (base62-encoded counter or hash with collision checks) and stores key→URL in a key-value store or database. GET `/{key}` looks up the URL and returns a 301/302 redirect. Reads vastly outnumber writes, so put a cache (e.g. Redis) and CDN in front, and add rate limiting and analytics asynchronously via a queue.',
  },
  {
    id: 'iq-25',
    category: 'System Design',
    difficulty: 'easy',
    question: 'What is caching and where can you cache in a web application?',
    hint: 'Browser to database.',
    answer:
      "Caching stores the results of expensive work closer to the consumer so repeated requests are faster and cheaper. Layers include the browser (HTTP cache headers, service workers), a CDN for static assets, an application cache like Redis for computed data or sessions, and the database's own query cache. The hard part is invalidation: choose TTLs or explicit eviction based on how stale data may be.",
  },
  {
    id: 'iq-26',
    category: 'System Design',
    difficulty: 'medium',
    question: 'SQL vs NoSQL: how do you choose?',
    hint: 'Data shape, consistency, scaling.',
    answer:
      'Relational databases suit structured data with relationships, joins and strong ACID transactions, such as orders or enrolments. NoSQL stores (document, key-value, wide-column) suit flexible schemas, very high write throughput or simple access patterns, and often scale horizontally more easily. Choose based on your query patterns and consistency needs; many systems use both.',
  },
  {
    id: 'iq-27',
    category: 'System Design',
    difficulty: 'hard',
    question: 'How would you design a real-time chat feature for a study-group app?',
    hint: 'Persistent connections, fan-out, storage.',
    answer:
      'Clients hold WebSocket connections to stateless chat servers; when a message arrives it is persisted (e.g. in a database partitioned by room) and published to a pub/sub layer like Redis so every server with members of that room can push it. Offline users get push notifications and fetch history with pagination on reconnect. Consider message ordering per room, delivery acks, presence and rate limiting.',
  },
  {
    id: 'iq-28',
    category: 'System Design',
    difficulty: 'medium',
    question: 'What is a load balancer and what algorithms can it use?',
    hint: 'Distributing traffic across instances.',
    answer:
      'A load balancer distributes incoming requests across multiple server instances to improve availability and throughput, and removes unhealthy instances using health checks. Common algorithms are round robin, least connections and IP/consistent hashing for stickiness. It can operate at layer 4 (TCP) or layer 7 (HTTP), where it can route by path or header and terminate TLS.',
  },

  // ---------------- Behavioral ----------------
  {
    id: 'iq-29',
    category: 'Behavioral',
    difficulty: 'easy',
    question: 'Tell me about yourself.',
    hint: 'Present → past → future, 60–90 seconds.',
    answer:
      'Give a short narrative: who you are now (final-year Software Engineering student focusing on React and Flutter), one or two highlights that prove it (capstone app, internship, shipped portfolio), and why this role is the logical next step. Keep it under two minutes and tailor the highlights to the job description. End with a hook the interviewer can ask about.',
  },
  {
    id: 'iq-30',
    category: 'Behavioral',
    difficulty: 'medium',
    question: 'Describe a time you had a conflict in a team project. How did you handle it?',
    hint: 'Use STAR: Situation, Task, Action, Result.',
    answer:
      'Use the STAR structure and focus on your own actions. For example: in a group assignment two members disagreed on the state management approach; you set up a short meeting, had each person list trade-offs, proposed a small spike to compare, and the team agreed based on evidence. Finish with the result and what you learned, such as agreeing on decision rules early.',
  },
  {
    id: 'iq-31',
    category: 'Behavioral',
    difficulty: 'medium',
    question: 'Tell me about a bug or mistake you made and what you learned.',
    hint: 'Ownership + learning, not blame.',
    answer:
      'Pick a real but recoverable mistake, like pushing a change that broke login on a shared demo. Explain how you noticed it, owned it, fixed it quickly and communicated with the team. Most importantly, describe the process change you made, such as adding a test or a CI check, so it could not happen again.',
  },
  {
    id: 'iq-32',
    category: 'Behavioral',
    difficulty: 'easy',
    question: 'How do you keep learning new technologies?',
    hint: 'Show a system, not just enthusiasm.',
    answer:
      'Describe a concrete routine: a roadmap with milestones, short daily study blocks, building small projects to apply each concept, and spaced-repetition flashcards for retention. Mention a recent example, such as learning Riverpod for a Flutter assignment and writing notes as you went. Interviewers want evidence you can ramp up independently.',
  },
  {
    id: 'iq-33',
    category: 'Behavioral',
    difficulty: 'hard',
    question:
      'Tell me about a time you had to deliver under a tight deadline with incomplete requirements.',
    hint: 'Prioritisation and communication.',
    answer:
      'Explain how you clarified the must-haves with the stakeholder (lecturer, client or team lead), cut scope to a demoable MVP, and communicated risks early instead of silently overcommitting. Describe how you split work and tracked progress. Close with the outcome and how you would plan differently next time.',
  },

  // ---------------- Flutter ----------------
  {
    id: 'iq-34',
    category: 'Flutter',
    difficulty: 'easy',
    question: 'What is the difference between a StatelessWidget and a StatefulWidget?',
    hint: 'Where does mutable state live?',
    answer:
      'A StatelessWidget is immutable and its `build` output depends only on its constructor arguments and inherited data. A StatefulWidget pairs with a separate `State` object that persists across rebuilds and can call `setState()` to schedule a rebuild when its data changes. The widget itself is still immutable; the State object is what holds the mutable data.',
  },
  {
    id: 'iq-35',
    category: 'Flutter',
    difficulty: 'medium',
    question:
      'Explain Flutter\'s layout rule: "constraints go down, sizes go up, parent sets position".',
    hint: 'Why does my Row overflow?',
    answer:
      'A parent passes min/max width and height constraints to each child; the child picks a size within those constraints and reports it back; then the parent decides where to place it. Overflows happen when a child wants to be bigger than the constraints allow, such as long text in a Row, so you wrap it in `Expanded`/`Flexible` or make it scrollable. Unbounded constraints, like a ListView inside a Column, need an explicit size.',
  },
  {
    id: 'iq-36',
    category: 'Flutter',
    difficulty: 'medium',
    question:
      'Compare state management approaches in Flutter: setState, Provider/Riverpod and Bloc.',
    hint: 'Scope and scale of the state.',
    answer:
      '`setState` is fine for local, ephemeral UI state within one widget. Provider and Riverpod expose shared state to the widget tree with dependency injection; Riverpod adds compile-time safety and does not depend on BuildContext. Bloc enforces a strict event→state stream architecture that scales well for large teams and is very testable, at the cost of more boilerplate.',
  },
  {
    id: 'iq-37',
    category: 'Flutter',
    difficulty: 'hard',
    question: 'What are the widget, element and render trees in Flutter?',
    hint: 'Configuration vs instance vs layout/paint.',
    answer:
      'Widgets are cheap immutable configuration objects rebuilt often. Elements are the long-lived instances that mount widgets into the tree, hold State and decide whether to update or replace children when a widget rebuilds. RenderObjects do the expensive layout, painting and hit-testing, and are reused when possible; this split is why rebuilding widgets frequently is still fast.',
  },

  // ---------------- Cloud ----------------
  {
    id: 'iq-38',
    category: 'Cloud',
    difficulty: 'easy',
    question: 'What is the difference between IaaS, PaaS and SaaS?',
    hint: 'How much you manage.',
    answer:
      'IaaS gives you virtual machines, networking and storage, and you manage the OS and everything above it (e.g. AWS EC2). PaaS lets you deploy code while the provider manages runtime and infrastructure (e.g. Elastic Beanstalk, Heroku). SaaS is complete software you simply use (e.g. Gmail, Slack).',
  },
  {
    id: 'iq-39',
    category: 'Cloud',
    difficulty: 'medium',
    question: 'What is the difference between a container and a virtual machine?',
    hint: 'What is shared with the host?',
    answer:
      'A VM virtualises hardware and runs a full guest OS on a hypervisor, so it is heavier but strongly isolated. A container packages an app with its dependencies and shares the host OS kernel, isolated with namespaces and cgroups, so it starts in seconds and uses far fewer resources. Containers are ideal for consistent deployments and microservices; VMs suit different OSes or stricter isolation.',
  },
  {
    id: 'iq-40',
    category: 'Cloud',
    difficulty: 'medium',
    question: 'What is serverless computing, and what are its trade-offs?',
    hint: 'AWS Lambda.',
    answer:
      'Serverless (e.g. AWS Lambda) runs your functions on demand in response to events, with automatic scaling and pay-per-invocation pricing, so you do not manage servers. It is great for spiky or low traffic and glue code. Trade-offs include cold-start latency, execution time limits, harder local debugging and potential vendor lock-in.',
  },
  {
    id: 'iq-41',
    category: 'Cloud',
    difficulty: 'hard',
    question: 'How would you design a CI/CD pipeline for a containerised web API?',
    hint: 'Build, test, push, deploy, roll back.',
    answer:
      "On each push, CI (e.g. GitHub Actions) installs dependencies, lints and runs tests, then builds a Docker image tagged with the commit SHA and pushes it to a registry like ECR. On merge to main, CD deploys the new image to staging, runs smoke tests, then promotes it to production using a rolling or blue/green deployment. Keep secrets in the platform's secret store, and make rollback a one-step redeploy of the previous tag.",
  },
  {
    id: 'iq-42',
    category: 'Cloud',
    difficulty: 'easy',
    question: 'What is the principle of least privilege in IAM?',
    hint: 'Only what is needed, nothing more.',
    answer:
      'Every user, role or service should get only the minimum permissions needed for its task, and nothing more. In AWS that means scoped IAM policies on specific resources and actions, roles instead of long-lived access keys, and avoiding the root account for daily work. It limits the blast radius if credentials are leaked or a service is compromised.',
  },
];
