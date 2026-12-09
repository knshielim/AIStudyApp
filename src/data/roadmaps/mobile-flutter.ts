import { defineRoadmap, r, t } from './build';

const FL = 'https://docs.flutter.dev';

export const mobileFlutter = defineRoadmap(
  {
    id: 'mobile-flutter',
    title: 'Mobile Developer (Flutter)',
    description:
      'Build beautiful apps for Android and iOS from a single codebase. Start with Dart, then craft UIs, manage state and ship to the stores.',
    icon: 'smartphone',
    color: '#0ea5e9',
    category: 'Mobile Development',
  },
  [
    {
      title: 'Dart Fundamentals',
      description: 'Learn the language behind Flutter: types, functions, classes and null safety.',
      topics: [
        t('Dart Syntax & Types', 'Dart', 90, 'Write variables, control flow and functions with Dart’s sound type system.', 'Write a Dart console program that converts temperatures and validates input.', [
          r('Dart language tour', 'https://dart.dev/language'),
          r('DartPad', 'https://dartpad.dev/', 'interactive'),
        ]),
        t('Null Safety', 'Dart', 45, 'Use nullable types, the ! and ?? operators and late variables correctly.', 'Refactor a small program so it compiles with zero nullable warnings.', [
          r('Dart: Sound null safety', 'https://dart.dev/null-safety'),
        ]),
        t('Classes & Mixins', 'Dart', 75, 'Model data with classes, constructors, inheritance and mixins.', 'Model a bank account hierarchy with a mixin for interest calculation.', [
          r('Dart language tour', 'https://dart.dev/language'),
        ]),
        t('Collections', 'Dart', 45, 'Work with List, Map and Set and transform them with higher-order methods.', 'Group a list of expenses by category and compute totals.', [
          r('Dart: Collections', 'https://dart.dev/language/collections'),
        ]),
        t('Async Dart: Futures & Streams', 'Dart', 75, 'Handle asynchronous work with async/await, Futures and Streams.', 'Simulate a download that reports progress via a Stream.', [
          r('Dart: Asynchronous programming', 'https://dart.dev/libraries/async/async-await', 'article'),
        ]),
      ],
    },
    {
      title: 'Flutter Basics',
      description: 'Set up your tools and learn how widgets compose into an app.',
      topics: [
        t('Install Flutter & Tooling', 'Flutter', 60, 'Install the SDK, set up an editor and run your first app on an emulator.', 'Run the counter app on an emulator and a real device.', [
          r('Flutter: Get started', `${FL}/get-started/install`),
        ]),
        t('Widgets 101', 'Flutter', 60, 'Understand that everything is a widget and how the widget tree renders.', 'Build a static business card screen from basic widgets.', [
          r('Flutter: Building user interfaces', `${FL}/ui`),
          r('Widget catalog', `${FL}/ui/widgets`),
        ]),
        t('Stateless vs Stateful Widgets', 'Flutter', 60, 'Know when a widget needs mutable state and how setState triggers rebuilds.', 'Build a tap counter and a toggleable favourite icon.', [
          r('Flutter: Adding interactivity', `${FL}/ui/interactivity`),
        ]),
        t('Hot Reload & DevTools', 'Flutter', 30, 'Iterate quickly with hot reload and inspect layouts with DevTools.', 'Use the widget inspector to debug a misaligned row.', [
          r('Flutter DevTools', `${FL}/tools/devtools`),
        ]),
      ],
    },
    {
      title: 'Layouts & UI',
      description: 'Compose responsive, polished interfaces with Material and Cupertino widgets.',
      topics: [
        t('Rows, Columns & Stacks', 'Flutter', 75, 'Arrange widgets with Row, Column, Stack, Expanded and padding.', 'Recreate a product detail screen from a design screenshot.', [
          r('Flutter: Layouts', `${FL}/ui/layout`),
        ]),
        t('Lists & Grids', 'Flutter', 60, 'Render long, scrollable content efficiently with ListView and GridView builders.', 'Build a contacts list with section headers and a photo grid tab.', [
          r('Flutter Cookbook', `${FL}/cookbook`),
        ]),
        t('Material 3 Theming', 'UI', 60, 'Apply consistent colours, typography and dark mode with ThemeData.', 'Add a seeded Material 3 colour scheme and dark mode to your app.', [
          r('Material Design 3', 'https://m3.material.io/'),
        ]),
        t('Forms & Input', 'Flutter', 60, 'Collect and validate user input with Form and TextFormField.', 'Build a validated registration form with password visibility toggle.', [
          r('Flutter Cookbook', `${FL}/cookbook`),
        ]),
        t('Responsive & Adaptive Layouts', 'Flutter', 60, 'Adapt layouts to phones, tablets and orientation with MediaQuery and LayoutBuilder.', 'Make a list/detail app that shows two panes on tablets.', [
          r('Flutter: Adaptive & responsive design', `${FL}/ui/adaptive-responsive`),
        ]),
      ],
    },
    {
      title: 'Navigation & State Management',
      description: 'Move between screens and manage app state as your app grows.',
      topics: [
        t('Navigation & Routing', 'Flutter', 60, 'Push and pop routes, pass arguments and use declarative routing with go_router.', 'Add a detail screen and deep link to your contacts app.', [
          r('Flutter: Navigation and routing', `${FL}/ui/navigation`),
        ]),
        t('State Management Concepts', 'Flutter', 60, 'Learn ephemeral vs app state and lift state with InheritedWidget-based solutions.', 'Share a shopping cart between two screens.', [
          r('Flutter: State management intro', `${FL}/data-and-backend/state-mgmt/intro`),
        ]),
        t('Provider or Riverpod', 'Flutter', 90, 'Use a popular state library to manage and test app state cleanly.', 'Refactor your cart to Riverpod with a computed total.', [
          r('Riverpod docs', 'https://riverpod.dev/'),
        ]),
        t('App Architecture', 'Flutter', 60, 'Separate UI, view models and data layers for maintainable apps.', 'Restructure a project into ui/, domain/ and data/ layers.', [
          r('Flutter: App architecture guide', `${FL}/app-architecture`),
        ]),
      ],
    },
    {
      title: 'Data & Networking',
      description: 'Talk to APIs, parse JSON and store data on device.',
      topics: [
        t('HTTP Requests', 'Flutter', 60, 'Fetch data from REST APIs with the http package and handle errors.', 'Build a weather app that fetches the forecast for a typed city.', [
          r('Flutter: Networking', `${FL}/data-and-backend/networking`),
        ]),
        t('JSON Serialization', 'Dart', 45, 'Convert JSON to typed model classes manually or with code generation.', 'Write fromJson/toJson for a nested API response.', [
          r('Flutter: JSON and serialization', `${FL}/data-and-backend/serialization/json`),
        ]),
        t('Local Persistence', 'Flutter', 60, 'Persist settings and data with shared_preferences and SQLite.', 'Save favourite cities offline and restore them on launch.', [
          r('Flutter Cookbook', `${FL}/cookbook`),
        ]),
        t('Firebase Integration', 'Flutter', 90, 'Add authentication and a cloud database with Firebase.', 'Add email sign-in and sync notes to Cloud Firestore.', [
          r('Firebase: Add Firebase to Flutter', 'https://firebase.google.com/docs/flutter/setup'),
        ]),
      ],
    },
    {
      title: 'Animations & Polish',
      description: 'Delight users with motion and native platform touches.',
      after: [2],
      topics: [
        t('Implicit Animations', 'Flutter', 45, 'Animate changes easily with AnimatedContainer, AnimatedOpacity and friends.', 'Animate an expanding card when tapped.', [
          r('Flutter: Animations', `${FL}/ui/animations`),
        ]),
        t('Explicit Animations & Hero', 'Flutter', 75, 'Control motion with AnimationController and share elements across routes.', 'Add a Hero transition from a grid thumbnail to a detail page.', [
          r('Flutter: Animations', `${FL}/ui/animations`),
        ]),
        t('Packages & Plugins', 'Flutter', 45, 'Find, evaluate and use packages from pub.dev, including platform plugins.', 'Add camera or image_picker to let users set a profile photo.', [
          r('pub.dev', 'https://pub.dev/'),
        ]),
      ],
    },
    {
      title: 'Testing & Performance',
      description: 'Ship confidently with automated tests and smooth frame rates.',
      after: [3],
      topics: [
        t('Unit & Widget Tests', 'Testing', 75, 'Test logic and individual widgets quickly without a device.', 'Write widget tests for your login form validation.', [
          r('Flutter: Testing overview', `${FL}/testing/overview`),
        ]),
        t('Integration Tests', 'Testing', 60, 'Drive the full app on a device to test real user flows.', 'Write an integration test for adding an item to the cart.', [
          r('Flutter: Testing overview', `${FL}/testing/overview`),
        ]),
        t('Performance Profiling', 'Flutter', 60, 'Find jank and expensive rebuilds with DevTools and const widgets.', 'Profile a long list and remove unnecessary rebuilds.', [
          r('Flutter: Performance', `${FL}/perf`),
        ]),
      ],
    },
    {
      title: 'Release & Ship',
      description: 'Prepare, sign and publish your app to Google Play and the App Store.',
      after: [4],
      topics: [
        t('Android Release Build', 'Flutter', 60, 'Configure app icons, signing keys and build an app bundle.', 'Produce a signed release AAB of your weather app.', [
          r('Flutter: Build and release an Android app', `${FL}/deployment/android`),
        ]),
        t('iOS Release Build', 'Flutter', 60, 'Configure Xcode signing and upload a build to TestFlight.', 'Walk through the iOS release checklist for your app.', [
          r('Flutter: Build and release an iOS app', `${FL}/deployment/ios`),
        ]),
        t('Capstone App', 'Flutter', 240, 'Design, build and publish a complete app with auth, data and tests.', 'Ship a habit tracker with Firebase sync, animations and tests.', [
          r('Flutter Cookbook', `${FL}/cookbook`),
        ]),
      ],
    },
  ],
);
