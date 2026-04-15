import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { CommandPalette } from '@/components/Layout/CommandPalette';

const CommandCenter = lazy(() => import('@/pages/CommandCenter'));
const DevOpsCenter = lazy(() => import('@/pages/DevOpsCenter'));
const SecurityCenter = lazy(() => import('@/pages/SecurityCenter'));
const CostCenter = lazy(() => import('@/pages/CostCenter'));
const MLInsights = lazy(() => import('@/pages/MLInsights'));

const PageLoader = () => (
  <div className="flex items-center justify-center h-[60vh]">
    <div className="spinner w-10 h-10" />
  </div>
);

function App() {
  return (
    <>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Navigate to="/command" replace />} />
            <Route path="/command" element={<CommandCenter />} />
            <Route path="/devops" element={<DevOpsCenter />} />
            <Route path="/security" element={<SecurityCenter />} />
            <Route path="/cost" element={<CostCenter />} />
            <Route path="/insights" element={<MLInsights />} />
          </Routes>
        </Suspense>
      </Layout>
      <CommandPalette />
    </>
  );
}

export default App;
