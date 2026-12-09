import { lazy } from 'react';
import { createHashRouter } from 'react-router-dom';
import { Layout } from './Layout';
import NotFound from './NotFound';

const Dashboard = lazy(() => import('@/features/dashboard/DashboardPage'));
const RoadmapList = lazy(() => import('@/features/roadmap/RoadmapListPage'));
const RoadmapDetail = lazy(() => import('@/features/roadmap/RoadmapDetailPage'));
const RoadmapBuilder = lazy(() => import('@/features/roadmap/RoadmapBuilderPage'));
const Courses = lazy(() => import('@/features/courses/CoursesPage'));
const CourseDetail = lazy(() => import('@/features/courses/CourseDetailPage'));
const Calendar = lazy(() => import('@/features/calendar/CalendarPage'));
const Progress = lazy(() => import('@/features/progress/ProgressPage'));
const Goals = lazy(() => import('@/features/goals/GoalsPage'));
const Assistant = lazy(() => import('@/features/assistant/AssistantPage'));
const Notes = lazy(() => import('@/features/notes/NotesPage'));
const Flashcards = lazy(() => import('@/features/flashcards/FlashcardsPage'));
const Deck = lazy(() => import('@/features/flashcards/DeckPage'));
const Review = lazy(() => import('@/features/flashcards/ReviewPage'));
const Focus = lazy(() => import('@/features/focus/FocusPage'));
const Interview = lazy(() => import('@/features/interview/InterviewPage'));
const Projects = lazy(() => import('@/features/projects/ProjectsPage'));
const Showcase = lazy(() => import('@/features/projects/ShowcasePage'));
const Journal = lazy(() => import('@/features/journal/JournalPage'));
const Achievements = lazy(() => import('@/features/achievements/AchievementsPage'));
const Settings = lazy(() => import('@/features/settings/SettingsPage'));
const Design = lazy(() => import('@/features/design/DesignPage'));

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'roadmap', element: <RoadmapList /> },
      { path: 'roadmap/new', element: <RoadmapBuilder /> },
      { path: 'roadmap/:id', element: <RoadmapDetail /> },
      { path: 'roadmap/:id/edit', element: <RoadmapBuilder /> },
      { path: 'courses', element: <Courses /> },
      { path: 'courses/:id', element: <CourseDetail /> },
      { path: 'calendar', element: <Calendar /> },
      { path: 'progress', element: <Progress /> },
      { path: 'goals', element: <Goals /> },
      { path: 'assistant', element: <Assistant /> },
      { path: 'notes', element: <Notes /> },
      { path: 'flashcards', element: <Flashcards /> },
      { path: 'flashcards/:deckId', element: <Deck /> },
      { path: 'review/:deckId?', element: <Review /> },
      { path: 'focus', element: <Focus /> },
      { path: 'interview', element: <Interview /> },
      { path: 'projects', element: <Projects /> },
      { path: 'journal', element: <Journal /> },
      { path: 'achievements', element: <Achievements /> },
      { path: 'settings', element: <Settings /> },
      { path: 'design', element: <Design /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  // Showcase is a shareable, chrome-less page.
  { path: '/showcase', element: <Showcase /> },
], {
  future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true, v7_skipActionErrorRevalidation: true },
});
