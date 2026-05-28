/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuthService } from '../lib/authService';
import { User, UserRole } from '../types';
import { motion } from 'motion/react';
import { Eye, EyeOff, GraduationCap, ArrowRight, ShieldCheck, Mail, Lock, User as UserIcon, Building2 } from 'lucide-react';

interface AuthModalProps {
  onSuccess: (user: User, token: string) => void;
  onClose: () => void;
}

export default function AuthModal({ onSuccess, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [role, setRole] = useState<UserRole>('CUSTOMER');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    if (!email || !password) {
      setErrorMsg('Semua kolom kredensial wajib diisi.');
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin) {
        // Authenticate Login
        const res = await AuthService.login({ email, password });
        if (res.success && res.user && res.token) {
          onSuccess(res.user, res.token);
        } else {
          setErrorMsg(res.error || 'Autentikasi gagal.');
        }
      } else {
        // Create registration
        if (!name) {
          setErrorMsg('Nama lengkap wajib diisi untuk registrasi.');
          setIsLoading(false);
          return;
        }
        const res = await AuthService.register({ name, email, password, school, role });
        if (res.success && res.user && res.token) {
          onSuccess(res.user, res.token);
        } else {
          setErrorMsg(res.error || 'Akun gagal dibuat.');
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Koneksi bermasalah.');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to autofill preloaded credentials for sandbox testing
  const handleAutofill = (type: 'ADMIN' | 'SISWA') => {
    if (type === 'ADMIN') {
      setEmail('admin@studenthub.id');
      setPassword('admin123');
      setIsLogin(true);
    } else {
      setEmail('siswa@studenthub.id');
      setPassword('siswa123');
      setIsLogin(true);
    }
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Heavy dim backdrop blur */}
      <div className="absolute inset-0 bg-dark-950/80 [backdrop-filter:blur(6px)]" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl glass-panel p-8 relative border border-slate-800 z-10 shadow-2xl text-left"
      >
        <div className="absolute top-4 right-4">
          <button
            onClick={onClose}
            className="w-7 h-7 rounded bg-slate-900 border border-slate-850 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors text-xs font-bold"
          >
            ✕
          </button>
        </div>

        {/* Branding header in Modal */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-black text-white text-lg tracking-tight uppercase">
              Student<span className="text-sky-400">Hub</span>
            </span>
          </div>
          <h2 className="text-white text-base font-semibold">
            {isLogin ? 'Masuk ke Platform Hub' : 'Daftarkan Akun Siswa Baru'}
          </h2>
          <p className="text-slate-500 text-xs mt-1 leading-relaxed">
            {isLogin ? 'Silakan isi kredensial akun Anda di bawah ini.' : 'Dapatkan akses mempublikasikan karya Anda hari ini.'}
          </p>
        </div>

        {/* Error box messages */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-xs font-medium text-red-400">
            {errorMsg}
          </div>
        )}

        {/* Core credential forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              {/* Form Input: Name */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Nama Lengkap</span>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: M. Nafis Setiawan"
                    className="w-full text-xs bg-slate-950/80 border border-slate-850 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Form Input: School */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Sekolah / Kampas</span>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="Contoh: SMK Telkom Malang"
                    className="w-full text-xs bg-slate-950/80 border border-slate-850 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors"
                  />
                </div>
              </div>

              {/* Choice classification for Student role vs Admin Moderator */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Registrasi Sebagai</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('CUSTOMER')}
                    className={`py-2 px-3 border rounded-xl font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                      role === 'CUSTOMER'
                        ? 'border-blue-500 bg-blue-950/10 text-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.15)]'
                        : 'border-slate-850 bg-slate-950/60 text-slate-500 hover:text-slate-400'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Siswa / Kreator
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('ADMIN')}
                    className={`py-2 px-3 border rounded-xl font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                      role === 'ADMIN'
                        ? 'border-amber-500 bg-amber-950/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
                        : 'border-slate-850 bg-slate-950/60 text-slate-500 hover:text-slate-400'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Kurator (Admin)
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Form Input: Email */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Email Akun</span>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@school.id"
                className="w-full text-xs bg-slate-950/80 border border-slate-850 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors"
                required
              />
            </div>
          </div>

          {/* Form Input: Password */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Kata Sandi</span>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-xs bg-slate-950/80 border border-slate-850 rounded-xl pl-10 pr-11 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 btn-primary flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {isLogin ? 'Masuk ke Platform' : 'Daftar Sekarang'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Modal footer switch login/register */}
        <div className="mt-5 text-center text-xs border-t border-slate-900 pt-5">
          <span className="text-slate-500">
            {isLogin ? 'Belum punya login akun?' : 'Sudah terdaftar sebagai siswa?'}
          </span>{' '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg('');
            }}
            className="text-sky-400 hover:text-sky-300 font-bold hover:underline transition-all bg-transparent border-none outline-none p-0 cursor-pointer"
          >
            {isLogin ? 'Registrasi Gratis' : 'Masuk Sesi'}
          </button>
        </div>

        {/* Sandbox accounts helper cards */}
        <div className="mt-5 bg-slate-950/60 border border-slate-900 rounded-xl p-3.5 space-y-2">
          <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold text-center">
            🔐 SANDBOX ACCREDITATION DESK
          </div>
          <p className="text-[10px] text-slate-500 leading-normal text-center select-none">
            Test and seed custom names/admin lists immediately by selecting an auto-credential.
          </p>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              onClick={() => handleAutofill('SISWA')}
              type="button"
              className="py-1.5 px-2 bg-blue-950/20 hover:bg-blue-950/45 text-sky-400 border border-blue-500/20 rounded-lg text-[10px] font-bold tracking-wide transition-all"
            >
              🚀 Siswa (SMK Malang)
            </button>
            
            <button
              onClick={() => handleAutofill('ADMIN')}
              type="button"
              className="py-1.5 px-2 bg-amber-950/25 hover:bg-amber-950/45 text-amber-500 border border-amber-500/20 rounded-lg text-[10px] font-bold tracking-wide transition-all"
            >
              👑 Admin Curator
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
