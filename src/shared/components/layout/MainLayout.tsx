import type { ReactNode } from 'react';
import Header from './Header';
import Container from './Container';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen">
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary-500/10 blur-[128px]" />
        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-cyan-500/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-700/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Header />
        <main className="py-8">
          <Container>{children}</Container>
        </main>
      </div>
    </div>
  );
}
