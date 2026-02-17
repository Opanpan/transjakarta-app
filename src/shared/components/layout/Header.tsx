import { Bus } from 'lucide-react';
import Container from './Container';

export default function Header() {
  return (
    <header className="glass-strong sticky top-0 z-50">
      <Container className="flex h-16 items-center gap-3">
        <div className="flex items-center justify-center rounded-xl bg-primary-500/20 p-2">
          <Bus className="h-6 w-6 text-primary-400" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">
            TransJakarta
          </h1>
          <p className="text-xs text-slate-400">Dashboard Monitor</p>
        </div>
      </Container>
    </header>
  );
}
