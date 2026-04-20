/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Mic, StopCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { QuickIntent } from '../types';

interface InputAreaProps {
  input: string;
  setInput: (val: string) => void;
  onSend: (text?: string) => void;
  isListening: boolean;
  toggleListening: () => void;
  isLoading: boolean;
  quickIntents: QuickIntent[];
  showQuickIntents: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({
  input,
  setInput,
  onSend,
  isListening,
  toggleListening,
  isLoading,
  quickIntents,
  showQuickIntents
}) => {
  return (
    <footer className="p-8 border-t border-editorial-ink/10 bg-editorial-bg shadow-2xl">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Quick Actions */}
        {showQuickIntents && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-x-8 gap-y-4"
          >
            {quickIntents.map((intent) => {
               const Icon = intent.icon;
               return (
                <button
                  key={intent.id}
                  onClick={() => onSend(intent.prompt)}
                  className="flex items-center gap-2 label-micro py-2 hover:text-editorial-gold border-b border-transparent hover:border-editorial-gold transition-all group"
                >
                  <Icon className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                  {intent.label}
                </button>
              );
            })}
          </motion.div>
        )}

        {/* Search Bar Container */}
        <div className="relative group">
          <div className="absolute inset-0 bg-editorial-gold/5 blur-xl group-focus-within:bg-editorial-gold/10 transition-all rounded-full" />
          
          <div className="relative flex items-center gap-6 border-b border-editorial-ink/20 focus-within:border-editorial-gold transition-all py-6 px-2">
            <div className={`transition-transform duration-500 ${isLoading ? 'rotate-180' : ''}`}>
              <Search className="w-6 h-6 text-editorial-muted" />
            </div>
            
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSend()}
              placeholder="Decode your urban intent..."
              className="flex-1 bg-transparent text-2xl font-serif italic text-editorial-ink placeholder:text-editorial-muted/30 focus:outline-none"
            />
            
            <div className="flex items-center gap-6">
              <button
                onClick={toggleListening}
                className={`flex items-center gap-2 label-micro transition-all py-2 px-4 rounded-full border group ${
                  isListening 
                    ? 'text-red-500 border-red-500 bg-red-500/5 animate-pulse' 
                    : 'text-editorial-muted border-transparent hover:border-editorial-ink/20'
                }`}
              >
                {isListening ? <StopCircle className="w-4 h-4" /> : <Mic className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                {isListening ? "Listening..." : "Voice"}
              </button>
              
              <button
                onClick={() => onSend()}
                disabled={isLoading || !input.trim()}
                className="p-3 bg-editorial-ink text-editorial-bg rounded-full hover:scale-110 active:scale-95 transition-all disabled:opacity-20 disabled:grayscale group"
                title="Execute Intent"
              >
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="flex justify-between items-center pt-4 opacity-40">
           <div className="label-micro flex items-center gap-4">
            <span>Geo-Mind Lab &copy; 2026</span>
            <span className="w-px h-3 bg-editorial-ink/30" />
            <span>Neural Intelligence Index</span>
          </div>
          <div className="label-micro italic">v2.0.4-Flash-Grounding</div>
        </div>
      </div>
    </footer>
  );
};
