import { defineRoadmap, r, t } from './build';

const KT = 'https://kotlinlang.org/docs';
const AD = 'https://developer.android.com';

export const androidKotlin = defineRoadmap(
  {
    id: 'android-kotlin',
    title: 'Android Developer (Kotlin)',
    description:
      'Learn modern Android development with Kotlin and Jetpack Compose, the way Google recommends building apps today.',
    icon: 'smartphone',
    color: '#22c55e',
    category: 'Mobile Development',
  },
  [
    {
      title: 'Kotlin Basics',
      description: 'Get fluent in Kotlin syntax, null safety and functions.',
      topics: [
        t('Kotlin Syntax', 'Kotlin', 75, 'Write variables, conditionals, loops and functions in idiomatic Kotlin.', 'Solve five small exercises in the Kotlin Playground.', [
          r('Kotlin: Basic syntax', `${KT}/basic-syntax.html`),
          r('Kotlin Playground', 'https://play.kotlinlang.org/', 'interactive'),
        ]),
        t('Null Safety', 'Kotlin', 45, 'Avoid NullPointerExceptions with nullable types, safe calls and the Elvis operator.', 'Parse user input safely into numbers without crashing.', [
          r('Kotlin: Null safety', `${KT}/null-safety.html`),
        ]),
        t('Lambdas & Higher-Order Functions', 'Kotlin', 60, 'Pass functions as values and use lambdas idiomatically.', 'Write a retry(times) { } helper that takes a lambda.', [
          r('Kotlin: Lambdas', `${KT}/lambdas.html`),
        ]),
        t('Collections', 'Kotlin', 60, 'Transform lists, sets and maps with map, filter, groupBy and fold.', 'Analyse a list of transactions to find top spending categories.', [
          r('Kotlin: Collections overview', `${KT}/collections-overview.html`),
        ]),
      ],
    },
    {
      title: 'Kotlin OOP & Coroutines',
      description: 'Model data with classes and handle asynchronous work with coroutines.',
      topics: [
        t('Classes & Data Classes', 'Kotlin', 60, 'Use classes, data classes, sealed classes and objects to model your domain.', 'Model a UI state with a sealed class of Loading, Success and Error.', [
          r('Kotlin: Classes', `${KT}/classes.html`),
          r('Kotlin: Data classes', `${KT}/data-classes.html`),
        ]),
        t('Interfaces & Generics', 'Kotlin', 45, 'Define contracts with interfaces and write reusable generic code.', 'Write a generic Repository<T> interface with an in-memory implementation.', [
          r('Kotlin docs', `${KT}/home.html`),
        ]),
        t('Coroutines', 'Kotlin', 90, 'Run asynchronous code with suspend functions, scopes and structured concurrency.', 'Fetch two fake network calls concurrently with async and combine results.', [
          r('Kotlin: Coroutines', `${KT}/coroutines-overview.html`),
        ]),
        t('Flow', 'Kotlin', 60, 'Model streams of values with cold Flows and StateFlow.', 'Emit a ticking timer with Flow and collect it with operators.', [
          r('Kotlin: Asynchronous Flow', `${KT}/flow.html`),
        ]),
      ],
    },
    {
      title: 'Android Studio & App Basics',
      description: 'Set up your tools and understand how an Android app is put together.',
      topics: [
        t('Android Studio Setup', 'Android', 45, 'Install Android Studio, create a project and run it on an emulator.', 'Create a Hello Android app and run it on an emulator and phone.', [
          r('Android Studio', `${AD}/studio`),
        ]),
        t('Android Basics with Compose Course', 'Android', 180, 'Follow Google’s free beginner course to learn app fundamentals.', 'Complete the first unit and build the birthday card app.', [
          r('Android Basics with Compose', `${AD}/courses`, 'course'),
        ]),
        t('Activity Lifecycle', 'Android', 45, 'Understand how activities are created, paused and destroyed.', 'Log every lifecycle callback and observe them while rotating the device.', [
          r('Activity lifecycle', `${AD}/guide/components/activities/activity-lifecycle`),
        ]),
        t('Resources & Manifest', 'Android', 30, 'Manage strings, images and permissions through resources and the manifest.', 'Localise your app into a second language using string resources.', [
          r('App resources overview', `${AD}/guide/topics/resources/providing-resources`),
        ]),
      ],
    },
    {
      title: 'Jetpack Compose UI',
      description: 'Build declarative UIs with composables, state and Material 3.',
      topics: [
        t('Composables & Layouts', 'Android', 75, 'Build UIs with Column, Row, Box and modifiers.', 'Recreate a profile screen with an avatar, stats row and bio.', [
          r('Jetpack Compose', `${AD}/jetpack/compose`),
          r('Compose layout basics', `${AD}/develop/ui/compose/layouts/basics`),
        ]),
        t('State in Compose', 'Android', 75, 'Use remember, mutableStateOf and state hoisting to drive recomposition.', 'Build a tip calculator with hoisted state and live updates.', [
          r('State and Jetpack Compose', `${AD}/develop/ui/compose/state`),
        ]),
        t('Lists with LazyColumn', 'Android', 45, 'Display long scrollable lists efficiently.', 'Show a scrollable list of courses with images and click handling.', [
          r('Compose: Lists and grids', `${AD}/develop/ui/compose/lists`),
        ]),
        t('Material 3 Theming', 'UI', 45, 'Apply colour schemes, typography and dynamic colour.', 'Add dynamic colour and dark theme support to your app.', [
          r('Material Design 3', 'https://m3.material.io/'),
        ]),
        t('Navigation in Compose', 'Android', 60, 'Navigate between screens and pass arguments with Navigation Compose.', 'Add list and detail screens with a back stack.', [
          r('Navigation', `${AD}/guide/navigation`),
        ]),
      ],
    },
    {
      title: 'Architecture & Data',
      description: 'Structure apps with ViewModels, repositories and local storage.',
      topics: [
        t('App Architecture Guide', 'Android', 60, 'Learn the recommended UI, domain and data layers.', 'Diagram the layers of an app you want to build.', [
          r('Guide to app architecture', `${AD}/topic/architecture`, 'article'),
        ]),
        t('ViewModel & UI State', 'Android', 60, 'Survive configuration changes and expose state with StateFlow.', 'Move your tip calculator logic into a ViewModel.', [
          r('ViewModel overview', `${AD}/topic/libraries/architecture/viewmodel`),
        ]),
        t('Room Database', 'Android', 90, 'Persist structured data locally with Room and observe it as a Flow.', 'Build a notes app that stores notes in Room.', [
          r('Save data with Room', `${AD}/training/data-storage/room`),
        ]),
        t('Networking with Retrofit', 'Android', 75, 'Call REST APIs and parse JSON with Retrofit and kotlinx.serialization.', 'Build a news reader that fetches headlines from a public API.', [
          r('Retrofit', 'https://square.github.io/retrofit/'),
        ]),
        t('Dependency Injection with Hilt', 'Android', 60, 'Provide dependencies cleanly and make code testable.', 'Inject your repository into ViewModels with Hilt.', [
          r('Dependency injection with Hilt', `${AD}/training/dependency-injection/hilt-android`),
        ]),
      ],
    },
    {
      title: 'Background Work & Platform',
      description: 'Use the platform: background tasks, notifications and permissions.',
      after: [3],
      topics: [
        t('WorkManager', 'Android', 60, 'Schedule reliable background work that survives restarts.', 'Schedule a daily reminder sync with WorkManager.', [
          r('WorkManager', `${AD}/topic/libraries/architecture/workmanager`),
        ]),
        t('Notifications', 'Android', 45, 'Create notification channels and show actionable notifications.', 'Notify the user when a background download completes.', [
          r('Notifications overview', `${AD}/develop/ui/views/notifications`),
        ]),
        t('Runtime Permissions', 'Android', 45, 'Request permissions at the right time and handle denial gracefully.', 'Request camera permission before opening a photo picker.', [
          r('Request runtime permissions', `${AD}/training/permissions/requesting`),
        ]),
      ],
    },
    {
      title: 'Testing',
      description: 'Verify logic and UI with automated tests.',
      after: [4],
      topics: [
        t('Unit Tests', 'Testing', 60, 'Test ViewModels and repositories with JUnit and fakes.', 'Write unit tests for your notes ViewModel.', [
          r('Test apps on Android', `${AD}/training/testing`),
        ]),
        t('Compose UI Tests', 'Testing', 60, 'Find and assert on composables with semantics-based tests.', 'Test that adding a note shows it in the list.', [
          r('Testing your Compose layout', `${AD}/develop/ui/compose/testing`),
        ]),
        t('Debugging & Profiling', 'Android', 45, 'Use Logcat, the debugger and profilers to find issues.', 'Track down a memory leak with the Memory Profiler.', [
          r('Android Studio', `${AD}/studio`),
        ]),
      ],
    },
    {
      title: 'Publish Your App',
      description: 'Prepare a release build and share it on Google Play.',
      topics: [
        t('Release Builds & Signing', 'Android', 60, 'Configure R8, app signing and build an Android App Bundle.', 'Generate a signed release bundle for your notes app.', [
          r('Publish your app', `${AD}/studio/publish`),
        ]),
        t('Google Play Console', 'Android', 60, 'Create a store listing and roll out via internal testing tracks.', 'Upload your app to an internal testing track.', [
          r('Play Console Help', 'https://support.google.com/googleplay/android-developer/', 'docs'),
        ]),
        t('Capstone App', 'Android', 240, 'Build and polish a full app with Compose, Room, networking and tests.', 'Ship a reading-list app with offline cache, search and widget tests.', [
          r('Android Developers courses', `${AD}/courses`, 'course'),
        ]),
      ],
    },
  ],
);
