import { Badge } from '@/components/ui/badge';

export const StatusIndicator = () => (
  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
    System Online
    <Badge variant="secondary">Latency 120ms</Badge>
  </div>
);
