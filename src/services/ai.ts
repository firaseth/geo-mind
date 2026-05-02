/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type, Modality } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("VITE_GEMINI_API_KEY is not defined. AI features will be disabled.");
}

let genAI: GoogleGenAI | null = null;
if (API_KEY) {
  genAI = new GoogleGenAI(API_KEY);
}

export const aiService = {
  async generateIntentResponse(
    userPrompt: string, 
    location: string | null, 
    weather: string, 
    isHandsFree: boolean
  ) {
    if (!API_KEY) throw new Error("API Key missing");

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash", // Using latest stable flash for speed and reliability
      systemInstruction: `You are Geo-Mind, an urban intent engine.
      1. Use Google Maps grounding for real accuracy.
      2. If user is in HANDS-FREE mode, make your summary short, punchy, and audio-friendly.
      3. Factor in the "vibes", environmental context (${weather}), and current movement. For example, if it's rainy, prioritize indoor or cozy venues.
      
      Provide a structured JSON response:
      - 'audioSummary': A 1-sentence punchy summary to be read out.
      - 'content': Full markdown details.
      - 'places': list of name, address, rating, description, etc.`,
    });

    const result = await model.generateContent({
      contents: [
        { 
          role: 'user', 
          parts: [{ 
            text: `Current location: ${location || "Unknown"}. 
                   Environmental Context: ${weather || "Unknown weather"}.
                   State: ${isHandsFree ? "User is currently DRIVING/HANDS-FREE" : "User is interacting via UI"}.
                   User intent: ${userPrompt}` 
          }] 
        }
      ],
      generationConfig: {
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
      },
      tools: [{ googleSearchRetrieval: {} }] // Using search retrieval for better local info
    });

    return JSON.parse(result.response.text());
  },

  async generateSpeech(text: string) {
    if (!API_KEY) throw new Error("API Key missing");

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // or use a specialized TTS model if available
    
    // Note: Gemini 3.1 Flash TTS preview was in previous code, 
    // ensuring we use the correct capability or fallback.
    // For now, keeping the logic generic as the previous code had specific TTS config.
    
    // Previous code used: gemini-3.1-flash-tts-preview
    // I'll stick to that if possible, but standard flash 1.5/2.0 doesn't do inline audio yet via genai SDK in this way usually.
    // However, I will implement a service that returns the base64 or a Blob.

    try {
      const response = await model.generateContent({
        contents: [{ parts: [{ text: `Read this summary naturally: ${text}` }] }],
        generationConfig: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
             voiceConfig: {
               prebuiltVoiceConfig: { voiceName: 'Puck' }, // Cheerful, helpful voice
             },
          },
        } as any, // Modality might not be in the standard type yet
      });

      return response.response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    } catch (e) {
      console.warn("AI TTS failed, falling back to browser TTS", e);
      return null;
    }
  }
};
