import { defineRoadmap, r, t } from './build';

export const backendNode = defineRoadmap(
  {
    id: 'backend-node',
    title: 'Backend Developer (Node.js)',
    description:
      'Learn to build reliable APIs and services with Node.js, from your first HTTP server to secure, tested, deployed backends.',
    icon: 'server',
    color: '#16a34a',
    category: 'Web Development',
  },
  [
    {
      title: 'Programming & Web Foundations',
      description: 'Get comfortable with JavaScript, the terminal, Git and how the web works.',
      topics: [
        t('Modern JavaScript Refresher', 'JavaScript', 120, 'Review functions, objects, modules and async/await — the backbone of Node code.', 'Write a script that reads a list of URLs and fetches them in parallel with Promise.all.', [
          r('javascript.info', 'https://javascript.info/', 'course'),
        ]),
        t('Command Line Basics', 'Linux', 60, 'Navigate the filesystem, run processes and use environment variables from a shell.', 'Write a shell one-liner that finds the 5 largest files in a project folder.', [
          r('The Linux command line for beginners (Ubuntu)', 'https://ubuntu.com/tutorials/command-line-for-beginners', 'article'),
        ]),
        t('Git Fundamentals', 'Git', 90, 'Track changes, branch and collaborate with pull requests.', 'Create a repo for this roadmap’s projects with a clean commit history.', [
          r('Pro Git book', 'https://git-scm.com/book/en/v2', 'book'),
        ]),
        t('How HTTP Works', 'APIs', 60, 'Understand requests, responses, methods, status codes and headers.', 'Use curl to inspect the headers and status codes of three real websites.', [
          r('MDN: HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP'),
        ]),
      ],
    },
    {
      title: 'Node.js Core',
      description: 'Understand the runtime: modules, the event loop, files and streams.',
      topics: [
        t('Node.js Introduction', 'Node.js', 60, 'Install Node, run scripts and understand what makes it different from the browser.', 'Build a CLI that greets the user with their OS username and Node version.', [
          r('Node.js Learn', 'https://nodejs.org/en/learn', 'course'),
        ]),
        t('Modules & npm', 'Node.js', 45, 'Use ES modules, install packages and manage scripts in package.json.', 'Publish-ready mini package: a slugify utility with an npm test script.', [
          r('npm Docs', 'https://docs.npmjs.com/'),
        ]),
        t('The Event Loop', 'Node.js', 60, 'Learn how Node handles concurrency with a single thread and non-blocking I/O.', 'Write experiments with setTimeout, setImmediate and promises and predict their order.', [
          r('javascript.info: Event loop', 'https://javascript.info/event-loop', 'article'),
        ]),
        t('File System & Streams', 'Node.js', 75, 'Read and write files and process large data efficiently with streams.', 'Build a CLI that counts lines in a huge log file using streams.', [
          r('Node.js API docs', 'https://nodejs.org/docs/latest/api/'),
        ]),
        t('Built-in HTTP Server', 'Node.js', 45, 'Create a raw HTTP server to see what frameworks abstract away.', 'Serve JSON and static files from a server using only node:http.', [
          r('Node.js Learn', 'https://nodejs.org/en/learn'),
        ]),
      ],
    },
    {
      title: 'Building APIs with Express',
      description: 'Design RESTful routes, middleware and validation.',
      topics: [
        t('Express Setup & Routing', 'Node.js', 60, 'Create an Express app with routes, params and query strings.', 'Build a /books API with list, get-by-id and search routes.', [
          r('Express: Installing', 'https://expressjs.com/en/starter/installing.html'),
          r('Express: Routing', 'https://expressjs.com/en/guide/routing.html'),
        ]),
        t('Middleware', 'Node.js', 45, 'Compose request logging, parsing, auth and error handling as middleware.', 'Add request logging and a central JSON error handler to your books API.', [
          r('Express: Using middleware', 'https://expressjs.com/en/guide/using-middleware.html'),
        ]),
        t('REST API Design', 'APIs', 60, 'Name resources, choose methods and status codes, and paginate consistently.', 'Write an API design doc for a to-do service before implementing it.', [
          r('MDN: HTTP request methods', 'https://developer.mozilla.org/en-US/docs/Web/HTTP'),
        ]),
        t('Input Validation', 'APIs', 45, 'Validate request bodies and params with a schema library such as Zod.', 'Reject invalid book payloads with clear 400 error messages.', [
          r('Zod docs', 'https://zod.dev/'),
        ]),
        t('API Documentation with OpenAPI', 'APIs', 60, 'Describe your API with OpenAPI so clients and tools can use it.', 'Write an OpenAPI spec for the books API and render it with Swagger UI.', [
          r('OpenAPI Specification', 'https://swagger.io/specification/'),
        ]),
      ],
    },
    {
      title: 'Databases',
      description: 'Persist data with SQL and NoSQL databases.',
      topics: [
        t('SQL Fundamentals', 'SQL', 120, 'Write SELECT, JOIN, GROUP BY and aggregate queries.', 'Complete SQLBolt and write 10 queries against a sample bookstore schema.', [
          r('SQLBolt', 'https://sqlbolt.com/', 'interactive'),
          r('PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html'),
        ]),
        t('Schema Design & Migrations', 'SQL', 90, 'Model tables, keys and relationships, and evolve schemas with migrations.', 'Design a users/books/reviews schema with foreign keys and a migration script.', [
          r('PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html'),
        ]),
        t('ORMs & Query Builders', 'SQL', 75, 'Use an ORM such as Prisma or Drizzle to query safely from Node.', 'Swap the in-memory store of your books API for PostgreSQL via an ORM.', [
          r('Prisma docs', 'https://www.prisma.io/docs'),
        ]),
        t('NoSQL with MongoDB', 'Databases', 75, 'Store documents and learn when a document model is a good fit.', 'Build a comments service that stores nested replies in MongoDB.', [
          r('MongoDB Manual', 'https://www.mongodb.com/docs/manual/'),
        ]),
        t('Caching with Redis', 'Databases', 60, 'Speed up reads and store sessions with an in-memory key-value store.', 'Cache the slowest endpoint of your API in Redis with a TTL.', [
          r('Redis docs', 'https://redis.io/docs/latest/'),
        ]),
      ],
    },
    {
      title: 'Authentication & Security',
      description: 'Protect users and data with solid auth and secure defaults.',
      topics: [
        t('Password Hashing & Sessions', 'Security', 60, 'Store passwords with bcrypt/argon2 and manage login sessions with cookies.', 'Add sign-up and login to your API with hashed passwords and session cookies.', [
          r('OWASP Password Storage Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html', 'article'),
        ]),
        t('JWT & Token Auth', 'Security', 60, 'Issue and verify JSON Web Tokens and understand their trade-offs.', 'Protect write routes with JWT auth and token expiry.', [
          r('Introduction to JWT', 'https://jwt.io/introduction', 'article'),
        ]),
        t('OWASP Top 10', 'Security', 90, 'Recognise and prevent the most common web vulnerabilities.', 'Audit your API for injection, broken access control and misconfiguration.', [
          r('OWASP Top Ten', 'https://owasp.org/www-project-top-ten/', 'article'),
        ]),
        t('CORS, Rate Limiting & Headers', 'Security', 45, 'Control cross-origin access, throttle abuse and set secure headers.', 'Add CORS rules, rate limiting and Helmet to your API.', [
          r('MDN: CORS', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS'),
        ]),
      ],
    },
    {
      title: 'Testing & TypeScript',
      description: 'Make your backend maintainable with types and automated tests.',
      after: [2],
      topics: [
        t('TypeScript on the Server', 'TypeScript', 90, 'Type request handlers, models and configuration in Node.', 'Convert your books API to TypeScript with strict mode.', [
          r('TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html'),
        ]),
        t('Unit Testing', 'Testing', 60, 'Test pure business logic quickly and in isolation.', 'Write unit tests for validation and pricing helpers with Vitest.', [
          r('Vitest guide', 'https://vitest.dev/guide/'),
        ]),
        t('Integration Testing APIs', 'Testing', 75, 'Spin up your app and assert on real HTTP responses and database state.', 'Write integration tests covering happy and error paths of every route.', [
          r('Node.js Learn: testing guides', 'https://nodejs.org/en/learn'),
        ]),
      ],
    },
    {
      title: 'Real-time & Advanced APIs',
      description: 'Go beyond request/response with real-time messaging, GraphQL and background jobs.',
      after: [3],
      topics: [
        t('WebSockets', 'Node.js', 75, 'Push live updates to clients over a persistent connection.', 'Build a small chat room with Socket.IO and online-user presence.', [
          r('MDN: WebSockets API', 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API'),
          r('Socket.IO docs', 'https://socket.io/docs/v4/'),
        ]),
        t('GraphQL Basics', 'APIs', 90, 'Define a schema, write resolvers and query exactly the data you need.', 'Expose your books data through a GraphQL endpoint alongside REST.', [
          r('Learn GraphQL', 'https://graphql.org/learn/', 'course'),
        ]),
        t('Background Jobs & Queues', 'Node.js', 60, 'Offload slow work like emails and image processing to a job queue.', 'Send a welcome email via a queue worker after sign-up.', [
          r('BullMQ docs', 'https://docs.bullmq.io/'),
        ]),
      ],
    },
    {
      title: 'Deployment & DevOps',
      description: 'Containerise, configure and ship your services to production.',
      after: [4],
      topics: [
        t('Environment Config & 12-Factor Apps', 'DevOps', 45, 'Keep config in the environment and design stateless processes.', 'Refactor your API so all secrets and URLs come from env vars.', [
          r('The Twelve-Factor App', 'https://12factor.net/', 'article'),
        ]),
        t('Docker for Node Apps', 'Docker', 90, 'Write a Dockerfile and run your API plus database with Compose.', 'Containerise the books API and Postgres with docker compose.', [
          r('Docker: Get started', 'https://docs.docker.com/get-started/'),
        ]),
        t('CI/CD Pipelines', 'DevOps', 60, 'Automatically test, build and deploy on every merge.', 'Add a GitHub Actions workflow that runs tests and builds the Docker image.', [
          r('GitHub Actions docs', 'https://docs.github.com/en/actions'),
        ]),
        t('Logging & Monitoring', 'DevOps', 60, 'Emit structured logs and track health, latency and errors.', 'Add structured logging and a /health endpoint, then chart response times.', [
          r('OpenTelemetry docs', 'https://opentelemetry.io/docs/'),
        ]),
        t('Capstone: Production API', 'Node.js', 240, 'Ship a complete, documented, tested API to a cloud host.', 'Deploy a bookmarks API with auth, Postgres, tests, OpenAPI docs and CI.', [
          r('Node.js Learn', 'https://nodejs.org/en/learn'),
        ]),
      ],
    },
  ],
);
