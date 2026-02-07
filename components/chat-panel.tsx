'use client';

import { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { SendHorizonal } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useStreamingChat } from '@/hooks/useStreamingChat';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { useAudioPlayback } from '@/hooks/useAudioPlayback';

export const ChatPanel = () => {
  const {
    messages,
    input,
    setInput,
    sendMessage,
    isStreaming,
    quickActions
  } = useStreamingChat();
  const { isListening, transcript, toggleListening, setTranscript } = useVoiceAssistant();
  const { play, isPlaying } = useAudioPlayback();
  const endRef = useRef<HTMLDivElement>(null);
  const lastAssistantMessage = useMemo(
    () => [...messages].reverse().find((message) => message.role === 'assistant')?.content ?? '',
    [messages]
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (!transcript) return;
    setInput(transcript);
  }, [setInput, transcript]);

  return (
    <Card className="glass-panel flex h-[520px] flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Command Chat</h2>
          <p className="text-xs text-white/50">Streaming responses with memory.</p>
        </div>
        <div className="flex gap-2">
          {quickActions.map((action) => (
            <Button
              key={action.label}
              variant="ghost"
              className="text-xs"
              onClick={() => setInput(action.prompt)}
            >
              {action.label}
            </Button>
          ))}
          <Button variant="ghost" className="text-xs" onClick={toggleListening}>
            {isListening ? 'Stop voice' : 'Voice mode'}
          </Button>
          <Button
            variant="ghost"
            className="text-xs"
            onClick={() => play(lastAssistantMessage)}
            disabled={!lastAssistantMessage || isPlaying}
          >
            {isPlaying ? 'Speaking...' : 'Play reply'}
          </Button>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        {messages.map((message, index) => (
          <motion.div
            key={`${message.role}-${index}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl px-4 py-3 text-sm ${
              message.role === 'assistant'
                ? 'bg-white/10 text-white'
                : 'bg-primary/20 text-primary'
            }`}
          >
            <p className="whitespace-pre-wrap">{message.content}</p>
          </motion.div>
        ))}
        {isStreaming && (
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
            <span className="inline-flex gap-1">
              <span className="animate-bounce">.</span>
              <span className="animate-bounce [animation-delay:150ms]">.</span>
              <span className="animate-bounce [animation-delay:300ms]">.</span>
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-3">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask Jarvis to schedule, summarize, or strategize..."
          rows={2}
        />
        <Button onClick={sendMessage} disabled={!input.trim() || isStreaming}>
          <SendHorizonal className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};
