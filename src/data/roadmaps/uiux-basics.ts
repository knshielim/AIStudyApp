import { defineRoadmap, r, t } from './build';

const NNG = 'https://www.nngroup.com/articles';

export const uiuxBasics = defineRoadmap(
  {
    id: 'uiux-basics',
    title: 'UI/UX Design Basics',
    description:
      'Learn to design interfaces people love to use. Understand users, shape flows, and craft clean, accessible visuals in Figma.',
    icon: 'palette',
    color: '#f97316',
    category: 'Design',
  },
  [
    {
      title: 'Design Thinking & UX Foundations',
      description: 'What UX is, why it matters, and the principles behind usable products.',
      topics: [
        t('What Is UX Design?', 'UX', 45, 'Understand the difference between UX and UI and the design process.', 'Write a short critique of an app you use daily: what works and what frustrates you.', [
          r('Interaction Design Foundation: Literature', 'https://www.interaction-design.org/literature', 'article'),
        ]),
        t('Usability Heuristics', 'UX', 60, 'Learn Nielsen’s ten heuristics for evaluating interfaces.', 'Run a heuristic evaluation of a website and list the top five issues.', [
          r('NN/g: 10 Usability Heuristics', `${NNG}/ten-usability-heuristics/`, 'article'),
        ]),
        t('Laws of UX', 'UX', 45, 'Apply psychology principles like Hick’s law, Fitts’s law and Jakob’s law.', 'Find a real example of five UX laws in apps you use.', [
          r('Laws of UX', 'https://lawsofux.com/', 'article'),
        ]),
        t('Design Thinking Process', 'UX', 45, 'Empathise, define, ideate, prototype and test — and iterate.', 'Map a small problem in your life through each design-thinking phase.', [
          r('Interaction Design Foundation: Literature', 'https://www.interaction-design.org/literature', 'article'),
        ]),
      ],
    },
    {
      title: 'User Research',
      description: 'Learn who you are designing for and what they actually need.',
      topics: [
        t('User Interviews', 'UX Research', 60, 'Plan and run interviews that uncover real behaviours and pain points.', 'Interview three people about how they plan their study time.', [
          r('NN/g articles', `${NNG}/`, 'article'),
        ]),
        t('Personas & Empathy Maps', 'UX Research', 45, 'Synthesise research into personas that guide design decisions.', 'Create one persona and one empathy map from your interviews.', [
          r('NN/g articles', `${NNG}/`, 'article'),
        ]),
        t('Journey Mapping', 'UX Research', 45, 'Visualise the steps, feelings and pain points across an experience.', 'Map the journey of booking a doctor’s appointment online.', [
          r('NN/g articles', `${NNG}/`, 'article'),
        ]),
        t('Competitive Analysis', 'UX Research', 45, 'Learn from how similar products solve the same problem.', 'Compare onboarding in three to-do apps in a table.', [
          r('Interaction Design Foundation: Literature', 'https://www.interaction-design.org/literature', 'article'),
        ]),
      ],
    },
    {
      title: 'Information Architecture & Flows',
      description: 'Organise content and map how users move through your product.',
      topics: [
        t('Information Architecture', 'UX', 45, 'Structure and label content so users can find what they need.', 'Create a sitemap for a small recipe website.', [
          r('NN/g articles', `${NNG}/`, 'article'),
        ]),
        t('User Flows', 'UX', 45, 'Diagram the steps a user takes to complete a task.', 'Draw the sign-up and first-task flow for a habit tracker.', [
          r('Figma Resource Library', 'https://www.figma.com/resource-library/', 'article'),
        ]),
        t('Sketching & Wireframes', 'UX', 60, 'Explore ideas quickly with low-fidelity sketches and wireframes.', 'Sketch six variations of a home screen, then wireframe the best one.', [
          r('Figma Resource Library', 'https://www.figma.com/resource-library/', 'article'),
        ]),
      ],
    },
    {
      title: 'Visual Design Fundamentals',
      description: 'Make interfaces clear and attractive with layout, type and colour.',
      after: [0],
      topics: [
        t('Layout, Grids & Spacing', 'UI', 60, 'Use grids, alignment and a consistent spacing scale.', 'Redesign a cluttered screen using an 8-point spacing system.', [
          r('web.dev: Learn Design', 'https://web.dev/learn/design', 'course'),
        ]),
        t('Typography', 'UI', 60, 'Choose typefaces, build a type scale and set readable line lengths.', 'Define a type scale and apply it to an article page.', [
          r('Google Fonts Knowledge', 'https://fonts.google.com/knowledge', 'article'),
        ]),
        t('Colour Theory', 'UI', 60, 'Build palettes with purpose and ensure sufficient contrast.', 'Create a light and dark palette and check all text contrast ratios.', [
          r('Material Design 3', 'https://m3.material.io/'),
          r('WebAIM Contrast Checker', 'https://webaim.org/resources/contrastchecker/', 'interactive'),
        ]),
        t('Visual Hierarchy', 'UI', 45, 'Guide attention with size, weight, colour and whitespace.', 'Redesign a pricing table so the recommended plan stands out.', [
          r('Refactoring UI', 'https://www.refactoringui.com/', 'book'),
        ]),
      ],
    },
    {
      title: 'Figma Essentials',
      description: 'Turn ideas into high-fidelity designs with the industry-standard tool.',
      after: [2],
      topics: [
        t('Figma Basics', 'Figma', 60, 'Use frames, shapes, text and the layers panel.', 'Recreate a simple login screen pixel for pixel.', [
          r('Figma Help Center', 'https://help.figma.com/hc/en-us'),
        ]),
        t('Auto Layout', 'Figma', 60, 'Build responsive components that resize with their content.', 'Build a button and card that adapt to text length using auto layout.', [
          r('Figma Help Center', 'https://help.figma.com/hc/en-us'),
        ]),
        t('Components & Variants', 'Figma', 75, 'Create reusable components with variants for states and sizes.', 'Make a button component with primary/secondary and hover/disabled variants.', [
          r('Figma Resource Library', 'https://www.figma.com/resource-library/', 'article'),
        ]),
        t('Interactive Prototypes', 'Figma', 60, 'Link screens with interactions to simulate real flows.', 'Prototype your habit tracker sign-up flow end to end.', [
          r('Figma Help Center', 'https://help.figma.com/hc/en-us'),
        ]),
      ],
    },
    {
      title: 'Design Systems & Platforms',
      description: 'Design consistently at scale and follow platform conventions.',
      topics: [
        t('Design Systems', 'UI', 60, 'Learn tokens, components and documentation that keep products consistent.', 'Start a mini design system with colour, type and spacing tokens plus five components.', [
          r('Material Design 3', 'https://m3.material.io/'),
        ]),
        t('Material Design Guidelines', 'UI', 45, 'Follow Android and web conventions from Material 3.', 'Redesign a screen to follow Material 3 component guidelines.', [
          r('Material Design 3', 'https://m3.material.io/'),
        ]),
        t('Apple Human Interface Guidelines', 'UI', 45, 'Design native-feeling iOS experiences.', 'Adapt the same screen to follow iOS conventions and compare.', [
          r('Human Interface Guidelines', 'https://developer.apple.com/design/human-interface-guidelines', 'docs'),
        ]),
      ],
    },
    {
      title: 'Accessibility & Usability Testing',
      description: 'Make designs inclusive and validate them with real users.',
      after: [3],
      topics: [
        t('Accessible Design', 'Accessibility', 60, 'Design for contrast, focus states, touch targets and screen readers.', 'Audit your Figma designs against key WCAG criteria.', [
          r('W3C WAI: Accessibility Fundamentals', 'https://www.w3.org/WAI/fundamentals/', 'article'),
          r('WCAG overview', 'https://www.w3.org/WAI/standards-guidelines/wcag/'),
        ]),
        t('Usability Testing', 'UX Research', 75, 'Plan tasks, observe users and turn findings into improvements.', 'Run a five-person usability test on your prototype and list fixes.', [
          r('NN/g articles', `${NNG}/`, 'article'),
        ]),
        t('Iterating on Feedback', 'UX', 45, 'Prioritise issues by severity and redesign with evidence.', 'Ship version 2 of your prototype addressing the top three findings.', [
          r('NN/g: 10 Usability Heuristics', `${NNG}/ten-usability-heuristics/`, 'article'),
        ]),
      ],
    },
    {
      title: 'Portfolio & Case Studies',
      description: 'Show your process and land your first design role or freelance gig.',
      after: [4, 6],
      topics: [
        t('Writing a Case Study', 'UX', 90, 'Tell the story of a project: problem, process, decisions and outcomes.', 'Write a case study for your habit tracker project.', [
          r('Interaction Design Foundation: Literature', 'https://www.interaction-design.org/literature', 'article'),
        ]),
        t('Design Handoff', 'Figma', 45, 'Prepare specs and assets so developers can build your designs accurately.', 'Annotate a screen with spacing, states and exported assets for a developer.', [
          r('Figma Help Center', 'https://help.figma.com/hc/en-us'),
        ]),
        t('Capstone: Redesign Project', 'UX', 240, 'Research, design, prototype and test a redesign of a real app.', 'Redesign a local business’s website or app and publish the case study.', [
          r('Figma Resource Library', 'https://www.figma.com/resource-library/', 'article'),
        ]),
      ],
    },
  ],
);
