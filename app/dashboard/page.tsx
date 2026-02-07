'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { DashboardShell } from '@/components/dashboard-shell';
import { StatusIndicator } from '@/components/status-indicator';
import { VoiceOrb } from '@/components/voice-orb';
import { ChatPanel } from '@/components/chat-panel';
import { TaskManager } from '@/components/task-manager';
import { SettingsPanel } from '@/components/settings-panel';
import { ActivityHistory } from '@/components/activity-history';

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.replace('/login');
        return;
      }
      setUserName(data.session.user.user_metadata?.full_name ?? 'Commander');
    };

    getSession().catch(() => toast.error('Unable to load session.'));
  }, [router, supabase]);

  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/50">Welcome back</p>
          <h1 className="text-3xl font-semibold">{userName}</h1>
        </div>
        <div className="flex items-center gap-3">
          <StatusIndicator />
          <VoiceOrb />
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <ChatPanel />
        <div className="space-y-6">
          <TaskManager />
          <SettingsPanel />
        </div>
      </section>

      <ActivityHistory />
    </DashboardShell>
  );
}
