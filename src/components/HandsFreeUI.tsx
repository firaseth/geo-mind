/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mic, StopCircle, Volume2, VolumeX } from 'lucide-react';

interface HandsFreeUIProps {
  isListening: boolean;
  toggleListening: () => void;
  isSpeaking: boolean;
  onCancelSpeech: () => void;
}

export const HandsFreeUI: React.FC<HandsFreeUIProps> = ({
  isListening,
  toggleListening,
  isSpeaking,
  onCancelSpeech
}) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-black p-12 space-y-16">
      {/* Visualizer Placeholder / Animation */}
      <div className="relative flex items-center justify-center">
        <motion.div 
          animate={isListening || isSpeaking ? { 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute w-64 h-64 rounded-full border border-editorial-gold/20"
        />
        <motion.div 
          animate={isListening || isSpeaking ? { 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1]
          } : {}}
          transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
          className="absolute w-80 h-80 rounded-full border border-editorial-gold/10"
        />
        
        <button
          onClick={toggleListening}
          className={`relative w-48 h-48 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-700 shadow-[0_0_50px_rgba(212,175,55,0.1)] ${
            isListening 
              ? 'border-red-500 bg-red-500/10 scale-110' 
              : 'border-editorial-gold bg-editorial-gold/5 hover:bg-editorial-gold/10'
          }`}
        >
          {isListening ? (
            <StopCircle className="w-20 h-20 text-red-500" />
          ) : (
            <Mic className="w-20 h-20 text-editorial-gold" />
          )}
          <span className={`absolute -bottom-12 label-micro font-bold tracking-[0.4em] transition-colors ${
            isListening ? 'text-red-500' : 'text-editorial-gold'
          }`}>
            {isListening ? "Listening" : "Speak Intent"}
          </span>
        </button>
      </div>

      {/* Control Strip */}
      <div className="flex gap-12">
        {isSpeaking && (
          <button 
            onClick={onCancelSpeech}
            className="flex flex-col items-center gap-4 group"
          >
            <div className="p-6 rounded-full bg-editorial-ink/10 group-hover:bg-editorial-ink/20 transition-colors">
              <VolumeX className="w-8 h-8 text-editorial-muted" />
            </div>
            <span className="label-micro opacity-40 group-hover:opacity-100 transition-opacity">Stop Audio</span>
          </button>
        )}
      </div>

      <div className="max-w-md text-center">
        <p className="label-micro text-editorial-muted leading-loose">
          Drive Protocol leverages neural grounding to provide high-fidelity urban data via aural feedback. Interaction is restricted to voice-only for safety.
        </p>
      </div>
    </div>
  );
};
