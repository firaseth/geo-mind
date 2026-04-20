/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Coffee, UtensilsCrossed, Waves, Compass, Loader2 } from 'lucide-react';

// Components
import { Splash } from './components/Splash';
import { Header } from './components/Header';
import { MessageItem } from './components/MessageItem';
import { InputArea } from './components/InputArea';
import { HandsFreeUI } from './components/HandsFreeUI';

// Hooks & Services
import { useLocation } from './hooks/useLocation';
import { useSpeech } from './hooks/useSpeech';
import { aiService } from './services/ai';

// Types
import { Message, QuickIntent } from './types';

const QUICK_INTENTS: QuickIntent[] = [
  { id: 'work', label: 'Study Cafes', icon: Coffee, prompt: "I need a quiet cafe with fast Wi-Fi and good coffee where I can work for 3 hours." },
  { id: 'food', label: 'Healthy Late Night', icon: UtensilsCrossed, prompt: "Show me healthy food options open past 10 PM that aren't fast food." },
  { id: 'scenic', label: 'Scenic Walks', icon: Waves, prompt: "Where's a scenic walk or park nearby that's great for clearing my head?" },
  { id: 'hidden', label: 'Hidden Gems', icon: Compass, prompt: "Find me some unique, non-touristy local spots for a different kind of afternoon." },
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [showSplash, setShowSplash] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isHandsFree, setIsHandsFree] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { location, weather, error: locationError } = useLocation();

  const handleSend = useCallback(async (userPrompt: string = input) => {
    const promptToUse = typeof userPrompt === 'string' ? userPrompt : input;
    if (!promptToUse.trim()) return;

    const newMessage: Message = { id: Date.now().toString(), role: 'user', content: promptToUse };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await aiService.generateIntentResponse(
        promptToUse, 
        location, 
        weather, 
        isHandsFree
      );

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.content,
        places: result.places
      };
      
      setMessages(prev => [...prev, assistantMessage]);

      if (isHandsFree || result.audioSummary) {
        speakText(result.audioSummary || "I've updated your index with new findings.");
      }

    } catch (error) {
      console.error("AI Detour:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I encountered a bit of a detour while exploring urban primitives. Could you try rephrasing your intent?"
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, location, weather, isHandsFree]);

  const { isListening, isSpeaking, toggleListening, speakText, cancelSpeech } = useSpeech(handleSend);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleStart = () => {
    setShowSplash(false);
    setMessages([{ 
      id: 'welcome', 
      role: 'assistant', 
      content: "Calibration complete. Urban sensors are online. What is your current intent?" 
    }]);
  };

  return (
    <div className={`flex flex-col h-screen ${isHandsFree ? 'bg-black' : 'bg-editorial-bg'} overflow-hidden transition-colors duration-1000`}>
      <AnimatePresence>
        {showSplash && <Splash onStart={handleStart} />}
      </AnimatePresence>

      <Header 
        isHandsFree={isHandsFree} 
        onToggleHandsFree={() => setIsHandsFree(!isHandsFree)} 
        locationStatus={location ? "Context Locked" : (locationError || "Locating...")}
      />

      <main className="flex-1 flex flex-col min-h-0 relative">
        <AnimatePresence mode="wait">
          {isHandsFree ? (
            <motion.div
              key="hands-free"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="absolute inset-0 z-10"
            >
              <HandsFreeUI 
                isListening={isListening}
                toggleListening={toggleListening}
                isSpeaking={isSpeaking}
                onCancelSpeech={cancelSpeech}
              />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto px-8 md:px-24 py-16 space-y-16 scrollbar-hide"
              ref={scrollRef}
            >
              <AnimatePresence mode="popLayout">
                {messages.map((message) => (
                  <MessageItem 
                    key={message.id} 
                    message={message} 
                    isHandsFree={isHandsFree} 
                  />
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-6 py-12 border-t border-editorial-ink/5"
                >
                  <Loader2 className="w-6 h-6 text-editorial-gold animate-spin" />
                  <span className="label-micro tracking-[0.3em] animate-pulse">Analyzing Urban Primitives...</span>
                </motion.div>
              )}
              
              {/* Spacer for bottom input area */}
              <div className="h-32" />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {!isHandsFree && (
        <InputArea 
          input={input}
          setInput={setInput}
          onSend={handleSend}
          isListening={isListening}
          toggleListening={toggleListening}
          isLoading={isLoading}
          quickIntents={QUICK_INTENTS}
          showQuickIntents={messages.length < 3}
        />
      )}
    </div>
  );
}
