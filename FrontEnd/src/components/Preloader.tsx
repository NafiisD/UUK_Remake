/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [shouldExit, setShouldExit] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setShouldExit(true);
            setTimeout(onComplete, 600); // Wait for fade-out exit animation
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  const chars = 'StudentHub'.split('');

  return (
    <AnimatePresence>
      {!shouldExit && (
        <motion.div
          id="preloader-container"
          className="fixed inset-0 z-100 bg-[#070913] flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Futuristic ambient stars backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_70%)] pointer-events-none" />

          {/* Glowing orbital circles */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <motion.div
              className="absolute w-full h-full rounded-full border-2 border-dashed border-sky-400/20"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-28 h-28 rounded-full border border-double border-purple-500/30"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
            />
            
            {/* Visual pulse center */}
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.4)]"
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
            </motion.div>
          </div>

          {/* Staggered letter reveal */}
          <div className="mt-8 flex space-x-1.5 overflow-hidden">
            {chars.map((char, index) => (
              <motion.span
                key={index}
                className="font-display font-bold text-3xl sm:text-4xl text-gradient-primary uppercase tracking-wider"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.05,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
              >
                {char === 'H' ? <span className="text-sky-400 font-extrabold">{char}</span> : char}
              </motion.span>
            ))}
          </div>

          <p className="mt-2 text-xs font-mono tracking-widest text-slate-500 uppercase">
            Katalog Karya & Inovasi Siswa
          </p>

          {/* Elegant Loading bar progress */}
          <div className="mt-8 w-64 h-1 bg-slate-900 border border-slate-800 rounded-full overflow-hidden relative">
            <motion.div
              id="progress-bar-loading"
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.5)]"
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut', duration: 0.1 }}
            />
          </div>

          <div className="mt-2 text-slate-400 font-mono text-xs">
            {Math.min(Math.floor(progress), 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
