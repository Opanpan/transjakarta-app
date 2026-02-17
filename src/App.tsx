import { Suspense, lazy } from 'react';
import MainLayout from '@/shared/components/layout/MainLayout';
import Spinner from '@/shared/components/ui/Spinner';

const DashboardPage = lazy(
  () => import('@/features/dashboard/pages/DashboardPage'),
);

function App() {
  return (
    <MainLayout>
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <Spinner size="lg" />
          </div>
        }
      >
        <DashboardPage />
      </Suspense>
    </MainLayout>
  );
}

export default App;
