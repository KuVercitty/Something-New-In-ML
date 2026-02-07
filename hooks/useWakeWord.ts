'use client';

import { useEffect } from 'react';

export const useWakeWord = (
  transcript: string,
  wakeWord: string,
  onWake: () => void
) => {
  useEffect(() => {
    if (!transcript || !wakeWord) return;
    if (transcript.toLowerCase().includes(wakeWord.toLowerCase())) {
      onWake();
    }
  }, [transcript, wakeWord, onWake]);
};
