import { Suspense, lazy } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardPage } from '@/pages/DashboardPage';

/**
 * HashRouter (y no BrowserRouter) a propósito: en GitHub Pages, recargar la
 * página estando en una ruta interna con BrowserRouter devuelve 404.
 *
 * El panel principal se carga de entrada; el resto de las secciones se cargan
 * cuando se entra en ellas. Así la primera pantalla aparece antes, que es lo
 * que importa cuando se abre la app en la sala de clases.
 */
const LearnPage = lazy(() => import('@/pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const ModuleDetailPage = lazy(() =>
  import('@/pages/ModuleDetailPage').then((m) => ({ default: m.ModuleDetailPage })),
);
const CapsulePage = lazy(() =>
  import('@/pages/CapsulePage').then((m) => ({ default: m.CapsulePage })),
);
const FunctionalGroupsPage = lazy(() =>
  import('@/pages/FunctionalGroupsPage').then((m) => ({ default: m.FunctionalGroupsPage })),
);
const LabPage = lazy(() => import('@/pages/LabPage').then((m) => ({ default: m.LabPage })));
const MoleculeDetailPage = lazy(() =>
  import('@/pages/MoleculeDetailPage').then((m) => ({ default: m.MoleculeDetailPage })),
);
const BuilderPage = lazy(() =>
  import('@/pages/BuilderPage').then((m) => ({ default: m.BuilderPage })),
);
const ChallengePage = lazy(() =>
  import('@/pages/ChallengePage').then((m) => ({ default: m.ChallengePage })),
);
const QuizPage = lazy(() => import('@/pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const ProgressPage = lazy(() =>
  import('@/pages/ProgressPage').then((m) => ({ default: m.ProgressPage })),
);
const AssistantPage = lazy(() =>
  import('@/pages/AssistantPage').then((m) => ({ default: m.AssistantPage })),
);
const EverydayPage = lazy(() =>
  import('@/pages/EverydayPage').then((m) => ({ default: m.EverydayPage })),
);
const TeacherPage = lazy(() =>
  import('@/pages/TeacherPage').then((m) => ({ default: m.TeacherPage })),
);
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function Loading() {
  return (
    <p role="status" className="animate-pulse-soft py-12 text-center text-sm text-slate-400">
      Cargando…
    </p>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route
            path="*"
            element={
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="aprender" element={<LearnPage />} />
                  <Route path="aprender/:moduleId" element={<ModuleDetailPage />} />
                  <Route path="aprender/:moduleId/:capsuleId" element={<CapsulePage />} />
                  <Route path="grupos-funcionales" element={<FunctionalGroupsPage />} />
                  <Route path="laboratorio" element={<LabPage />} />
                  <Route path="laboratorio/:moleculeId" element={<MoleculeDetailPage />} />
                  <Route path="constructor" element={<BuilderPage />} />
                  <Route path="desafio" element={<ChallengePage />} />
                  <Route path="quiz" element={<QuizPage />} />
                  <Route path="progreso" element={<ProgressPage />} />
                  <Route path="asistente" element={<AssistantPage />} />
                  <Route path="vida-cotidiana" element={<EverydayPage />} />
                  <Route path="profesor" element={<TeacherPage />} />
                  <Route path="acerca" element={<AboutPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  );
}
