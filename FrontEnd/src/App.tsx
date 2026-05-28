/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Project, TextStyleConfig } from './types';
import { AuthService } from './lib/authService';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueePartners from './components/MarqueePartners';
import FilterTabs from './components/FilterTabs';
import ProjectCard from './components/ProjectCard';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Heart, MessageSquare, Send, Calendar, Check, Globe, GraduationCap } from 'lucide-react';

function ProjectDetailImage({ project }: { project: Project }) {
  const [imageSrc, setImageSrc] = useState(project.image);
  const [retryCount, setRetryCount] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageSrc(project.image);
    setRetryCount(0);
    setImageError(false);
  }, [project]);

  const handleImageError = () => {
    if (retryCount === 0) {
      setRetryCount(1);
      setImageSrc(`https://picsum.photos/seed/${encodeURIComponent(project.title)}/800/600`);
    } else {
      setImageError(true);
    }
  };

  if (imageError) {
    const isTeknik = project.category.toLowerCase().includes('teknik') || project.category.toLowerCase().includes('iot');
    const isDesain = project.category.toLowerCase().includes('desain') || project.category.toLowerCase().includes('seni');
    const isCoding = project.category.toLowerCase().includes('coding') || project.category.toLowerCase().includes('aplikasi') || project.category.toLowerCase().includes('web');

    if (isTeknik) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f172a] to-[#1e3a5f] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute w-44 h-44 border border-blue-500/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
          <div className="absolute w-32 h-32 border border-dashed border-sky-400/30 rounded-full animate-spin [animation-direction:reverse]" style={{ animationDuration: '12s' }} />
          <div className="absolute w-16 h-16 bg-blue-500/10 rounded-full blur-[10px]" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono tracking-[0.2em] text-blue-400 font-bold mb-1">// TECH_CORE_ENG</span>
            <span className="text-2xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">TEKNIK</span>
            <div className="h-[2px] w-8 bg-blue-500 rounded" />
          </div>
        </div>
      );
    }

    if (isDesain) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1e1b4b] to-[#4c1d95] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
          <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-purple-500/10 blur-[30px]" />
          <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-pink-500/10 blur-[30px]" />
          <div className="absolute w-36 h-36 border-2 border-purple-500/20 rotate-45 animate-spin" style={{ animationDuration: '15s' }} />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono tracking-[0.2em] text-purple-400 font-bold mb-1">// VISUAL_LAB</span>
            <span className="text-2xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">DESAIN</span>
            <div className="h-[2px] w-8 bg-purple-500 rounded" />
          </div>
        </div>
      );
    }

    if (isCoding) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#022c22] to-[#064e3b] flex flex-col items-center justify-center p-6 overflow-hidden select-none font-mono">
          <div className="absolute inset-0 opacity-10 font-mono text-[7px] text-emerald-400 p-2 overflow-hidden leading-tight text-left">
            {`import { start } from 'app';\nconst sys = init();\nsys.on('ready', () => {\n  console.log('INIT_OK');\n});`}
          </div>
          <div className="w-14 h-14 rounded-lg border border-emerald-500/20 bg-emerald-950/40 flex items-center justify-center text-emerald-400 font-bold text-xl mb-3">
            &lt;/&gt;
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] tracking-[0.2em] text-emerald-400 font-bold mb-1">// CODE_ENVIRONMENT</span>
            <span className="text-2xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">CODING</span>
            <div className="h-[2px] w-8 bg-emerald-500 rounded" />
          </div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1c1917] to-[#44403c] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
        <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-950/20 flex items-center justify-center text-amber-500 text-xl font-bold mb-2">
          ★
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="text-[10px] font-mono tracking-[0.2em] text-amber-500 font-bold mb-1">// ACCREDITED</span>
          <span className="text-2xl font-black text-white font-display tracking-wider uppercase leading-none mb-1">{project.category}</span>
          <div className="h-[2px] w-8 bg-amber-500 rounded" />
        </div>
      </div>
    );
  }

  return (
    <img 
      src={imageSrc} 
      alt={project.title} 
      className="w-full h-full object-cover animate-fade-in" 
      onError={handleImageError}
      referrerPolicy="no-referrer"
    />
  );
}

