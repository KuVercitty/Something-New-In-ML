'use client';

import { useState } from 'react';

export const useAudioPlayback = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const play = async (text: string, voice?: string) => {
    if (!text) return;
    setIsPlaying(true);

    const response = await fetch('/api/voice/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voice })
    });

    if (!response.ok) {
      setIsPlaying(false);
      return;
    }

    const audioBlob = await response.blob();
    const audio = new Audio(URL.createObjectURL(audioBlob));
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
    await audio.play();
  };

  return { isPlaying, play };
};
