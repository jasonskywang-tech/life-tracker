import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';

const StatsPage = lazy(() => import('./pages/StatsPage'));

function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <span className="text-[20px] text-text-secondary">加载中...</span>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/stats"
          element={
            <Suspense fallback={<Loading />}>
              <StatsPage />
            </Suspense>
          }
        />
        <Route path="/history" element={<HistoryPage />} />
      </Route>
    </Routes>
  );
}
