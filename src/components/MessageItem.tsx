/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Message } from '../types';
import { PlaceCard } from './PlaceCard';
import { Sparkles, User } from 'lucide-react';

interface MessageItemProps {
  message: Message;
  isHandsFree: boolean;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message, isHandsFree }) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex flex-col gap-4 ${isUser ? 'items-end' : 'items-start'}`}
    >
      <div className={`flex items-center gap-3 label-micro ${isUser ? 'flex-row-reverse' : ''}`}>
        <div className={`p-1.5 rounded-full ${isUser ? 'bg-editorial-ink/10' : 'bg-editorial-gold/10'}`}>
          {isUser ? <User className="w-3 h-3 text-editorial-muted" /> : <Sparkles className="w-3 h-3 text-editorial-gold" />}
        </div>
        <span>{isUser ? 'Input Intent' : 'Intelligence Summary'}</span>
      </div>

      <div className={`${isHandsFree ? 'max-w-full w-full' : 'max-w-4xl'} space-y-8`}>
        {/* Content Bubble */}
        <div 
          className={`text-editorial-ink relative group ${
            isHandsFree 
              ? 'text-4xl font-serif italic border-l-4 border-editorial-gold pl-8 py-4' 
              : 'text-xl md:text-2xl font-serif leading-relaxed italic opacity-95'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {/* Places Grid */}
        {message.places && message.places.length > 0 && (
          <div className={`grid grid-cols-1 ${isHandsFree ? 'gap-12' : 'lg:grid-cols-2 gap-8'} mt-12`}>
            {message.places.map((place, idx) => (
              <PlaceCard key={idx} place={place} isHandsFree={isHandsFree} />
            ))}
          </div>
        )}
        
        {!isUser && !isHandsFree && <div className="h-px w-24 bg-editorial-gold/30 mt-16" />}
      </div>
    </motion.div>
  );
};
