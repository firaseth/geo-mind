/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Compass, 
  Sparkles, 
  Coffee, 
  Waves, 
  UtensilsCrossed, 
  ArrowRight,
  Loader2,
  ChevronRight,
  Info,
  Mic,
  Volume2,
  Car,
  Wind,
  Navigation,
  StopCircle,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modality } from "@google/genai";

// --- Types ---

interface Place {
  name: string;
  address: string;
  rating?: number;
  description: string;
  category: string;
  whyFits: string;
  hours?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  places?: Place[];
}

// --- Initialization ---

function getAI() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY is required to use Geo-Mind.');
  }
  return new GoogleGenAI({ apiKey: key });
}

const ai = getAI();

const QUICK_INTENTS = [
  { id: 'work', label: 'Study-friendly Cafes', icon: Coffee, prompt: "I need a quiet cafe with fast Wi-Fi and good coffee where I can work for 3 hours." },
  { id: 'food', label: 'Healthy Late Night', icon: UtensilsCrossed, prompt: "Show me healthy food options open past 10 PM that aren't fast food." },
  { id: 'scenic', label: 'Scenic Walk', icon: Waves, prompt: "Where's a scenic walk or park nearby that's great for clearing my head?" },
  { id: 'hidden', label: 'Hidden Gems', icon: Compass, prompt: "Find me some unique, non-touristy local spots for a different kind of afternoon." },
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [showSplash, setShowSplash] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [weatherContext, setWeatherContext] = useState<string>('');
  const [isHandsFree, setIsHandsFree] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    // Fetch Environmental Context (Weather) - FREE & No Key Required
    const fetchEnvironment = async () => {
      try {
        const response = await fetch('https://wttr.in/?format=%C+%t');
        if (response.ok) {
          const data = await response.text();
          setWeatherContext(data.trim());
        }
      } catch (err) {
        console.error("Environment check failed:", err);
      }
    };
    fetchEnvironment();

    // Initializing location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCurrentLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
      }, () => {
        console.log("Location access denied or unavailable.");
      });
    }

    // Speech Recognition Setup
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current?.start();
    }
  };

  const speakText = async (text: string) => {
    if (isSpeaking) return;
    setIsSpeaking(true);

    try {
      // Use Gemini TTS for smart summaries
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: `Read this summary naturally: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Cheerful, helpful voice
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const audioBuffer = await audioContextRef.current.decodeAudioData(
          Uint8Array.from(atob(base64Audio), c => c.charCodeAt(0)).buffer
        );
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContextRef.current.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
      } else {
        setIsSpeaking(false);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsSpeaking(false);
      // Fallback to browser TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (userPrompt: string = input) => {
    if (!userPrompt.trim()) return;

    const newMessage: Message = { id: Date.now().toString(), role: 'user', content: userPrompt };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { 
            role: 'user', 
            parts: [{ 
              text: `Current location: ${currentLocation || "Unknown"}. 
                     Environmental Context: ${weatherContext || "Unknown weather"}.
                     State: ${isHandsFree ? "User is currently DRIVING/HANDS-FREE" : "User is interacting via UI"}.
                     User intent: ${userPrompt}` 
            }] 
          }
        ],
        config: {
          systemInstruction: `You are Geo-Mind, an urban intent engine.
          1. Use Google Maps grounding for real accuracy.
          2. If user is in HANDS-FREE mode, make your summary short, punchy, and audio-friendly.
          3. Factor in the "vibes", environmental context (${weatherContext}), and current movement. For example, if it's rainy, prioritize indoor or cozy venues.
          
          Provide a structured JSON response:
          - 'audioSummary': A 1-sentence punchy summary to be read out.
          - 'content': Full markdown details.
          - 'places': list of name, address, rating, description, etc.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              audioSummary: { type: Type.STRING },
              content: { type: Type.STRING },
              places: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    address: { type: Type.STRING },
                    rating: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    category: { type: Type.STRING },
                    whyFits: { type: Type.STRING },
                    hours: { type: Type.STRING }
                  },
                  required: ["name", "address", "description", "category", "whyFits"]
                }
              }
            },
            required: ["audioSummary", "content", "places"]
          },
          tools: [{ googleMaps: {} }]
        }
      });

      const result = JSON.parse(response.text);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.content,
        places: result.places
      };
      
      setMessages(prev => [...prev, assistantMessage]);

      // Hands-free feedback
      if (isHandsFree || result.audioSummary) {
        speakText(result.audioSummary || "I found some great spots for you.");
      }

    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I encountered a bit of a detour while exploring. Could you try rephrasing your intent?"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-screen ${isHandsFree ? 'bg-black' : 'bg-editorial-bg'} overflow-hidden transition-colors duration-700`}>
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-editorial-bg flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="label-micro mb-12"
            >
              Volume 01 &mdash; Intent Intelligence
            </motion.div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mb-12"
            >
              <h1 className="serif-display">
                Geo-Mind<br />
                <span className="text-editorial-gold">Discovery.</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.6 }}
              className="font-sans text-xs uppercase tracking-widest leading-loose max-w-xs mb-16"
            >
              Analyzing urban environments to identify the underlying architectures of your specific needs.
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              onClick={() => {
                setShowSplash(false);
                setMessages([{ 
                  id: 'welcome', 
                  role: 'assistant', 
                  content: "Welcome, explorer. I'm calibrated and ready. What's your intent today?" 
                }]);
              } }
              className="px-8 py-3 bg-transparent border border-editorial-ink/30 rounded-full label-micro hover:bg-editorial-ink hover:text-editorial-bg transition-all active:scale-95"
            >
              Start Decoding
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-white/10 sticky top-0 z-50 bg-editorial-bg/80 backdrop-blur-sm">
        <div className="flex flex-col gap-1">
          <div className="label-micro text-editorial-gold">Index 01 &mdash; Urban Primitives</div>
          <h1 className="font-serif font-bold text-xl tracking-tight leading-none text-editorial-ink">
            {isHandsFree ? "Drive Index" : "Geo-Mind"}
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsHandsFree(!isHandsFree)}
            className={`label-micro transition-all ${
              isHandsFree 
                ? 'text-editorial-gold border-b border-editorial-gold' 
                : 'text-editorial-muted hover:text-editorial-ink'
            }`}
          >
            {isHandsFree ? "Exit Aural Task" : "Enter Drive Protocol"}
          </button>
          
          <div className="hidden md:block label-micro">
            {currentLocation ? "Context Locked" : "Locating..."}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto px-8 md:px-16 py-12 space-y-12`} ref={scrollRef}>
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col gap-2 ${message.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="label-micro">
                {message.role === 'user' ? 'Input Intent' : 'Intelligence Summary'}
              </div>
              <div className={`${isHandsFree ? 'max-w-full w-full' : 'max-w-3xl'} space-y-6`}>
                {/* Content Bubble */}
                <div 
                  className={`text-editorial-ink ${isHandsFree ? 'text-3xl font-serif italic' : 'text-lg md:text-xl font-serif leading-relaxed italic'}`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>

                {/* Places Grid */}
                {message.places && message.places.length > 0 && (
                  <div className={`grid grid-cols-1 ${isHandsFree ? 'gap-12' : 'lg:grid-cols-2 gap-8'} mt-8`}>
                    {message.places.map((place, idx) => (
                      <PlaceItem key={idx} place={place} isHandsFree={isHandsFree} />
                    ))}
                  </div>
                )}
                
                {message.role === 'assistant' && <div className="h-px w-full bg-editorial-ink/10 mt-12" />}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex items-center gap-4 py-8"
          >
            <div className="w-2 h-2 rounded-full bg-editorial-gold animate-ping" />
            <span className="label-micro animate-pulse">Analyzing Urban Primitives...</span>
          </motion.div>
        )}
      </main>

      {/* Footer / Input Area */}
      <footer className={`p-8 border-t border-white/10 ${isHandsFree ? 'bg-black' : 'bg-editorial-bg'}`}>
        <div className="max-w-5xl mx-auto space-y-6">
          
          {isHandsFree && (
            <div className="flex flex-col items-center gap-8 py-12">
              <motion.button
                animate={isListening ? { opacity: [1, 0.4, 1] } : {}}
                transition={isListening ? { repeat: Infinity, duration: 2 } : {}}
                onClick={toggleListening}
                className={`flex flex-col items-center gap-4 group`}
              >
                <div className={`w-32 h-32 rounded-full border flex items-center justify-center transition-all ${
                  isListening ? 'border-red-500 bg-red-500/10' : 'border-editorial-gold bg-editorial-gold/10'
                }`}>
                  {isListening ? <StopCircle className="w-16 h-16 text-red-500" /> : <Mic className="w-16 h-16 text-editorial-gold" />}
                </div>
                <span className="label-micro group-hover:text-editorial-ink transition-colors">
                  {isListening ? "Listening Mode Active" : "Speak Intent Protocol"}
                </span>
              </motion.button>
            </div>
          )}

          {!isHandsFree && (
            <div className="flex flex-col gap-6">
              {/* Quick Actions */}
              {messages.length < 3 && (
                <div className="flex flex-wrap gap-4">
                  {QUICK_INTENTS.map((intent) => (
                    <button
                      key={intent.id}
                      onClick={() => handleSend(intent.prompt)}
                      className="label-micro py-2 hover:text-editorial-gold border-b border-transparent hover:border-editorial-gold transition-all"
                    >
                      {intent.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Search Bar */}
              <div className="relative flex items-center gap-6 border-b border-white/20 focus-within:border-editorial-gold transition-colors py-4">
                <Search className="w-5 h-5 text-editorial-muted" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="What's your current intent?"
                  className="flex-1 bg-transparent text-xl font-serif italic text-white placeholder:text-editorial-muted/50 focus:outline-none"
                />
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleListening}
                    className={`label-micro hover:text-editorial-gold transition-colors ${isListening ? 'text-red-500' : ''}`}
                  >
                    Voice
                  </button>
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading || !input.trim()}
                    className="label-micro hover:scale-110 active:scale-95 transition-all text-editorial-ink disabled:opacity-30"
                  >
                    Execute
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center py-4 border-t border-white/5">
             <div className="label-micro flex items-center gap-4">
              <span>Geo-Mind Lab &copy; 2026</span>
              <span className="opacity-50">Intent Intelligence Index</span>
            </div>
            <div className="flex gap-6">
              <button 
                onClick={() => isSpeaking ? window.speechSynthesis.cancel() : speakText(messages[messages.length-1].content)}
                className="label-micro hover:text-editorial-gold transition-colors"
              >
                {isSpeaking ? "Mute Aural" : "Read Summary"}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const PlaceItem: React.FC<{ place: Place, isHandsFree?: boolean }> = ({ place, isHandsFree }) => {
  const handleMapsClick = () => {
    const query = encodeURIComponent(`${place.name} ${place.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleNavigate = () => {
    const query = encodeURIComponent(`${place.address}`);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${query}`, '_blank');
  };

  return (
    <motion.div 
      className={`editorial-card group relative flex flex-col justify-between ${isHandsFree ? 'p-12' : 'p-8 min-h-[320px]'}`}
    >
      <div>
        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-6">
          <span className="label-micro text-editorial-gold">
            {place.category}
          </span>
          {place.rating && (
            <div className="label-micro italic">
              Rating {place.rating}
            </div>
          )}
        </div>

        <h3 className={`font-serif font-bold text-editorial-ink mb-2 italic ${isHandsFree ? 'text-4xl' : 'text-2xl'}`}>
          {place.name}
        </h3>
        
        <p className="label-micro normal-case tracking-wider opacity-60 mb-8 border-l border-editorial-gold pl-4 py-1">
          {place.address}
        </p>

        <div className="space-y-6">
          <p className={`${isHandsFree ? 'text-2xl leading-relaxed font-serif italic' : 'text-base font-serif italic leading-relaxed opacity-90'}`}>
            "{place.whyFits}"
          </p>
          
          <div className="flex flex-col gap-2 opacity-50">
            <div className="label-micro normal-case tracking-normal">
              {place.description}
            </div>
            {place.hours && (
              <div className="label-micro normal-case tracking-normal flex items-center gap-2">
                <Clock className="w-3 h-3" /> {place.hours}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`flex ${isHandsFree ? 'flex-col gap-4' : 'gap-6'} mt-12 pt-8 border-t border-white/5`}>
        <button 
          onClick={handleMapsClick}
          className="label-micro group-hover:text-editorial-ink transition-colors hover:border-b border-editorial-ink py-1 text-left w-fit"
        >
          View Record
        </button>
        <button 
          onClick={handleNavigate}
          className="label-micro text-editorial-ink hover:text-editorial-gold transition-colors flex items-center gap-2"
        >
          <Navigation className="w-3 h-3" /> Initiate Nav
        </button>
      </div>
    </motion.div>
  );
}

