import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { LiquidGlassLabPage } from './pages/LiquidGlassLabPage';
import { ThoughtEntryPage } from './pages/ThoughtEntryPage';
import { ThoughtsPage } from './pages/ThoughtsPage';

export function App() {
  return (
    <Routes>
      <Route path="/lab/liquid-glass/" element={<LiquidGlassLabPage />} />
      <Route
        element={(
          <Shell>
            <Outlet />
          </Shell>
        )}
      >
        <Route path="/" element={<HomePage />} />
        <Route path="/experience/" element={<ExperiencePage />} />
        <Route path="/thoughts/" element={<ThoughtsPage />} />
        <Route path="/thoughts/:slug/" element={<ThoughtEntryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
