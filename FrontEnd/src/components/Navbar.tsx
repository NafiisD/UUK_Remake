/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { User } from '../types';
import { AuthService } from '../lib/authService';
import { GraduationCap, Search, Menu, X, ArrowRight, Settings, LogOut, LayoutDashboard, Globe, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  user: User | null;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  onLogout: () => void;
  onModeToggle: (apiMode: boolean, apiUrl?: string) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

export default function Navbar({
  user,
  onLoginClick,
  onDashboardClick,
  onLogout,
  onModeToggle,
  searchTerm,
  onSearchChange
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showConfigDropdown, setShowConfigDropdown] = useState(false);
  const [apiInputUrl, setApiInputUrl] = useState(AuthService.getApiUrl());
  const [apiChecked, setApiChecked] = useState(AuthService.isApiMode());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUpdateMode = () => {
    onModeToggle(apiChecked, apiInputUrl);
    setShowConfigDropdown(false);
  };

  // Helper to resolve custom stylized names for authenticated students/admins
  const renderStyledName = (usr: User) => {
    const config = usr.styleConfig;
    const colorClasses = {
      'neon-blue': 'name-neon-blue font-bold',
      'plasma-purple': 'name-plasma-purple font-bold',
      'gold-shine': 'name-gold-shine font-extrabold',
      'holo-cyber': 'name-holo-cyber font-semibold',
      'emerald-glow': 'name-emerald-glow font-bold'
    };

    const textEffects = {
      'glow-cyan': config.color === 'neon-blue' && config.glow ? 'glow-cyan' : '',
      'glow-purple': config.color === 'plasma-purple' && config.glow ? 'glow-purple' : '',
      'glow-gold': config.color === 'gold-shine' && config.glow ? 'glow-gold' : '',
      'glow-holo': config.color === 'holo-cyber' && config.glow ? 'glow-holo' : '',
      'glow-emerald': config.color === 'emerald-glow' && config.glow ? 'glow-emerald' : ''
    };

    const appliedEffects = Object.values(textEffects).filter(Boolean).join(' ');

    return (
      <span className={`inline-flex items-center gap-1.5`}>
        {config.emoji && <span className="text-sm select-none">{config.emoji}</span>}
        <span className={`${colorClasses[config.color]} ${appliedEffects} capitalize font-display`}>
          {usr.name}
        </span>
      </span>
    );
  };

  return (
    <nav
      id="studenthub-global-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
        scrolled
          ? 'glass-panel shadow-[0_10px_30px_rgba(0,0,0,0.9)] py-3 border-b border-white/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Group */}
        <a href="#beranda" className="flex items-center gap-2.5 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.25)] group-hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all duration-300">
            <GraduationCap className="w-5 h-5 text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          </div>
          <div>
            <span className="font-display font-black text-lg sm:text-xl text-white tracking-tight uppercase">
              Student<span className="text-sky-400">Hub</span>
            </span>
          </div>
        </a>

        {/* Anchors Group */}
        <div className="hidden md:flex items-center gap-1.5">
          <a
            href="#beranda"
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/50 transition-all duration-300"
          >
            Beranda
          </a>
          <a
            href="#katalog"
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/50 transition-all duration-300"
          >
            Katalog Karya
          </a>
          <a
            href="#statistik"
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/50 transition-all duration-300"
          >
            Statistik Real-time
          </a>
        </div>

        {/* Interactive Right actions */}
        <div className="flex items-center gap-3">
          {/* Custom Search bar */}
          <div className="hidden sm:flex items-center bg-slate-950/80 border border-slate-800 rounded-full px-3 py-1.5 focus-within:border-sky-500/50 focus-within:shadow-[0_0_12px_rgba(56,189,248,0.15)] transition-all duration-300 max-w-[170px] md:max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari inovasi..."
              className="bg-transparent border-none outline-none text-xs ml-2 w-full text-slate-300 placeholder:text-slate-600 font-sans"
            />
            {searchTerm && (
              <button onClick={() => onSearchChange('')} className="text-slate-600 hover:text-slate-300 text-xs">
                ✕
              </button>
            )}
          </div>

          {/* Connection Mode Toggle menu */}
          <div className="relative">
            <button
              onClick={() => setShowConfigDropdown(!showConfigDropdown)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                apiChecked
                  ? 'bg-purple-950/20 text-purple-400 border-purple-500/30'
                  : 'bg-emerald-950/10 text-emerald-400 border-emerald-500/20'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${apiChecked ? 'bg-purple-400 animate-pulse' : 'bg-emerald-400 animate-ping'}`} />
              <span className="hidden lg:inline">{apiChecked ? 'API BACKEND' : 'MOCK LOCAL'}</span>
              <Settings className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Dropdown for Configuration */}
            <AnimatePresence>
              {showConfigDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2.5 w-64 rounded-xl border border-slate-800 bg-[#0c0f22]/95 backdrop-blur-xl p-4 shadow-xl z-50 text-left"
                >
                  <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-2">
                    System Mode Settings
                  </h4>
                  <p className="text-[11px] text-slate-400 mb-3.5 leading-relaxed">
                    StudentHub supports both standalone browser simulation (local state) and external backend API synchronization.
                  </p>

                  <div className="space-y-3">
                    <label className="flex items-center gap-2.5 select-none cursor-pointer">
                      <input
                        type="checkbox"
                        checked={apiChecked}
                        onChange={(e) => setApiChecked(e.target.checked)}
                        className="rounded border-slate-800 bg-slate-900 text-blue-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span className="text-xs font-semibold text-slate-300">Hubungkan ke Backend</span>
                    </label>

                    {apiChecked && (
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-500">API Proxy Route</span>
                        <input
                          type="text"
                          value={apiInputUrl}
                          onChange={(e) => setApiInputUrl(e.target.value)}
                          className="w-full text-xs font-mono py-1 px-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleUpdateMode}
                      className="w-full text-center py-2 text-xs font-bold font-sans bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                    >
                      Terapkan Konfigurasi
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User authenticated block */}
          {user ? (
            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <button
                onClick={onDashboardClick}
                className="hidden lg:flex items-center gap-1 text-xs text-slate-300 font-sans hover:text-white hover:underline transition-all"
              >
                {renderStyledName(user)}
              </button>

              <button
                onClick={onDashboardClick}
                title="Buka Panel Dashboard"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-sky-400 transition-all font-bold text-xs"
              >
                {user.avatar ? (
                  <img src={user.avatar} className="w-full h-full object-cover rounded-full" alt={user.name} referrerPolicy="no-referrer" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>

              <button
                onClick={onLogout}
                title="Keluar Akun"
                className="p-1 px-2 text-slate-500 hover:text-rose-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] px-6 py-2 rounded-full cursor-pointer transition-all duration-300"
            >
              Masuk
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white md:hidden transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 overflow-hidden rounded-2xl bg-[#0c0f22]/95 border border-slate-800/60 p-4 space-y-2.5 text-left"
          >
            <a
              href="#beranda"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Beranda
            </a>
            <a
              href="#katalog"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Katalog Karya
            </a>
            <a
              href="#statistik"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Statistik Real-time
            </a>

            {user && (
              <div className="pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDashboardClick();
                  }}
                  className="w-full flex items-center justify-between text-xs text-sky-400 p-2 rounded hover:bg-slate-900"
                >
                  <span className="flex items-center gap-1.5">
                    <LayoutDashboard className="w-4 h-4" /> Panel Dashboard
                  </span>
                  <span>{user.name}</span>
                </button>
              </div>
            )}
            
            {/* Direct search on mobile */}
            <div className="flex sm:hidden items-center bg-slate-950 border border-slate-800 rounded-full px-3 py-1.5">
              <Search className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari proyek..."
                className="bg-transparent border-none outline-none text-xs ml-2 w-full text-slate-300"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
