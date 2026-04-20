/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Wind } from 'lucide-react';

interface HeaderProps {
  isHandsFree: boolean;
  onToggleHandsFree: () => void;
  locationStatus: string;
}

export const Header: React.FC<HeaderProps> = ({ isHandsFree, onToggleHandsFree, locationStatus }) => {
  return (
    <header className="px-8 py-6 flex items-center justify-between border-b border-editorial-ink/10 sticky top-0 z-50 bg-editorial-bg/90 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg border border-editorial-gold/20 ${isHandsFree ? 'animate-spin-slow' : ''}`}>
           <Compass className="w-5 h-5 text-editorial-gold" />
        </div>
        <div className="flex flex-col">
          <div className="label-micro text-editorial-gold">Index 01 &mdash; Urban Primitives</div>
          <h1 className="font-serif font-bold text-xl tracking-tight leading-none text-editorial-ink">
            {isHandsFree ? "Drive Protocol Active" : "Geo-Mind"}
          </h1>
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        <button 
          onClick={onToggleHandsFree}
          className={`flex items-center gap-2 label-micro transition-all py-2 px-4 rounded-full border ${
            isHandsFree 
              ? 'text-editorial-bg bg-editorial-gold border-editorial-gold' 
              : 'text-editorial-muted border-editorial-ink/20 hover:text-editorial-ink hover:border-editorial-ink/50'
          }`}
        >
          {isHandsFree && <Wind className="w-3 h-3" />}
          {isHandsFree ? "Exit Aural Task" : "Enter Drive Protocol"}
        </button>
        
        <div className="hidden md:flex items-center gap-2 label-micro group cursor-help">
          <span className={`w-2 h-2 rounded-full ${locationStatus.includes('Locked') ? 'bg-green-500' : 'bg-editorial-gold animate-pulse'}`} />
          <span className="group-hover:text-editorial-ink transition-colors">{locationStatus}</span>
        </div>
      </div>
    </header>
  );
};
