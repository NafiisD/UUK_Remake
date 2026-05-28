/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Award, GraduationCap, Flame } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onPostProjectClick: () => void;
  stats: {
    projects: number;
    schools: number;
    students: number;
  };
}

export default function HeroSection({ onExploreClick, onPostProjectClick, stats }: HeroSectionProps) {
  const [heroImgSrc, setHeroImgSrc] = useState("https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=525&fit=crop");
  const [retryHero, setRetryHero] = useState(0);

  const handleHeroImgError = () => {
    if (retryHero === 0) {
      setRetryHero(1);
      setHeroImgSrc("https://picsum.photos/seed/student-hub-workspace/700/525");
    } else {
      setHeroImgSrc(""); // Empty string triggers gradient placeholder
    }
  };
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background neon ambient grids */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[130px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/3 rounded-full blur-[110px]" />
      </div>

      {/* Massive Bold Background Typography decoration to set the tone of the whole theme */}
      <div className="absolute left-8 top-1/3 select-none opacity-[0.02] pointer-events-none hidden xl:block">
        <span className="text-[200px] font-black tracking-tighter uppercase leading-none font-display">
          STUDENT_HUB
        </span>
      </div>

      {/* Cyber futuristic digital grids overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Core content text */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 mb-6 shadow-[0_0_15px_rgba(56,189,248,0.1)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-mono font-bold tracking-wider uppercase">Portal Inovasi SMK & SMA Indonesia</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-white leading-[1.08] tracking-tight mb-6"
            >
              Katalisator <br />
              Karya Kreatif <br />
              <span className="name-holo-cyber glow-holo">Siswa Bangsa</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-sm sm:text-base md:text-lg mb-8 max-w-xl leading-relaxed"
            >
              StudentHub menyatukan seluruh invensi, robotika terapan, riset coding, dan desain multimedia siswa se-Indonesia ke dalam katalog digital interaktif yang siap disinkronisasikan ke industri.
            </motion.p>

            {/* CTA action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={onExploreClick}
                className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.6)] cursor-pointer text-sm transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Jelajahi Katalog
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={onPostProjectClick}
                className="px-8 py-3.5 border border-slate-800 hover:border-slate-600 bg-slate-950 text-slate-300 font-bold rounded-xl cursor-pointer text-sm hover:text-white transition-all"
              >
                Unggah Karya Saya
              </button>
            </motion.div>

            {/* Quick Metrics display */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 pt-8 border-t border-slate-900 grid grid-cols-3 gap-6 text-left"
            >
              <div>
                <span className="font-display font-black text-2xl sm:text-3xl text-white block">
                  {stats.projects}+
                </span>
                <span className="text-xs font-mono tracking-wide text-slate-500 uppercase">Katalog Aktif</span>
              </div>
              <div>
                <span className="font-display font-black text-2xl sm:text-3xl text-white block">
                  {stats.schools}
                </span>
                <span className="text-xs font-mono tracking-wide text-slate-500 uppercase">Institusi</span>
              </div>
              <div>
                <span className="font-display font-black text-2xl sm:text-3xl text-white block">
                  {stats.students}+
                </span>
                <span className="text-xs font-mono tracking-wide text-slate-500 uppercase">Siswa Terdaftar</span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Graphic display and mock featured card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden glass-panel border border-slate-800/80 p-3 shadow-2xl"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] w-full">
                {/* Simulated live visual scan effect */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_15px_#38bdf8] opacity-70 animate-bounce" style={{ animationDuration: '6s' }} />
                
                {heroImgSrc ? (
                  <img
                    src={heroImgSrc}
                    alt="Student workspace group"
                    onError={handleHeroImgError}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-2xl filter brightness-[0.85]"
                  />
                ) : (
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#1e1b4b] via-[#0f172a] to-[#0a0a0a] flex flex-col items-center justify-center p-6 select-none font-display">
                    <span className="text-[11px] font-mono tracking-[0.2em] text-blue-400 font-bold mb-1">// MAIN_COLLAB_NODE</span>
                    <span className="text-xl font-black text-white italic uppercase">STUDENT CORE HUB</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />

                {/* Cyber badge indicator floating */}
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#0c0f22]/90 text-yellow-400 border border-yellow-500/30">
                  <Award className="w-3.5 h-3.5" />
                  PREMIUM PICKS
                </span>
              </div>

              {/* Floating metadata mock box */}
              <div className="p-4 text-left">
                <h3 className="text-white text-base font-display font-medium tracking-tight mb-2">
                  IoT Smart Aquaponics Ecosystem
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Sistem otomasi hidroponik terintegrasi biofilter air kolam ikan koi berbasis ESP32.
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center font-bold text-[9px] text-white">
                      SMK
                    </div>
                    <span className="text-xs font-semibold text-slate-300">SMK Telkom Malang</span>
                  </div>
                  
                  <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    <Flame className="w-3 h-3 text-emerald-400 animate-pulse" />
                    TRENDING #1
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Glowing peripheral neon circle backdrops */}
            <div className="absolute -z-10 -inset-4 bg-sky-500/10 rounded-[2.5rem] blur-2xl opacity-60" />
            <div className="absolute -z-10 -bottom-8 -right-8 w-24 h-24 bg-purple-500/10 rounded-full blur-xl animate-pulse-slow" />
          </div>

        </div>
      </div>
    </section>
  );
}
