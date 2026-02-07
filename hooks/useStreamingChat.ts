'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import type { ChatMessage } from '@/types';

const decodeSSE = (chunk: string) => {
  return chunk
    .split('\n')
    .filter((line) => line.startsWith('data: '))
    .map((line) => line.replace('data: ', ''));
};

export const useStreamingChat = () => {
  const supabase = createSupabaseBrowserClient();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Jarvis online. Ready to assist.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [userProfile, setUserProfile] = useState<{ name?: string; preferences?: Record<string, string> }>({});
  const [memory, setMemory] = useState<string[]>([]);

  const quickActions = useMemo(
    () => [
      { label: 'Summarize', prompt: 'Summarize the latest project updates.' },
      { label: 'Email', prompt: 'Draft a follow-up email to the design team.' },
      { label: 'Reminder', prompt: 'Set a reminder for tomorrow at 9 AM.' }
    ],
    []
  );

  useEffect(() => {
    const loadProfile = async () => {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user.id;
      if (!userId) return;

      const { data: prefs } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .single();

      setUserProfile({
        name: data.session?.user.user_metadata?.full_name,
        preferences: {
          language: prefs?.language ?? 'English',
          voice: prefs?.voice ?? 'alloy',
          wakeWord: prefs?.wake_word ?? 'Hey Jarvis'
        }
      });

      const { data: memoryData } = await supabase
        .from('conversation_memory')
        .select('summary')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5);

      setMemory(memoryData?.map((item) => item.summary) ?? []);
    };

    loadProfile().catch(() => toast.error('Unable to load profile.'));
  }, [supabase]);

  const sendMessage = useCallback(async () => {
    if (!input.trim()) return;
    const userMessage = { role: 'user' as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsStreaming(true);

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [...messages, userMessage],
        userProfile,
        memory
      })
    });

    if (!response.ok || !response.body) {
      toast.error('Unable to reach Jarvis servers.');
      setIsStreaming(false);
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let assistantMessage = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      const payloads = decodeSSE(chunk);

      payloads.forEach((payload) => {
        if (payload === '[DONE]') return;
        try {
          const json = JSON.parse(payload);
          const token = json.choices?.[0]?.delta?.content ?? '';
          assistantMessage += token;
        } catch (error) {
          console.error(error);
        }
      });

      setMessages((prev) => {
        const updated = [...prev];
        const existing = updated[updated.length - 1];
        if (existing?.role === 'assistant') {
          updated[updated.length - 1] = {
            ...existing,
            content: assistantMessage
          };
        } else {
          updated.push({ role: 'assistant', content: assistantMessage });
        }
        return updated;
      });
    }

    setIsStreaming(false);
  }, [input, memory, messages, userProfile]);

  return {
    messages,
    input,
    setInput,
    sendMessage,
    isStreaming,
    quickActions
  };
};
