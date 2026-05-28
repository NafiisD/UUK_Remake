/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Project, TextStyleConfig } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Heart, GraduationCap, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  key?: any;
  project: Project;
  onLike: (id: string) => any;
  onViewClick: (project: Project) => any;
  isLikedByUser: boolean;
}

export default function ProjectCard({ project, onLike, onViewClick, isLikedByUser }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const [likeAnimating, setLikeAnimating] = useState(false);
  const [imageSrc, setImageSrc] = useState(project.image);
  const [retryCount, setRetryCount] = useState(0);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (retryCount === 0) {
      setRetryCount(1);
      setImageSrc(`https://picsum.photos/seed/${encodeURIComponent(project.title)}/800/600`);
    } else {
      setImageError(true);
    }
  };

  const renderFallbackVisual = () => {
    const isTeknik = project.category.toLowerCase().includes('teknik') || project.category.toLowerCase().includes('iot');
    const isDesain = project.category.toLowerCase().includes('desain') || project.category.toLowerCase().includes('seni');
    const isCoding = project.category.toLowerCase().includes('coding') || project.category.toLowerCase().includes('aplikasi') || project.category.toLowerCase().includes('web');

    if (isTeknik) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f172a] to-[#1e3a5f] flex flex-col items-center justify-center p-4 overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute w-36 h-36 border border-blue-500/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
          <div className="absolute w-24 h-24 border border-dashed border-sky-400/30 rounded-full animate-spin [animation-direction:reverse]" style={{ animationDuration: '12s' }} />
          <div className="absolute w-12 h-12 bg-blue-500/10 rounded-full blur-[10px]" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono tracking-[0.2em] text-blue-400 font-bold mb-1">// TECH_CORE_ENG</span>
            <span className="text-xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">TEKNIK</span>
            <div className="h-[2px] w-8 bg-blue-500 rounded" />
          </div>
        </div>
      );
    }

    if (isDesain) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1e1b4b] to-[#4c1d95] flex flex-col items-center justify-center p-4 overflow-hidden select-none">
          <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-purple-500/10 blur-[30px]" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-pink-500/10 blur-[30px]" />
          <div className="absolute w-28 h-28 border border-purple-500/20 rotate-45 animate-spin" style={{ animationDuration: '15s' }} />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono tracking-[0.2em] text-purple-400 font-bold mb-1">// VISUAL_LAB</span>
            <span className="text-xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">DESAIN</span>
            <div className="h-[2px] w-8 bg-purple-500 rounded" />
          </div>
        </div>
      );
    }

    if (isCoding) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#022c22] to-[#064e3b] flex flex-col items-center justify-center p-4 overflow-hidden select-none font-mono">
          <div className="absolute inset-0 opacity-10 font-mono text-[7px] text-emerald-400 p-2 overflow-hidden leading-tight text-left">
            {`import { start } from 'app';\nconst sys = init();\nsys.on('ready', () => {\n  console.log('INIT_OK');\n});`}
          </div>
          <div className="w-12 h-12 rounded-lg border border-emerald-500/20 bg-emerald-950/40 flex items-center justify-center text-emerald-400 font-bold text-lg mb-2">
            &lt;/&gt;
          </div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] tracking-[0.2em] text-emerald-400 font-bold mb-1">// CODE_ENVIRONMENT</span>
            <span className="text-xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">CODING</span>
            <div className="h-[2px] w-8 bg-emerald-500 rounded" />
          </div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1c1917] to-[#44403c] flex flex-col items-center justify-center p-4 overflow-hidden select-none">
        <div className="w-10 h-10 rounded-full border border-amber-500/20 bg-amber-950/20 flex items-center justify-center text-amber-500 text-lg font-bold mb-2">
          ★
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="text-[10px] font-mono tracking-[0.2em] text-amber-500 font-bold mb-1">// ACCREDITED</span>
          <span className="text-xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">{project.category}</span>
          <div className="h-[2px] w-8 bg-amber-500 rounded" />
        </div>
      </div>
    );
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLikeAnimating(true);
    onLike(project.id);
    setTimeout(() => setLikeAnimating(false), 600);
  };

  // Helper inside card to resolve author name styling dynamically
  const renderAuthorName = (name: string, style?: TextStyleConfig) => {
    if (!style) {
      return <span className="text-slate-400 font-medium text-xs truncate max-w-[120px]">{name}</span>;
    }

    const colMap = {
      'neon-blue': 'name-neon-blue font-bold',
      'plasma-purple': 'name-plasma-purple font-bold',
      'gold-shine': 'name-gold-shine font-extrabold',
      'holo-cyber': 'name-holo-cyber font-semibold',
      'emerald-glow': 'name-emerald-glow font-bold'
    };

    const textStyleMap = {
      'normal': '',
      'italic': 'italic',
      'uppercase': 'uppercase text-[10px] tracking-wider',
      'spaced': 'tracking-widest text-[11px]'
    };

    const glowClasses = {
      'neon-blue': style.glow ? 'glow-cyan' : '',
      'plasma-purple': style.glow ? 'glow-purple' : '',
      'gold-shine': style.glow ? 'glow-gold' : '',
      'holo-cyber': style.glow ? 'glow-holo' : '',
      'emerald-glow': style.glow ? 'glow-emerald' : ''
    };

    const colorClass = colMap[style.color] || 'text-slate-300';
    const transformClass = style.transform ? textStyleMap[style.transform] : '';
    const glowClass = glowClasses[style.color] || '';
    const fontClass = style.fontStyle === 'mono' ? 'font-mono' : style.fontStyle === 'display' ? 'font-display' : 'font-sans';

    return (
      <span className={`inline-flex items-center gap-1 text-xs truncate max-w-[150px] ${fontClass}`}>
        {style.emoji && <span className="text-[11px] select-none">{style.emoji}</span>}
        <span className={`${colorClass} ${transformClass} ${glowClass} truncate`}>
          {name}
        </span>
      </span>
    );
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative cursor-pointer h-full flex flex-col"
      layout
    >
      <div 
        onClick={() => onViewClick(project)}
        className="card-hover glass-panel rounded-2xl overflow-hidden h-full flex flex-col relative transition-all duration-300"
      >
        {/* Project Thumbnail Image */}
        <div className="relative overflow-hidden aspect-[4/3] bg-slate-900">
          {imageError ? (
            renderFallbackVisual()
          ) : (
            <img
              src={imageSrc}
              alt={project.title}
              onError={handleImageError}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />
          )}

          {/* Hover Glass Scan overlay */}
          <div className="card-overlay absolute inset-0 bg-dark-950/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={hovered ? { scale: 1 } : { scale: 0.8 }}
              className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center border border-sky-400/30 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
            >
              <ArrowUpRight className="w-5 h-5 text-white" />
            </motion.div>
          </div>

          {/* Catalog Tags floating */}
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#0c0f22]/90 text-slate-300 border border-slate-800">
            {project.type}
          </span>

          <span className="absolute top-3.5 right-3.5 px-3  py-1 rounded-full text-[10px] font-mono font-bold bg-blue-950/80 text-sky-400 border border-sky-500/20">
            {project.category}
          </span>
        </div>

        {/* Card Descriptions and Titles */}
        <div className="p-5 flex-1 flex flex-col text-left">
          <h3 className="font-display font-bold text-base text-white tracking-tight mb-2 line-clamp-2 leading-snug group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
            {project.description}
          </p>

          <div className="mt-auto pt-4 border-t border-slate-900 flex items-center justify-between">
            {/* Styled Author info */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-xs text-sky-400 flex-shrink-0">
                <GraduationCap className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex flex-col min-w-0">
                {renderAuthorName(project.authorName, project.authorStyle)}
                <span className="text-[10px] text-slate-500 font-medium truncate max-w-[120px]">{project.authorSchool}</span>
              </div>
            </div>

            {/* Simulated stats */}
            <div className="flex items-center gap-3.5 text-slate-500">
              <span className="flex items-center gap-1 text-[11px] font-mono">
                <Eye className="w-3.5 h-3.5 text-slate-600" />
                {project.views}
              </span>

              {/* Dynamic Like counter */}
              <button
                type="button"
                onClick={handleLike}
                className="flex items-center gap-1 text-[11px] font-mono p-1 rounded hover:bg-slate-900/50 transition-colors group/like"
              >
                <div className="relative">
                  <Heart
                    className={`w-3.5 h-3.5 transition-colors ${
                      isLikedByUser
                        ? 'text-rose-500 fill-rose-500'
                        : 'text-slate-600 group-hover/like:text-rose-400'
                    }`}
                  />
                  {likeAnimating && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 1 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      className="absolute inset-0 bg-rose-500 rounded-full"
                    />
                  )}
                </div>
                <span>{project.likes}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
