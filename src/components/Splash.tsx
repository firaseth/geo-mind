/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface SplashProps {
  onStart: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onStart }) => {
  return (
    <motion.div 
      exit={{ opacity: 0, y: -20 }}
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
        onClick={onStart}
        className="px-12 py-4 bg-transparent border border-editorial-ink/30 rounded-full label-micro hover:bg-editorial-ink hover:text-editorial-bg transition-all active:scale-95 group"
      >
        <span className="group-hover:tracking-[0.4em] transition-all duration-500">Start Decoding</span>
      </motion.button>
    </motion.div>
  );
};
