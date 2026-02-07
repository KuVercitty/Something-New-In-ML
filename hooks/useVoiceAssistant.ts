'use client';

import { useCallback } from 'react';
import { toast } from 'sonner';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useWakeWord } from '@/hooks/useWakeWord';

export const useVoiceAssistant = (wakeWord = 'hey jarvis') => {
  const { isListening, transcript, start, stop, setTranscript } = useSpeechRecognition();

  const handleWake = useCallback(() => {
    toast.success('Wake word detected.');
    setTranscript('');
  }, [setTranscript]);

  useWakeWord(transcript, wakeWord, handleWake);

  const toggleListening = () => {
    if (isListening) {
      stop();
    } else {
      start();
    }
  };

  return { isListening, transcript, toggleListening, start, stop, setTranscript };
};
