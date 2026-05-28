/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Project, TextStyleConfig } from '../types';
import { AuthService } from '../lib/authService';
import { 
  FolderOpen, Heart, Eye, Plus, Shield, Sparkles, LogOut, 
  Trash2, Sliders, Smartphone, Check, HelpCircle, RefreshCw, BarChart2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onProfileUpdate: (updatedUser: User) => void;
  projects: Project[];
  onProjectAdded: (projects: Project[]) => void;
  onClose: () => void;
}

export default function Dashboard({
  user,
  onLogout,
  onProfileUpdate,
  projects,
  onProjectAdded,
  onClose
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'analytics' | 'admin'>(
    user.role === 'ADMIN' ? 'admin' : 'profile'
  );

  // Styling studio states
  const [newName, setNewName] = useState(user.name);
  const [newSchool, setNewSchool] = useState(user.school || '');
  const [newBio, setNewBio] = useState(user.bio || '');
  const [styleColor, setStyleColor] = useState<TextStyleConfig['color']>(user.styleConfig.color);
  const [styleGlow, setStyleGlow] = useState(user.styleConfig.glow);
  const [styleEmoji, setStyleEmoji] = useState(user.styleConfig.emoji);
  const [styleFont, setStyleFont] = useState<TextStyleConfig['fontStyle']>(user.styleConfig.fontStyle);
  const [styleTransform, setStyleTransform] = useState<TextStyleConfig['transform']>(user.styleConfig.transform);
  const [styleBadge, setStyleBadge] = useState(user.styleConfig.badgeTitle);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Upload project form states
  const [prjTitle, setPrjTitle] = useState('');
  const [prjDesc, setPrjDesc] = useState('');
  const [prjCategory, setPrjCategory] = useState('Teknik');
  const [prjType, setPrjType] = useState('Proyek Kelas');
  const [prjImg, setPrjImg] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Admin states
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [refreshingUsers, setRefreshingUsers] = useState(false);

  // Real-time synchronization simulated states
  const [syncStatus, setSyncStatus] = useState<'IDLE' | 'SYNCING' | 'SUCCESS'>('IDLE');
  const [lastSyncedTime, setLastSyncedTime] = useState<string>('Not Synced');

  // Trigger admin database load
  useEffect(() => {
    if (user.role === 'ADMIN') {
      loadAdminUsers();
    }
  }, [user.role, activeTab]);

  const loadAdminUsers = async () => {
    setRefreshingUsers(true);
    try {
      const data = await AuthService.getAllUsers();
      setAdminUsers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setRefreshingUsers(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus pengguna ini? Semua karya mereka akan dipertahankan.')) {
      try {
        const remaining = await AuthService.deleteUser(id);
        setAdminUsers(remaining);
      } catch (err: any) {
        alert(err.message || 'Gagal menghapus.');
      }
    }
  };

  // Profile styling save action
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      const updatedConfig: TextStyleConfig = {
        color: styleColor,
        glow: styleGlow,
        emoji: styleEmoji,
        fontStyle: styleFont,
        transform: styleTransform,
        badgeTitle: styleBadge
      };

      const res = await AuthService.updateProfile(newName, newBio, newSchool, updatedConfig);
      if (res.success && res.user) {
        onProfileUpdate(res.user);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  // Project creation action
  const handleUploadProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setUploadError('');

    if (!prjTitle.trim() || !prjDesc.trim()) {
      setUploadError('Judul dan deskripsi karya harus diisi.');
      setIsUploading(false);
      return;
    }

    try {
      const fallbackImage = prjImg.trim() || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800';
      const updatedProjectsList = await AuthService.addProject(
        prjTitle,
        prjDesc,
        prjCategory,
        fallbackImage,
        prjType,
        user
      );
      
      onProjectAdded(updatedProjectsList);
      
      // Reset form states
      setPrjTitle('');
      setPrjDesc('');
      setPrjImg('');
      alert('Karya sukses diposting ke katalog StudentHub!');
    } catch (err: any) {
      setUploadError(err.message || 'Gagal mengunggah karya.');
    } finally {
      setIsUploading(false);
    }
  };

  // Simulating live REST API data sync
  const triggerManualSync = () => {
    setSyncStatus('SYNCING');
    setTimeout(() => {
      setSyncStatus('SUCCESS');
      setLastSyncedTime(new Date().toLocaleTimeString());
      setTimeout(() => setSyncStatus('IDLE'), 2000);
    }, 1500);
  };

  // Custom visual preview resolver
  const getPreviewClasses = () => {
    const colClasses = {
      'neon-blue': 'name-neon-blue font-bold',
      'plasma-purple': 'name-plasma-purple font-bold',
      'gold-shine': 'name-gold-shine font-extrabold',
      'holo-cyber': 'name-holo-cyber font-semibold',
      'emerald-glow': 'name-emerald-glow font-bold'
    };

    const textStyleClasses = {
      'normal': '',
      'italic': 'italic',
      'uppercase': 'uppercase tracking-wider',
      'spaced': 'tracking-widest'
    };

    const glowStyles = {
      'neon-blue': styleGlow ? 'glow-cyan' : '',
      'plasma-purple': styleGlow ? 'glow-purple' : '',
      'gold-shine': styleGlow ? 'glow-gold' : '',
      'holo-cyber': styleGlow ? 'glow-holo' : '',
      'emerald-glow': styleGlow ? 'glow-emerald' : ''
    };

    const targetFont = styleFont === 'mono' ? 'font-mono' : styleFont === 'display' ? 'font-display' : 'font-sans';

    return `${colClasses[styleColor]} ${textStyleClasses[styleTransform]} ${glowStyles[styleColor]} ${targetFont}`;
  };

  // Render highly-polished animated SVG metrics graph
  const renderSVGAnalytics = () => {
    // Standard mock analytics data trends representation
    const statsViews = [100, 160, 140, 220, 240, 310, 290, 380, 420];
    const statsMonths = ['Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei'];
    
    const maxVal = Math.max(...statsViews);
    const height = 180;
    const width = 500;
    const padding = 30;

    // Mapping coordinates
    const points = statsViews.map((val, idx) => {
      const x = padding + (idx * (width - padding * 2)) / (statsViews.length - 1);
      const y = height - padding - (val * (height - padding * 2)) / maxVal;
      return { x, y };
    });

    const pathString = points.reduce((acc, pt, idx) => {
      return acc + `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y} `;
    }, '');

    const areaString = pathString + `L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return (
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[400px] h-[180px] bg-slate-950/80 rounded-2xl p-2 border border-slate-900">
          <defs>
            <linearGradient id="area-grade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="stroke-grade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#1e293b" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#0f172a" strokeDasharray="3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#0f172a" strokeDasharray="3" />

          {/* Area under curve fill */}
          <path d={areaString} fill="url(#area-grade)" />

          {/* Glowing spline path line */}
          <path d={pathString} fill="none" stroke="url(#stroke-grade)" strokeWidth="3" strokeLinecap="round" />

          {/* Intersection Nodes circles */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <circle cx={pt.x} cy={pt.y} r="4" fill="#0c0f22" stroke="#38bdf8" strokeWidth="2.5" />
              <text x={pt.x} y={height - 8} fontSize="9" fill="#64748b" textAnchor="middle" className="font-mono">
                {statsMonths[idx]}
              </text>
            </g>
          ))}

          {/* Legend and Y Axis helper titles */}
          <text x={padding + 5} y={padding + 15} fontSize="8" fill="#38bdf8" className="font-mono uppercase font-bold">
            Simulasi Lalu-lintas Hits Pengunjung
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Heavy dim glass background */}
      <div className="absolute inset-0 bg-dark-950/90 [backdrop-filter:blur(8px)]" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-5xl rounded-3xl glass-panel-heavy overflow-hidden shadow-2xl relative border border-slate-800 z-10 h-[90vh] flex flex-col md:flex-row text-left"
      >
        
        {/* Navigation Sidebar Panel */}
        <aside className="w-full md:w-64 bg-slate-950/60 border-b md:border-b-0 md:border-r border-slate-900/60 p-6 flex flex-col justify-between flex-shrink-0">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center shadow-lg shadow-blue-500/10">
                {user.role === 'ADMIN' ? <Shield className="w-5 h-5 text-white" /> : <FolderOpen className="w-5 h-5 text-white" />}
              </div>
              <div>
                <span className="font-display font-black text-white text-base block tracking-wide uppercase">
                  Control Board
                </span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">
                  {AuthService.isApiMode() ? 'Live Connected' : 'Local Sandbox'}
                </span>
              </div>
            </div>

            {/* Sidebar list anchors */}
            <nav className="space-y-1">
              {user.role === 'ADMIN' ? (
                /* Admin default perspective */
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`w-full flex items-center gap-3 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                    activeTab === 'admin'
                      ? 'bg-blue-600/10 border-blue-500/20 text-sky-400 font-bold'
                      : 'border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-white'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Mengisi Pengguna
                </button>
              ) : (
                /* Student standard perspective */
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                    activeTab === 'profile'
                      ? 'bg-blue-600/10 border-blue-500/20 text-sky-400 font-bold'
                      : 'border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-white'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  Studio Desain Nama
                </button>
              )}

              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full flex items-center gap-3 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                  activeTab === 'projects'
                    ? 'bg-blue-600/10 border-blue-500/20 text-sky-400 font-bold'
                    : 'border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-white'
                }`}
              >
                <Plus className="w-4 h-4" />
                Unggah Hasil Karya
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full flex items-center gap-3 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                  activeTab === 'analytics'
                    ? 'bg-blue-600/10 border-blue-500/20 text-sky-400 font-bold'
                    : 'border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-white'
                }`}
              >
                <BarChart2 className="w-4 h-4" />
                Statistik & Sinkronisasi
              </button>
            </nav>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-900/80">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center font-bold text-[10px] text-slate-400">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <span className="text-xs text-white font-medium block truncate pr-2">{user.name}</span>
                <span className="text-[10px] text-slate-500 block truncate font-mono uppercase">{user.role}</span>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/15 hover:text-rose-300 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Keluar Sesi
            </button>
          </div>
        </aside>

        {/* Dashboard Content Board */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto max-h-full">
          <div className="absolute top-4 right-4 z-20">
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors text-sm font-bold"
            >
              ✕
            </button>
          </div>

          {/* TAB: Name Styling Studio */}
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white tracking-wide">
                  Studio Desain Nama Kreatif
                </h2>
                <p className="text-sm text-slate-400">
                  Ekspresikan identitas digitalmu! Kustomisasikan warna, emoji, serta efek pendaran (glow) namamu yang akan tampil di seluruh hasil karya katalog.
                </p>
              </div>

              {/* Grid split form vs visual preview */}
              <div className="grid md:grid-cols-12 gap-8 items-start">
                
                {/* Visual Preview Box */}
                <div className="md:col-span-5 space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">
                    Preview Kartu Anggota
                  </span>
                  
                  <div className="glass-panel rounded-2xl p-6 border-slate-800 relative overflow-hidden bg-radial-gradient">
                    <div className="absolute -right-16 -top-16 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl" />
                    
                    {/* Mock school badge */}
                    <div className="flex items-center justify-between mb-8">
                      <span className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono font-bold text-sky-400 tracking-wider">
                        STUDENT PORTFOLIO
                      </span>
                      {styleBadge && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-yellow-950/20 text-yellow-500 border border-yellow-500/20">
                          👑 {styleBadge}
                        </span>
                      )}
                    </div>

                    {/* Highly customized display name representation */}
                    <div className="mb-4">
                      <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-1 select-none">
                        Student Name
                      </div>
                      <div className="text-xl sm:text-2xl font-black">
                        <span className={`inline-flex items-center gap-1.5 ${getPreviewClasses()}`}>
                          {styleEmoji && <span className="text-base select-none">{styleEmoji}</span>}
                          <span>{newName || 'Nama Anda'}</span>
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider select-none">Instansi</div>
                      <div className="text-xs text-slate-300 font-semibold">{newSchool || 'Belum Diisi'}</div>
                      <div className="text-[10px] text-slate-400 italic line-clamp-2 mt-2">{newBio || '"Belum ada deskripsi singkat"'}</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/50 text-[11px] text-slate-400 leading-relaxed font-mono">
                    💡 Setiap kustomisasi nama di atas akan disimpan dan diaplikasikan langsung pada semua kartu proyek buatan Anda di pencarian katalog beranda.
                  </div>
                </div>

                {/* Configurations parameters inputs */}
                <form onSubmit={handleSaveProfile} className="md:col-span-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Nama Lengkap</label>
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500"
                        placeholder="Nama Lengkap"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Sekolah / Intitusi</label>
                      <input
                        type="text"
                        value={newSchool}
                        onChange={(e) => setNewSchool(e.target.value)}
                        className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500"
                        placeholder="contoh: SMK Telkom Malang"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Gelar Badge (Max 15 Karakter)</label>
                    <input
                      type="text"
                      maxLength={15}
                      value={styleBadge}
                      onChange={(e) => setStyleBadge(e.target.value)}
                      className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500"
                      placeholder="Contoh: IoT Pioneer, Coder"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Bio Ringkas</label>
                    <textarea
                      value={newBio}
                      onChange={(e) => setNewBio(e.target.value)}
                      rows={2}
                      className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 resize-none"
                      placeholder="Tulis bio singkat kesibukanmu..."
                    />
                  </div>

                  <div className="divider-glow" />

                  {/* Aesthetic Design studio controls */}
                  <div className="space-y-4">
                    <span className="text-xs font-mono font-bold text-slate-400 block uppercase">
                      Desain Palette Warna & Efek
                    </span>

                    {/* Color picker */}
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { id: 'neon-blue', name: 'Cyan Glow', bg: 'bg-sky-400' },
                        { id: 'plasma-purple', name: 'Plasma Violet', bg: 'bg-purple-400' },
                        { id: 'gold-shine', name: 'Golden Sun', bg: 'bg-yellow-500' },
                        { id: 'holo-cyber', name: 'Holochrome', bg: 'bg-pink-500' },
                        { id: 'emerald-glow', name: 'Emerald', bg: 'bg-emerald-500' }
                      ].map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setStyleColor(item.id as any)}
                          title={item.name}
                          className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all border ${
                            styleColor === item.id 
                              ? 'bg-slate-900 border-sky-500 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                              : 'bg-slate-950/60 border-slate-900 hover:bg-slate-900/50'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full ${item.bg}`} />
                        </button>
                      ))}
                    </div>

                    {/* Font & Transform styles */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-500 mb-1.5 uppercase">Tipe Huruf (Font)</label>
                        <select
                          value={styleFont}
                          onChange={(e) => setStyleFont(e.target.value as any)}
                          className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg p-2 text-white focus:outline-none focus:border-sky-500"
                        >
                          <option value="sans">Standar (Inter)</option>
                          <option value="display">Display (Plus Jakarta)</option>
                          <option value="mono">Teknologi (JetBrains Mono)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-500 mb-1.5 uppercase">Kapitalisasi & Spacing</label>
                        <select
                          value={styleTransform}
                          onChange={(e) => setStyleTransform(e.target.value as any)}
                          className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg p-2 text-white focus:outline-none focus:border-sky-500"
                        >
                          <option value="none">Normal</option>
                          <option value="uppercase">Hanya Kapital</option>
                          <option value="spaced">Spasi Renggang</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 items-center">
                      {/* Emoji Selector */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-500 mb-1.5 uppercase">Emoji Nama</label>
                        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-2 rounded-lg border border-slate-850">
                          {['🎓', '👽', '⚡', '🌱', '🌸', '🔥', '💻', '🧠', '🎨', ''].map((e) => (
                            <button
                              type="button"
                              key={e}
                              onClick={() => setStyleEmoji(e)}
                              className={`w-6 h-6 flex items-center justify-center text-sm rounded hover:bg-slate-900 transition-colors ${
                                styleEmoji === e ? 'bg-slate-900 ring-1 ring-sky-500' : ''
                              }`}
                            >
                              {e || '✕'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Neon glow toggle */}
                      <label className="flex items-center gap-3 select-none cursor-pointer bg-slate-950 p-3.5 rounded-lg border border-slate-850">
                        <input
                          type="checkbox"
                          checked={styleGlow}
                          onChange={(e) => setStyleGlow(e.target.checked)}
                          className="rounded border-slate-850 bg-slate-900 text-blue-600 focus:ring-0 focus:ring-offset-0"
                        />
                        <div>
                          <span className="text-xs font-mono font-bold text-white block uppercase leading-none mb-0.5">Aktifkan Efek Glow</span>
                          <span className="text-[10px] text-slate-500 leading-none block">Memberikan bayangan pendaran neon di katalog</span>
                        </div>
                      </label>
                    </div>

                  </div>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="w-full mt-6 btn-primary flex items-center justify-center gap-2"
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    ) : saveSuccess ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        Desain Nama Berhasil Disimpan!
                      </>
                    ) : (
                      'Simpan Kustomisasi Identitas'
                    )}
                  </button>
                </form>

              </div>
            </motion.div>
          )}

          {/* TAB: Upload Student Project */}
          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white tracking-wide">
                  Unggah Proyek / Produk Baru
                </h2>
                <p className="text-sm text-slate-400">
                  Publikasikan hasil riset mandiri atau tugas sekolah Anda agar dapat dicari secara luas oleh industri partner, dosen pembina, dan khalayak umum.
                </p>
              </div>

              {uploadError && (
                <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-xs text-red-400">
                  {uploadError}
                </div>
              )}

              <form onSubmit={handleUploadProject} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Judul Karya / Proyek</label>
                    <input
                      type="text"
                      value={prjTitle}
                      onChange={(e) => setPrjTitle(e.target.value)}
                      placeholder="Contoh: Detektor Asap Bertenaga Surya"
                      className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Kategori</label>
                      <select
                        value={prjCategory}
                        onChange={(e) => setPrjCategory(e.target.value)}
                        className="w-full text-xs bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
                      >
                        <option value="Teknik">Teknik & Robotik</option>
                        <option value="Desain">Desain & Kreatif</option>
                        <option value="Coding">Pemrograman & Coding</option>
                        <option value="Bisnis">Bisnis & Manajemen</option>
                        <option value="Vokasi">Vokasi & Praktik</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Jenis Inovasi</label>
                      <select
                        value={prjType}
                        onChange={(e) => setPrjType(e.target.value)}
                        className="w-full text-xs bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
                      >
                        <option value="Proyek Kelas">Tugas Kelas</option>
                        <option value="Produk">Produk Siap Pakai</option>
                        <option value="Portofolio">Portofolio Desain</option>
                        <option value="Aplikasi Web">Aplikasi Web</option>
                        <option value="Proyek Riset">Proyek Riset</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Link URL Gambar Projek (Bisa Dikosongkan untuk Placeholder default)</label>
                  <input
                    type="url"
                    value={prjImg}
                    onChange={(e) => setPrjImg(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 mb-2 uppercase">Deskripsi Detail Proyek</label>
                  <textarea
                    value={prjDesc}
                    onChange={(e) => setPrjDesc(e.target.value)}
                    rows={4}
                    placeholder="Tuliskan latar belakang masalah, cara kerja inovasi Anda, perkiraan biaya pembuatan, serta spesifikasi alat/teknologi yang Anda gunakan."
                    className="w-full text-sm bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 resize-none font-sans"
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isUploading}
                    className="w-full btn-primary flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isUploading ? (
                      <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <FolderOpen className="w-4 h-4" />
                        Publikasikan Karya ke Publik
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* TAB: Real-time Analytics & Connections parameters */}
          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white tracking-wide">
                  Dashboard Analisis & Sinkronisasi
                </h2>
                <p className="text-sm text-slate-400">
                  Kelola sistem interaksi platform serta statistik pengunjung realtime karya buatan Anda.
                </p>
              </div>

              {/* Grid 2 Columns: Charts vs Config stats */}
              <div className="grid md:grid-cols-12 gap-8 items-start">
                
                {/* Custom SVG line Chart */}
                <div className="md:col-span-7 bg-[#0c0f22]/40 rounded-2xl p-5 border border-slate-900 space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                    Statistik Trend Pengunjung Bulanan
                  </span>
                  
                  {renderSVGAnalytics()}
                </div>

                {/* Simulated Server Synchronization Panel */}
                <div className="md:col-span-5 space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                    Sinkronisasi Perangkat Terbuka (REST API)
                  </span>

                  <div className="glass-panel rounded-2xl p-6 border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-300">Model Sinkronisasi</span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                        AuthService.isApiMode() ? 'bg-purple-950/20 text-purple-400 border border-purple-500/20' : 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {AuthService.isApiMode() ? 'BACKEND REDIRECT' : 'STANDALONE MOCK'}
                      </span>
                    </div>

                    <div className="space-y-1 bg-slate-950 p-3 rounded-lg border border-slate-900">
                      <span className="text-[10px] text-slate-500 font-mono block">PING RATE</span>
                      <span className="text-xs text-slate-300 block font-mono">12ms - 0% Packet Loss</span>
                    </div>

                    <div className="space-y-1 bg-slate-950 p-3 rounded-lg border border-slate-900">
                      <span className="text-[10px] text-slate-500 font-mono block">SUKSES SINKRONISASI TERAKHIR</span>
                      <span className="text-xs font-mono text-slate-300 block">{lastSyncedTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={triggerManualSync}
                      disabled={syncStatus === 'SYNCING'}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-bold font-sans bg-blue-600/10 border border-blue-500/30 text-sky-400 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      {syncStatus === 'SYNCING' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Menyingkronkan Data...
                        </>
                      ) : syncStatus === 'SUCCESS' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Sukses Tersinkron!
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" />
                          Singkronkan Data Sekarang
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB: Admin Settings panel (Moderations users DB) */}
          {activeTab === 'admin' && user.role === 'ADMIN' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-white tracking-wide">
                    Panel Moderasi Anggota Platform
                  </h2>
                  <p className="text-sm text-slate-400">
                    Administrator pusat memiliki otoritas untuk melihat data styled-name dari seluruh user terdaftar serta melakukan penghapusan akun bermasalah.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadAdminUsers}
                  disabled={refreshingUsers}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded-lg text-xs font-mono font-bold border border-slate-800 flex items-center gap-2 self-start"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshingUsers ? 'animate-spin' : ''}`} />
                  Refresh DB
                </button>
              </div>

              {/* Users tables logs representation */}
              <div className="glass-panel rounded-2xl border-slate-800/80 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-sans border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-900 bg-slate-950/80 text-[10px] font-mono tracking-widest text-slate-500 uppercase select-none">
                        <th className="p-4 pl-6">Styled User Display Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Institusi</th>
                        <th className="p-4">Peran</th>
                        <th className="p-4 pr-6 text-center">Aksi Moderasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900/60 font-medium">
                      {adminUsers.length > 0 ? (
                        adminUsers.map((usr) => (
                          <tr key={usr.id} className="hover:bg-slate-900/10 text-slate-300">
                            <td className="p-4 pl-6 flex items-center gap-2">
                              <div className="w-7 h-7 rounded bg-slate-900 flex items-center justify-center font-bold text-xs text-indigo-400">
                                {usr.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <span className="block font-bold text-white text-xs">{usr.name}</span>
                                {usr.styleConfig && (
                                  <span className="block text-[9px] font-mono text-sky-400 uppercase tracking-wide">
                                    👑 {usr.styleConfig.badgeTitle || 'Siswa'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-xs font-mono text-slate-400">
                              {usr.email}
                            </td>
                            <td className="p-4 text-xs text-slate-400">
                              {usr.school || '-'}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                                usr.role === 'ADMIN' ? 'bg-amber-950/20 text-amber-400 border border-amber-500/20' : 'bg-blue-950/20 text-blue-400 border border-blue-500/20'
                              }`}>
                                {usr.role}
                              </span>
                            </td>
                            <td className="p-4 pr-6 text-center">
                              {usr.id === user.id ? (
                                <span className="text-[10px] text-slate-650 italic">Sesi Aktif</span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUser(usr.id)}
                                  className="p-1.5 rounded-lg border border-slate-900 hover:border-red-500/20 hover:bg-red-950/15 text-slate-600 hover:text-red-400 transition-all"
                                  title="Hapus Akun Pengguna"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-12 text-center text-slate-600 font-mono text-xs">
                            Belum ada user yang terdaftar dalam database local.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

        </div>

      </motion.div>
    </div>
  );
}
