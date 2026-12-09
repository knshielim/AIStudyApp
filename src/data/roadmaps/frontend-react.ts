import { defineRoadmap, r, t } from './build';

const MDN = 'https://developer.mozilla.org/en-US/docs';

export const frontendReact = defineRoadmap(
  {
    id: 'frontend-react',
    title: 'Frontend Developer (React)',
    description:
      'Go from your first HTML page to shipping polished React apps. Each stage builds on the last, with small projects to lock in what you learn.',
    icon: 'code-2',
    color: '#5046e5',
    category: 'Web Development',
  },
  [
    {
      title: 'HTML & CSS Basics',
      description: 'Structure content with semantic HTML and style it with modern CSS layouts.',
      topics: [
        t('Semantic HTML', 'HTML', 90, 'Use the right elements (header, nav, main, article, button) so pages are meaningful to browsers and assistive tech.', 'Mark up a personal profile page using only semantic elements — no div soup.', [
          r('MDN: HTML', `${MDN}/Web/HTML`),
          r('web.dev Learn HTML', 'https://web.dev/learn/html', 'course'),
        ]),
        t('HTML Forms', 'HTML', 60, 'Build accessible forms with labels, input types and built-in validation.', 'Create a sign-up form with email, password and a terms checkbox using native validation.', [
          r('web.dev Learn Forms', 'https://web.dev/learn/forms', 'course'),
        ]),
        t('CSS Fundamentals', 'CSS', 120, 'Understand selectors, the cascade, specificity, the box model and units.', 'Style your profile page with a consistent colour palette and spacing scale.', [
          r('MDN: CSS', `${MDN}/Web/CSS`),
          r('web.dev Learn CSS', 'https://web.dev/learn/css', 'course'),
        ]),
        t('Flexbox', 'CSS', 75, 'Lay out items in one dimension with alignment, wrapping and flexible sizing.', 'Build a responsive navbar that collapses neatly on small screens.', [
          r('MDN: Flexbox', `${MDN}/Web/CSS/CSS_flexible_box_layout`),
          r('Flexbox Froggy', 'https://flexboxfroggy.com/', 'interactive'),
        ]),
        t('CSS Grid', 'CSS', 75, 'Create two-dimensional layouts with grid tracks, areas and auto-fit columns.', 'Recreate a photo gallery that goes from 1 to 4 columns as the screen grows.', [
          r('MDN: CSS Grid', `${MDN}/Web/CSS/CSS_grid_layout`),
          r('Grid Garden', 'https://cssgridgarden.com/', 'interactive'),
        ]),
        t('Responsive Design', 'CSS', 60, 'Use media queries, fluid units and mobile-first thinking so layouts work on every screen.', 'Make a landing page that looks great at 360px, 768px and 1280px wide.', [
          r('web.dev: Responsive design', 'https://web.dev/learn/design', 'course'),
        ]),
      ],
    },
    {
      title: 'JavaScript Fundamentals',
      description: 'Learn the language of the web: values, functions, objects and the DOM.',
      topics: [
        t('Variables, Types & Operators', 'JavaScript', 60, 'Work with let/const, primitive types, comparisons and type coercion.', 'Write a tip calculator that runs in the browser console.', [
          r('javascript.info: The Modern JavaScript Tutorial', 'https://javascript.info/', 'course'),
          r('MDN: JavaScript Guide', `${MDN}/Web/JavaScript/Guide`),
        ]),
        t('Functions & Scope', 'JavaScript', 90, 'Declare functions, use arrow functions, and understand scope and closures.', 'Build a counter factory that returns independent increment/reset functions.', [
          r('javascript.info: Closures', 'https://javascript.info/closure', 'article'),
        ]),
        t('Objects & Arrays', 'JavaScript', 75, 'Model data with objects and arrays, and copy or update them safely.', 'Model a shopping cart as an array of objects and compute totals.', [
          r('javascript.info: Objects', 'https://javascript.info/object', 'article'),
        ]),
        t('JavaScript Array Methods', 'JavaScript', 90, 'Transform data with map, filter, reduce, find, some and sort.', 'Given a list of movies, produce top-rated titles per genre using only array methods.', [
          r('javascript.info: Array methods', 'https://javascript.info/array-methods', 'article'),
          r('MDN: Array', `${MDN}/Web/JavaScript/Reference/Global_Objects/Array`),
        ]),
        t('JavaScript ES6+', 'JavaScript', 90, 'Use destructuring, spread/rest, template literals, modules and optional chaining fluently.', 'Refactor an old ES5 script to modern syntax and split it into ES modules.', [
          r('javascript.info: Destructuring', 'https://javascript.info/destructuring-assignment', 'article'),
          r('javascript.info: Modules', 'https://javascript.info/modules-intro', 'article'),
        ]),
        t('DOM & Events', 'JavaScript', 90, 'Select, create and update elements, and respond to user events.', 'Build a vanilla JS to-do list with add, complete and delete.', [
          r('javascript.info: DOM tree', 'https://javascript.info/dom-nodes', 'article'),
          r('MDN: DOM', `${MDN}/Web/API/Document_Object_Model`),
        ]),
        t('Async JavaScript & Fetch', 'JavaScript', 120, 'Handle promises, async/await and network requests with fetch.', 'Fetch and display data from a public API with loading and error states.', [
          r('javascript.info: Async/await', 'https://javascript.info/async-await', 'article'),
          r('MDN: Fetch API', `${MDN}/Web/API/Fetch_API`),
        ]),
      ],
    },
    {
      title: 'React Basics',
      description: 'Think in components: JSX, props, state and rendering data.',
      topics: [
        t('React Components', 'React', 75, 'Write function components with JSX and compose them into a UI tree.', 'Split a static product card page into Header, ProductCard and Footer components.', [
          r('React: Your First Component', 'https://react.dev/learn/your-first-component'),
          r('React: Quick Start', 'https://react.dev/learn', 'course'),
        ]),
        t('Props', 'React', 45, 'Pass data and callbacks into components to make them reusable.', 'Build an Avatar component that renders differently based on size and name props.', [
          r('React: Passing Props', 'https://react.dev/learn/passing-props-to-a-component'),
        ]),
        t('State & Events', 'React', 90, 'Use useState to remember values and respond to clicks and input.', 'Make a like button and a character-counting textarea.', [
          r('React: State', 'https://react.dev/learn/state-a-components-memory'),
          r('React: Responding to Events', 'https://react.dev/learn/responding-to-events'),
        ]),
        t('Lists & Conditional Rendering', 'React', 60, 'Render arrays with keys and show or hide UI based on conditions.', 'Render a filterable list of contacts with an empty-state message.', [
          r('React: Rendering Lists', 'https://react.dev/learn/rendering-lists'),
          r('React: Conditional Rendering', 'https://react.dev/learn/conditional-rendering'),
        ]),
        t('Controlled Forms', 'React', 60, 'Keep form inputs in state, validate them and handle submission.', 'Build a controlled login form with inline validation messages.', [
          r('React: Reacting to Input with State', 'https://react.dev/learn/reacting-to-input-with-state'),
        ]),
        t('Thinking in React', 'React', 45, 'Break a mockup into a component hierarchy and decide where state lives.', 'Sketch the component tree for a weather app before writing any code.', [
          r('React: Thinking in React', 'https://react.dev/learn/thinking-in-react', 'article'),
        ]),
      ],
    },
    {
      title: 'React Projects',
      description: 'Cement the basics by building real, small apps end to end.',
      topics: [
        t('Project: Tic-Tac-Toe', 'React', 120, 'Follow the official tutorial to practise state lifting and immutable updates.', 'Finish the tutorial, then add a move history list and a draw detector.', [
          r('React: Tutorial – Tic-Tac-Toe', 'https://react.dev/learn/tutorial-tic-tac-toe', 'interactive'),
        ]),
        t('Effects & Data Fetching', 'React', 90, 'Synchronise with external systems using useEffect, and know when you do not need it.', 'Build a GitHub user search that fetches profiles as you type (with debounce).', [
          r('React: Synchronizing with Effects', 'https://react.dev/learn/synchronizing-with-effects'),
          r('React: You Might Not Need an Effect', 'https://react.dev/learn/you-might-not-need-an-effect', 'article'),
        ]),
        t('Project: Notes App', 'React', 180, 'Combine lists, forms and local storage into a small persistent app.', 'Build a notes app with create, edit, delete, search and localStorage persistence.', [
          r('React: Managing State', 'https://react.dev/learn/managing-state'),
        ]),
        t('Routing', 'React', 75, 'Add multiple pages with client-side routing and URL parameters.', 'Turn your notes app into list and detail pages with shareable URLs.', [
          r('React Router', 'https://reactrouter.com/'),
        ]),
        t('Project: Movie Explorer', 'React', 240, 'Build a multi-page app backed by a public API with search and favourites.', 'Ship a movie browser with search, details page and saved favourites.', [
          r('MDN: Fetch API', `${MDN}/Web/API/Fetch_API`),
        ]),
      ],
    },
    {
      title: 'Advanced Topics',
      description: 'Level up with reusable logic, shared state and scalable patterns.',
      topics: [
        t('Custom Hooks', 'React', 75, 'Extract reusable stateful logic into your own hooks.', 'Write useLocalStorage and useDebounce hooks and reuse them in two projects.', [
          r('React: Reusing Logic with Custom Hooks', 'https://react.dev/learn/reusing-logic-with-custom-hooks'),
        ]),
        t('Context', 'React', 60, 'Pass data deeply without prop drilling, e.g. theme or current user.', 'Add a light/dark theme toggle powered by context.', [
          r('React: Passing Data Deeply with Context', 'https://react.dev/learn/passing-data-deeply-with-context'),
        ]),
        t('Reducers', 'React', 60, 'Consolidate complex state updates into a reducer function.', 'Refactor a shopping cart to useReducer with add/remove/update actions.', [
          r('React: Extracting State Logic into a Reducer', 'https://react.dev/learn/extracting-state-logic-into-a-reducer'),
        ]),
        t('React State Management', 'React', 120, 'Compare local state, context, and libraries like Zustand or Redux Toolkit for app-wide state.', 'Move your cart state into a small store and compare it to the context version.', [
          r('React: Managing State', 'https://react.dev/learn/managing-state'),
          r('Redux Toolkit', 'https://redux-toolkit.js.org/'),
        ]),
        t('Server State with TanStack Query', 'React', 90, 'Cache, refetch and mutate server data without hand-rolled effects.', 'Replace manual fetch effects in Movie Explorer with queries and mutations.', [
          r('TanStack Query docs', 'https://tanstack.com/query/latest'),
        ]),
      ],
    },
    {
      title: 'TypeScript for React',
      description: 'Add types to catch bugs early and make components self-documenting.',
      topics: [
        t('TypeScript Basics', 'TypeScript', 120, 'Learn everyday types, unions, interfaces and type inference.', 'Convert a small JS utility file to TypeScript with strict mode on.', [
          r('TS Handbook: Everyday Types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'),
        ]),
        t('Narrowing & Generics', 'TypeScript', 90, 'Narrow union types safely and write reusable generic functions.', 'Write a typed groupBy<T> helper and a Result<T> type with narrowing.', [
          r('TS Handbook: Narrowing', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'),
          r('TS Handbook: Generics', 'https://www.typescriptlang.org/docs/handbook/2/generics.html'),
        ]),
        t('Typing React Components', 'TypeScript', 75, 'Type props, state, events and hooks in React components.', 'Migrate your notes app to TypeScript with no any types.', [
          r('React: Using TypeScript', 'https://react.dev/learn/typescript'),
        ]),
      ],
    },
    {
      title: 'Testing & Tooling',
      description: 'Build with confidence using Git, modern tooling and automated tests.',
      after: [3],
      topics: [
        t('Git & GitHub', 'Git', 90, 'Commit, branch, merge and open pull requests.', 'Put a project on GitHub with a feature branch and a reviewed PR.', [
          r('Pro Git book', 'https://git-scm.com/book/en/v2', 'book'),
        ]),
        t('Vite & Linting', 'Tooling', 45, 'Scaffold fast dev builds with Vite and keep code tidy with ESLint and Prettier.', 'Create a new Vite React-TS project and configure ESLint + Prettier.', [
          r('Vite guide', 'https://vite.dev/guide/'),
          r('ESLint docs', 'https://eslint.org/docs/latest/'),
        ]),
        t('Unit Tests with Vitest', 'Testing', 75, 'Write fast unit tests for functions and hooks.', 'Add tests for your useLocalStorage hook and cart reducer.', [
          r('Vitest guide', 'https://vitest.dev/guide/'),
        ]),
        t('React Testing Library', 'Testing', 90, 'Test components the way users interact with them.', 'Test that your login form shows errors and submits valid data.', [
          r('Testing Library docs', 'https://testing-library.com/docs/'),
        ]),
        t('End-to-End Tests with Playwright', 'Testing', 90, 'Automate real browser flows to catch regressions.', 'Write an E2E test that creates, edits and deletes a note.', [
          r('Playwright: Getting started', 'https://playwright.dev/docs/intro'),
        ]),
      ],
    },
    {
      title: 'Performance & Accessibility',
      description: 'Make your apps fast and usable for everyone.',
      after: [4],
      topics: [
        t('Web Accessibility', 'Accessibility', 90, 'Apply WCAG basics: keyboard support, focus management, labels and contrast.', 'Audit one of your projects with Lighthouse and fix every accessibility issue.', [
          r('web.dev Learn Accessibility', 'https://web.dev/learn/accessibility', 'course'),
          r('MDN: Accessibility', `${MDN}/Web/Accessibility`),
        ]),
        t('Web Performance & Core Web Vitals', 'Performance', 90, 'Measure LCP, INP and CLS and fix common bottlenecks.', 'Improve a project’s Lighthouse performance score by at least 15 points.', [
          r('web.dev Learn Performance', 'https://web.dev/learn/performance', 'course'),
        ]),
        t('React Rendering Performance', 'React', 75, 'Use memo, useMemo and code splitting only where profiling shows a need.', 'Profile a large list, then fix slow renders with memoization or virtualization.', [
          r('React: memo', 'https://react.dev/reference/react/memo'),
          r('React: lazy', 'https://react.dev/reference/react/lazy'),
        ]),
      ],
    },
    {
      title: 'Deploy & Ship',
      description: 'Put your work on the internet and build a portfolio that gets noticed.',
      after: [6],
      topics: [
        t('Deploying Static Sites', 'Deployment', 60, 'Deploy a Vite app to GitHub Pages, Netlify or Vercel.', 'Deploy Movie Explorer with a custom subdomain or preview URL.', [
          r('GitHub Pages docs', 'https://docs.github.com/en/pages'),
          r('Vite: Deploying a Static Site', 'https://vite.dev/guide/static-deploy'),
        ]),
        t('CI with GitHub Actions', 'Git', 60, 'Run lint and tests automatically on every push.', 'Add a workflow that runs lint, tests and build on pull requests.', [
          r('GitHub Actions docs', 'https://docs.github.com/en/actions'),
        ]),
        t('Portfolio Project', 'React', 240, 'Plan, build and polish a showcase project with a clear README.', 'Ship a portfolio site that links to three of your best projects with write-ups.', [
          r('freeCodeCamp curriculum', 'https://www.freecodecamp.org/learn', 'course'),
        ]),
      ],
    },
  ],
);
