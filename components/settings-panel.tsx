'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const SettingsPanel = () => {
  const supabase = createSupabaseBrowserClient();
  const [language, setLanguage] = useState('English');
  const [voice, setVoice] = useState('alloy');
  const [wakeWord, setWakeWord] = useState('Hey Jarvis');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) {
      toast.error('Please sign in again.');
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from('user_preferences')
      .upsert({
        user_id: userId,
        language,
        voice,
        wake_word: wakeWord
      });

    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success('Preferences saved.');
  };

  return (
    <Card className="glass-panel space-y-4 p-6">
      <div>
        <h3 className="text-lg font-semibold">User Settings</h3>
        <p className="text-xs text-white/50">Personalize Jarvis responses.</p>
      </div>
      <div className="space-y-3">
        <Input
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          placeholder="Language"
        />
        <Input
          value={voice}
          onChange={(event) => setVoice(event.target.value)}
          placeholder="Voice (alloy, nova, shimmer...)"
        />
        <Input
          value={wakeWord}
          onChange={(event) => setWakeWord(event.target.value)}
          placeholder="Wake word"
        />
      </div>
      <Button onClick={handleSave} disabled={saving}>
        {saving ? 'Saving...' : 'Save preferences'}
      </Button>
    </Card>
  );
};
