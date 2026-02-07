import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

export const DashboardShell = ({ children }: { children: ReactNode }) => (
  <main className="min-h-screen bg-background px-6 py-10 lg:px-12">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(94,245,255,0.15),transparent_50%)]" />
    <div className="absolute inset-0 -z-20 futuristic-grid opacity-40" />
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <div className="flex items-center gap-3">
        <Badge>JARVIS CORE</Badge>
        <span className="text-xs text-white/50">
          Neural command center · v0.9.1
        </span>
      </div>
      {children}
    </div>
  </main>
);
