import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './styles/app.css';
import './styles/content.css';
import { LearningProvider } from './features/learning-store';
import { AppShell } from './layouts/AppShell';
import { catalogPromise } from './hooks/useData';
import { ErrorBox, Loading } from './components/ui';

const Home = lazy(() => import('./pages/Home'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseOverview = lazy(() => import('./pages/CourseOverview'));
const LessonPage = lazy(() => import('./pages/Lesson'));
const SearchPage = lazy(() => import('./pages/Search'));
const Interview = lazy(() => import('./pages/Interview'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const MyLearning = lazy(() => import('./pages/MyLearning'));
const Downloads = lazy(() => import('./pages/Downloads'));
const Glossary = lazy(() => import('./pages/Glossary'));
const PrintView = lazy(() => import('./pages/PrintView'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    catalogPromise().then(() => setReady(true)).catch((e: Error) => setError(e.message));
  }, []);
  if (error)
    return (
      <div className="boot">
        <ErrorBox message={`${error}. If you opened index.html directly from disk, run "npm run preview" instead.`} />
      </div>
    );
  if (!ready) return <div className="boot"><Loading label="Loading courses…" /></div>;
  return (
    <LearningProvider>
      <HashRouter>
        <Suspense fallback={<div className="boot"><Loading /></div>}>
          <Routes>
            <Route path="/print/:scope/:id" element={<PrintView />} />
            <Route element={<AppShell />}>
              <Route index element={<Suspense fallback={<Loading />}><Home /></Suspense>} />
              <Route path="courses" element={<Suspense fallback={<Loading />}><Courses /></Suspense>} />
              <Route path="course/:courseId" element={<Suspense fallback={<Loading />}><CourseOverview /></Suspense>} />
              <Route path="lesson/:lessonId" element={<Suspense fallback={<Loading />}><LessonPage /></Suspense>} />
              <Route path="search" element={<Suspense fallback={<Loading />}><SearchPage /></Suspense>} />
              <Route path="interview" element={<Suspense fallback={<Loading />}><Interview /></Suspense>} />
              <Route path="projects" element={<Suspense fallback={<Loading />}><Projects /></Suspense>} />
              <Route path="projects/:projectId" element={<Suspense fallback={<Loading />}><ProjectDetail /></Suspense>} />
              <Route path="my-learning" element={<Suspense fallback={<Loading />}><MyLearning /></Suspense>} />
              <Route path="downloads" element={<Suspense fallback={<Loading />}><Downloads /></Suspense>} />
              <Route path="glossary" element={<Suspense fallback={<Loading />}><Glossary /></Suspense>} />
              <Route path="*" element={<Suspense fallback={<Loading />}><NotFound /></Suspense>} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </LearningProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
