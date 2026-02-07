'use client';

import { motion } from 'framer-motion';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';

export const VoiceOrb = () => {
  const { isListening, toggleListening } = useVoiceAssistant();

  return (
    <button
      onClick={toggleListening}
      className="relative flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-white/5"
    >
      <motion.div
        animate={{
          scale: isListening ? [1, 1.2, 1] : 1,
          opacity: isListening ? [0.6, 1, 0.6] : 0.6
        }}
        transition={{
          duration: 1.6,
          repeat: isListening ? Infinity : 0
        }}
        className="absolute h-12 w-12 rounded-full bg-primary/30 blur-xl"
      />
      <div className="h-4 w-4 rounded-full bg-primary shadow-glow" />
    </button>
  );
};
