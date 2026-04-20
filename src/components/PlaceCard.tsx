/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Clock, Navigation, MapPin, Star } from 'lucide-react';
import { Place } from '../types';

interface PlaceCardProps {
  place: Place;
  isHandsFree?: boolean;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, isHandsFree }) => {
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className={`editorial-card group relative flex flex-col justify-between overflow-hidden ${
        isHandsFree ? 'p-12 min-h-[400px] border-editorial-gold/30' : 'p-8 min-h-[340px]'
      }`}
    >
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
         <MapPin className="w-32 h-32" />
      </div>

      <div>
        <div className="flex items-start justify-between border-b border-editorial-ink/10 pb-4 mb-6">
          <span className="label-micro text-editorial-gold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-editorial-gold animate-pulse" />
            {place.category}
          </span>
          {place.rating && (
            <div className="label-micro italic flex items-center gap-1">
              <Star className="w-3 h-3 fill-editorial-gold text-editorial-gold" />
              Rating {place.rating}
            </div>
          )}
        </div>

        <h3 className={`font-serif font-bold text-editorial-ink mb-2 italic tracking-tight ${isHandsFree ? 'text-4xl' : 'text-2xl'}`}>
          {place.name}
        </h3>
        
        <p className="label-micro normal-case tracking-wider opacity-60 mb-8 border-l border-editorial-gold pl-4 py-1 line-clamp-2">
          {place.address}
        </p>

        <div className="space-y-6">
          <p className={`${isHandsFree ? 'text-2xl leading-relaxed font-serif italic' : 'text-base font-serif italic leading-relaxed opacity-90'}`}>
            "{place.whyFits}"
          </p>
          
          <div className="flex flex-col gap-3 opacity-50">
            <div className="label-micro normal-case tracking-normal text-sm italic border-t border-editorial-ink/5 pt-4">
              {place.description}
            </div>
            {place.hours && (
              <div className="label-micro normal-case tracking-normal flex items-center gap-2">
                <Clock className="w-3 h-3 text-editorial-gold" /> {place.hours}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`flex ${isHandsFree ? 'flex-col gap-4' : 'gap-6'} mt-12 pt-8 border-t border-editorial-ink/5`}>
        <button 
          onClick={handleMapsClick}
          className="label-micro group-hover:text-editorial-gold transition-colors hover:border-b border-editorial-gold py-1 text-left w-fit"
        >
          View Record
        </button>
        <button 
          onClick={handleNavigate}
          className={`label-micro bg-editorial-ink/5 hover:bg-editorial-gold hover:text-editorial-bg px-4 py-2 rounded-full transition-all flex items-center justify-center gap-2 ${
            isHandsFree ? 'text-lg py-4' : ''
          }`}
        >
          <Navigation className="w-3.5 h-3.5" /> 
          Initiate Nav
        </button>
      </div>
    </motion.div>
  );
};