export default function App() {
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [projects, setProjects] = useState<Project[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [selectedPrj, setSelectedPrj] = useState<Project | null>(null);

  // Messaging state inside detail overlay
  const [collabName, setCollabName] = useState('');
  const [collabText, setCollabText] = useState('');
  const [collabSuccess, setCollabSuccess] = useState(false);

  // Initialize service & seed credentials
  useEffect(() => {
    AuthService.init();
    
    // Check local session
    AuthService.getMe().then((res) => {
      if (res.success && res.user) {
        setCurrentUser(res.user);
      }
    });

    // Load initial catalogs
    refreshProjectsList();
  }, []);

  const refreshProjectsList = async () => {
    const list = await AuthService.getProjects();
    setProjects(list);
  };

  const handleLoginSuccess = (user: User, _token: string) => {
    setCurrentUser(user);
    setAuthModalOpen(false);
    setDashboardOpen(true);
  };

  const handleLogout = async () => {
    await AuthService.logout();
    setCurrentUser(null);
    setDashboardOpen(false);
  };

  const handleProfileUpdated = (updated: User) => {
    setCurrentUser(updated);
    // Refresh catalog lists to apply styling changes to current user cards immediately!
    refreshProjectsList();
  };

  const handleProjectAdded = (updatedList: Project[]) => {
    setProjects(updatedList);
  };

  const handleModeToggle = (apiMode: boolean, apiUrl?: string) => {
    AuthService.setMode(apiMode, apiUrl);
    refreshProjectsList();
    // Validate session under new link
    AuthService.getMe().then((res) => {
      if (res.success && res.user) {
        setCurrentUser(res.user);
      } else {
        setCurrentUser(null);
      }
    });
  };

  const handleLike = async (id: string) => {
    if (likedIds.includes(id)) return; // prevent multiple likes
    const list = await AuthService.likeProject(id);
    setProjects(list);
    setLikedIds([...likedIds, id]);
  };

  const handleCardClick = async (p: Project) => {
    const list = await AuthService.viewProject(p.id);
    setProjects(list);
    
    // Get updated object views count
    const updatedObj = list.find((item) => item.id === p.id);
    setSelectedPrj(updatedObj || p);
    
    // Reset messaging simulation states
    setCollabName('');
    setCollabText('');
    setCollabSuccess(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabName.trim() || !collabText.trim()) return;

    setCollabSuccess(true);
    setTimeout(() => {
      setCollabSuccess(false);
      setCollabName('');
      setCollabText('');
    }, 4000);
  };

  // Filter logic: title keyword & active categorizations
  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.authorSchool.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'Semua' || p.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Calculate generic statistics
  const coreStats = {
    projects: projects.length,
    schools: Array.from(new Set(projects.map((p) => p.authorSchool))).length || 4,
    students: Array.from(new Set(projects.map((p) => p.authorId))).length * 8 + 32 || 50
  };

  // Helper inside card to resolve author name styling dynamically
  const renderAuthorNameInOverlay = (name: string, style?: TextStyleConfig) => {
    if (!style) {
      return <span className="text-white font-bold text-sm block">{name}</span>;
    }

    const colMap = {
      'neon-blue': 'name-neon-blue font-black',
      'plasma-purple': 'name-plasma-purple font-black',
      'gold-shine': 'name-gold-shine font-black',
      'holo-cyber': 'name-holo-cyber font-black',
      'emerald-glow': 'name-emerald-glow font-black'
    };

    const textStyleMap = {
      'normal': '',
      'italic': 'italic',
      'uppercase': 'uppercase text-xs tracking-wider',
      'spaced': 'tracking-widest text-xs'
    };

    const glowClasses = {
      'neon-blue': style.glow ? 'glow-cyan' : '',
      'plasma-purple': style.glow ? 'glow-purple' : '',
      'gold-shine': style.glow ? 'glow-gold' : '',
      'holo-cyber': style.glow ? 'glow-holo' : '',
      'emerald-glow': style.glow ? 'glow-emerald' : ''
    };

    const colorClass = colMap[style.color] || 'text-white';
    const transformClass = style.transform ? textStyleMap[style.transform] : '';
    const glowClass = glowClasses[style.color] || '';
    const fontClass = style.fontStyle === 'mono' ? 'font-mono' : style.fontStyle === 'display' ? 'font-display' : 'font-sans';

    return (
      <span className={`inline-flex items-center gap-1.5 text-sm sm:text-base ${fontClass}`}>
        {style.emoji && <span className="text-sm select-none">{style.emoji}</span>}
        <span className={`${colorClass} ${transformClass} ${glowClass}`}>
          {name}
        </span>
      </span>
    );
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-slate-300 font-sans antialiased overflow-x-hidden relative">
      {/* Immersive Entrada preload */}
      <Preloader onComplete={() => setPreloaderActive(false)} />

      {!preloaderActive && (
        <div className="flex flex-col min-h-screen">
          {/* Header fixed navigation */}
          <Navbar
            user={currentUser}
            onLoginClick={() => setAuthModalOpen(true)}
            onDashboardClick={() => setDashboardOpen(true)}
            onLogout={handleLogout}
            onModeToggle={handleModeToggle}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          {/* Banner entrance */}
          <HeroSection
            onExploreClick={() => {
              const el = document.getElementById('katalog');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            onPostProjectClick={() => {
              if (currentUser) {
                setDashboardOpen(true);
              } else {
                setAuthModalOpen(true);
              }
            }}
            stats={coreStats}
          />

          {/* Scroll marquee partners */}
          <MarqueePartners />

          {/* Interactive Catalog Section */}
          <section id="katalog" className="py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header section titles */}
              <div className="relative text-center max-w-3xl mx-auto mb-16 select-none overflow-hidden">
                <span className="text-[100px] sm:text-[140px] font-black leading-none tracking-tighter text-white opacity-[0.03] absolute -top-6 left-1/2 -translate-x-1/2 uppercase font-display select-none">
                  KATALOG
                </span>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/20 bg-blue-950/20 text-blue-400 mb-4 font-mono text-[10px] uppercase font-bold tracking-widest">
                    // PLATFORM_KATALOG_SINKRON_V2.0
                  </div>
                  <h2 className="font-display font-black text-4xl sm:text-5xl text-white uppercase tracking-tight mb-4">
                    Eksplorasi Karya <span className="text-blue-500 font-extrabold">Siswa Kreatif</span>
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto uppercase tracking-wide font-semibold text-center leading-normal">
                    Inovasi robotika terapan, koding fungsional, multimedia visual, dan digitalisasi bisnis siswa se-Indonesia.
                  </p>
                </div>
              </div>

              {/* Categorization & search results */}
              <FilterTabs activeTab={activeCategory} onTabChange={setActiveCategory} />

              {/* Stagger grid catalog cards */}
              {filteredProjects.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                  {filteredProjects.map((p) => (
                    <ProjectCard
                      key={p.id}
                      project={p}
                      onLike={handleLike}
                      onViewClick={handleCardClick}
                      isLikedByUser={likedIds.includes(p.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-panel rounded-2xl p-16 text-center border-slate-900/60 max-w-lg mx-auto">
                  <span className="text-slate-600 block text-3xl mb-4">🔍</span>
                  <h3 className="font-display font-bold text-white text-base mb-1">Karya tidak ditemukan</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Tidak ditemukan kecocokan proyek di katalog untuk kata kunci yang dicari. Silakan gunakan parameter kategori yang lain.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Real-time system counts info */}
          <section id="statistik" className="py-24 relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.03)_0%,transparent_50%)]" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              
              {/* Bold Typography Header */}
              <div className="relative mb-16 select-none overflow-hidden text-center sm:text-left">
                <span className="text-[100px] sm:text-[140px] font-black leading-none tracking-tighter text-white opacity-[0.03] absolute -top-10 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 uppercase font-display select-none">
                  STATISTIK
                </span>
                <div className="relative z-10">
                  <p className="text-blue-500 font-mono text-[11px] font-bold tracking-widest mb-2 uppercase">// REAL-TIME_INTEGRATION_METRICS</p>
                  <h2 className="text-4xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
                    Sentral Data <br className="hidden sm:inline" /><span className="text-blue-600">Interaktif.</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { value: '3,242', label: 'Eksploitasi Karya', sub: 'Inovasi Siswa' },
                  { value: '180+', label: 'SMK/Koperasi', sub: 'Terpaut Data' },
                  { value: '8.4K', label: 'Inovator Handal', sub: 'Siswa Aktif' },
                  { value: '98.5%', label: 'Hits Integrasi', sub: 'Data Terkirim' }
                ].map((stat, i) => (
                  <div key={i} className="bg-[#141414] p-6 rounded-2xl border border-white/5 text-center transition-all duration-300 hover:border-white/10">
                    <p className="text-[10px] text-white/40 uppercase font-black mb-4 tracking-widest">{stat.label}</p>
                    <div className="font-display font-black text-white text-4xl mb-3">{stat.value}</div>
                    <div className="flex items-center justify-center">
                      <span className="px-2.5 py-0.5 bg-blue-500/10 rounded text-blue-500 text-[9px] font-mono font-bold uppercase tracking-wider">
                        {stat.sub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive contact call footer */}
          <footer className="bg-[#0a0a0a] border-t border-white/5 py-12 text-center text-slate-600 text-xs">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-black text-white text-sm uppercase tracking-wide">
                  Student<span className="text-sky-400">Hub</span>
                </span>
              </div>
              <p className="text-slate-500 font-medium">M. Nafis Setiawan @ 2026. StudentHub SMK Telkom Malang.</p>
              
              <div className="flex gap-4">
                <a href="#beranda" className="hover:text-white transition-colors">Utama</a>
                <a href="#katalog" className="hover:text-white transition-colors">Inovasi</a>
                <a href="#statistik" className="hover:text-white transition-colors">Riset</a>
              </div>
            </div>
          </footer>

          {/* PORTALS DESK: AUTH MODAL PORTAL */}
          <AnimatePresence>
            {authModalOpen && (
              <AuthModal
                onSuccess={handleLoginSuccess}
                onClose={() => setAuthModalOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* PORTALS DESK: CONTROL PANEL DASHBOARD */}
          <AnimatePresence>
            {dashboardOpen && currentUser && (
              <Dashboard
                user={currentUser}
                onLogout={handleLogout}
                onProfileUpdate={handleProfileUpdated}
                projects={projects}
                onProjectAdded={handleProjectAdded}
                onClose={() => setDashboardOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* PORTALS DESK: DETAILED CARD SELECT OVERLAY */}
          <AnimatePresence>
            {selectedPrj && (
              <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-[#070913]/90 [backdrop-filter:blur(8px)]" onClick={() => setSelectedPrj(null)} />
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-4xl rounded-3xl glass-panel p-6 sm:p-8 border-slate-800 relative z-10 max-h-[90vh] overflow-y-auto text-left flex flex-col gap-6"
                >
                  <div className="absolute top-4 right-4 z-20">
                    <button
                      onClick={() => setSelectedPrj(null)}
                      className="w-7 h-7 rounded bg-slate-900 border border-slate-850 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Split Layout: Image vs Details info */}
                  <div className="grid md:grid-cols-12 gap-6 items-start">
                    
                    {/* Left: Project Image */}
                    <div className="md:col-span-5 rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-900 relative">
                      <ProjectDetailImage project={selectedPrj} />
                      <div className="absolute bottom-3 left-3 bg-[#0c0f22]/90 backdrop-blur border border-slate-800 rounded px-2 py-0.5 text-[9px] font-mono text-slate-400">
                        Diposkan: {new Date(selectedPrj.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Right: Project Title, Category, Author */}
                    <div className="md:col-span-7 space-y-4">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#0c0f22] text-yellow-500 border border-yellow-500/20">
                          {selectedPrj.type}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-blue-950/40 text-sky-400 border border-sky-500/20">
                          {selectedPrj.category}
                        </span>
                      </div>

                      <h2 className="title-glow text-xl sm:text-2xl font-display font-black text-white tracking-tight">
                        {selectedPrj.title}
                      </h2>

                      {/* Author Details customized box */}
                      <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-2xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center font-bold text-sky-400 border border-slate-850 uppercase">
                          {selectedPrj.authorName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Student Innovator</div>
                          {renderAuthorNameInOverlay(selectedPrj.authorName, selectedPrj.authorStyle)}
                          <span className="block text-xs font-semibold text-slate-400">{selectedPrj.authorSchool}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project description detail */}
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider">Abtract & Deskripsi Proyek</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed whitespace-pre-line p-4 rounded-xl bg-slate-950/50 border border-slate-900/60 text-justify">
                      {selectedPrj.description}
                    </p>
                  </div>

                  <div className="divider-glow" />

                  {/* Simulation of Instant Message contact box */}
                  <div className="bg-[#0c0f22]/50 border border-slate-900 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-sky-400" />
                      <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#38bdf8]">Kirim Pesan Kolaborasi</span>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-normal">
                      Tertarik dengan invensi kustom buatan siswa ini untuk riset, diikut sertakan ke kompetisi, atau diintegrasikan sebagai produk industri? Kirim pesan penawaran langsung ke email siswa bersangkutan secara instan.
                    </p>

                    {collabSuccess ? (
                      <div className="p-4 bg-emerald-950/20 border border-emerald-500/25 rounded-xl text-center text-xs text-emerald-400 flex items-center justify-center gap-2">
                        <Check className="w-4 h-4 animate-bounce" />
                        Pesan penawaran kolaborasi berhasil dikirimkan ke kotak pesan Siswa!
                      </div>
                    ) : (
                      <form onSubmit={handleSendMessage} className="grid sm:grid-cols-12 gap-3.5 items-end">
                        <div className="sm:col-span-4 space-y-1">
                          <span className="text-[10px] uppercase font-bold text-slate-500">Nama Perusahaan / Instansi</span>
                          <input
                            type="text"
                            value={collabName}
                            onChange={(e) => setCollabName(e.target.value)}
                            placeholder="nama Anda"
                            className="w-full text-xs bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                            required
                          />
                        </div>

                        <div className="sm:col-span-6 space-y-1">
                          <span className="text-[10px] uppercase font-bold text-slate-500">Subjek Isi Pesan Penawaran</span>
                          <input
                            type="text"
                            value={collabText}
                            onChange={(e) => setCollabText(e.target.value)}
                            placeholder="Tuliskan ketertarikan Anda..."
                            className="w-full text-xs bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          className="sm:col-span-2 w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Kirim
                        </button>
                      </form>
                    )}
                  </div>

                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </div>
  );
}
