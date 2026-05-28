/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Project, LoginCredentials, RegisterData, AuthResponse, TextStyleConfig } from '../types';

// Pre-seeded Admin & Siswa accounts for Standalone/Mock Mode
const DEFAULT_USERS: Array<User & { password?: string }> = [
  {
    id: 'usr-admin-v',
    email: 'admin@studenthub.id',
    name: 'Admin StudentHub',
    password: 'admin123',
    role: 'ADMIN',
    school: 'Kementerian Pendidikan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    bio: 'Platform curator & coordinator of high school innovations in Indonesia.',
    styleConfig: {
      color: 'gold-shine',
      glow: true,
      emoji: '⚡',
      fontStyle: 'display',
      transform: 'uppercase',
      badgeTitle: 'Lead Curator'
    }
  },
  {
    id: 'usr-siswa-s',
    email: 'siswa@studenthub.id',
    name: 'M. Nafis Setiawan',
    password: 'siswa123',
    role: 'CUSTOMER',
    school: 'SMK Telkom Malang',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    bio: 'Web Developer passionate about building high performance interfaces.',
    styleConfig: {
      color: 'neon-blue',
      glow: true,
      emoji: '👽',
      fontStyle: 'mono',
      transform: 'spaced',
      badgeTitle: 'Elite Student'
    }
  }
];

const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'prj-1',
    title: 'Holographic Virtual Lab Emulator',
    description: 'Sebuah emulator sirkuit listrik berbasis AR agar siswa SMK tanpa peralatan laboratorium berat tetap bisa melakukan praktikum kelistrikan secara interaktif dari smartphone.',
    category: 'Teknik',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=800&h=600&fit=crop',
    type: 'Proyek Riset',
    views: 1420,
    likes: 312,
    authorId: 'usr-siswa-s',
    authorName: 'M. Nafis Setiawan',
    authorSchool: 'SMK Telkom Malang',
    authorStyle: {
      color: 'neon-blue',
      glow: true,
      emoji: '👽',
      fontStyle: 'mono',
      transform: 'spaced',
      badgeTitle: 'Elite Student'
    },
    createdAt: '2026-05-20T10:00:00Z'
  },
  {
    id: 'prj-2',
    title: 'Brand Identity & Kemasan Kopi Dampit',
    description: 'Digitalisasi dan re-branding kemasan kopi lokal petani Malang demi melipatgandakan omset penjualan melalui optimalisasi visual marketplace dan kemasan ramah lingkungan.',
    category: 'Desain',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
    type: 'Portofolio',
    views: 890,
    likes: 124,
    authorId: 'usr-siswa-2',
    authorName: 'Anindya Putri',
    authorSchool: 'SMK Telkom Bandung',
    authorStyle: {
      color: 'plasma-purple',
      glow: true,
      emoji: '🌸',
      fontStyle: 'display',
      transform: 'none',
      badgeTitle: 'Design Artisan'
    },
    createdAt: '2026-05-24T14:30:00Z'
  },
  {
    id: 'prj-3',
    title: 'AgroSense: IoT Monitoring Hama Tanaman',
    description: 'Sistem monitoring kondisi kelembapan tanah, suhu udara, serta sistem deteksi dini hama wereng berbasis sensor infra merah dengan notifikasi real-time via WhatsApp.',
    category: 'Teknik',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
    type: 'Produk',
    views: 2150,
    likes: 472,
    authorId: 'usr-siswa-3',
    authorName: 'Bagas Pratama',
    authorSchool: 'SMK Negeri 1 Jakarta',
    authorStyle: {
      color: 'emerald-glow',
      glow: true,
      emoji: '🌱',
      fontStyle: 'sans',
      transform: 'uppercase',
      badgeTitle: 'IoT Pioneer'
    },
    createdAt: '2026-05-25T08:15:00Z'
  },
  {
    id: 'prj-4',
    title: 'Sistem Inventory Saji-Cepat Rumah Sakit',
    description: 'Aplikasi manajemen stok alat medis rumah sakit yang mengintegrasikan pencatatan otomatis menggunakan barcoding, meminimalisir kesalahan pelaporan manual hingga 98%.',
    category: 'Coding',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
    type: 'Aplikasi Web',
    views: 1120,
    likes: 145,
    authorId: 'usr-siswa-4',
    authorName: 'Rendy Wijaya',
    authorSchool: 'SMA Labschool Jakarta',
    authorStyle: {
      color: 'holo-cyber',
      glow: false,
      emoji: '⚡',
      fontStyle: 'mono',
      transform: 'none',
      badgeTitle: 'Web Crafter'
    },
    createdAt: '2026-05-26T12:00:00Z'
  }
];

export class AuthService {
  private static _apiMode: boolean = false;
  private static _apiUrl: string = '';

  static init() {
    if (typeof window !== 'undefined') {
      const isApi = localStorage.getItem('sh_api_mode') === 'true';
      this._apiMode = isApi;
      this._apiUrl = localStorage.getItem('sh_api_url') || 'http://localhost:3000/api';

      // Initialize local storage seeds for clean start
      if (!localStorage.getItem('sh_users')) {
        localStorage.setItem('sh_users', JSON.stringify(DEFAULT_USERS));
      }
      if (!localStorage.getItem('sh_projects')) {
        localStorage.setItem('sh_projects', JSON.stringify(DEFAULT_PROJECTS));
      }
    }
  }

  static isApiMode(): boolean {
    return this._apiMode;
  }

  static getApiUrl(): string {
    return this._apiUrl;
  }

  static setMode(useApi: boolean, apiUrl?: string) {
    this._apiMode = useApi;
    localStorage.setItem('sh_api_mode', useApi ? 'true' : 'false');
    if (apiUrl) {
      this._apiUrl = apiUrl;
      localStorage.setItem('sh_api_url', apiUrl);
    }
  }

  // Dual-mode API query wrapper
  private static async fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('sh_token') : null;
    const res = await fetch(`${this._apiUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options?.headers
      }
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `HTTP Error ${res.status}`);
    }
    return data;
  }

  // LOGIN action
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; user: User; token: string }>('/auth/login', {
          method: 'POST',
          body: JSON.stringify(credentials)
        });
        localStorage.setItem('sh_token', res.token);
        localStorage.setItem('sh_current_user', JSON.stringify(res.user));
        return { success: true, user: res.user, token: res.token };
      } catch (err: any) {
        return { success: false, error: err.message || 'Koneksi ke backend gagal.' };
      }
    } else {
      // Mock Mode
      await new Promise((resolve) => setTimeout(resolve, 800)); // network latency simulator
      const users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
      const user = users.find(u => u.email.toLowerCase() === credentials.email.toLowerCase() && u.password === credentials.password);
      
      if (!user) {
        return { success: false, error: 'Email atau password salah.' };
      }

      const mockToken = `mock-jwt-token-head.${btoa(JSON.stringify(user))}.signature`;
      const { password, ...safeUser } = user;
      
      localStorage.setItem('sh_token', mockToken);
      localStorage.setItem('sh_current_user', JSON.stringify(safeUser));
      return { success: true, user: safeUser as User, token: mockToken };
    }
  }

  // SIGN UP action
  static async register(data: RegisterData): Promise<AuthResponse> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; user: User; token: string }>('/auth/register', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        localStorage.setItem('sh_token', res.token);
        localStorage.setItem('sh_current_user', JSON.stringify(res.user));
        return { success: true, user: res.user, token: res.token };
      } catch (err: any) {
        return { success: false, error: err.message || 'Koneksi ke backend gagal.' };
      }
    } else {
      // Mock Mode
      await new Promise((resolve) => setTimeout(resolve, 800));
      const users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
      
      const exists = users.some(u => u.email.toLowerCase() === data.email.toLowerCase());
      if (exists) {
        return { success: false, error: 'Email tersebut sudah terdaftar.' };
      }

      const newUser: User = {
        id: `usr-${Math.random().toString(36).substr(2, 9)}`,
        email: data.email,
        name: data.name,
        role: data.role || 'CUSTOMER',
        school: data.school || null,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${data.name}`,
        bio: 'Antusiast StudentHub catalog creator.',
        styleConfig: {
          color: 'holo-cyber',
          glow: false,
          emoji: '🎓',
          fontStyle: 'sans',
          transform: 'none',
          badgeTitle: 'Student Coder'
        }
      };

      users.push({ ...newUser, password: data.password });
      localStorage.setItem('sh_users', JSON.stringify(users));

      const mockToken = `mock-jwt-token-head.${btoa(JSON.stringify(newUser))}.signature`;
      localStorage.setItem('sh_token', mockToken);
      localStorage.setItem('sh_current_user', JSON.stringify(newUser));

      return { success: true, user: newUser, token: mockToken };
    }
  }

  // GET CURRENT PROFILE
  static async getMe(): Promise<AuthResponse> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; user: User }>('/auth/me');
        localStorage.setItem('sh_current_user', JSON.stringify(res.user));
        return { success: true, user: res.user };
      } catch (err: any) {
        return { success: false, error: err.message };
      }
    } else {
      // Mock Mode
      const userStr = localStorage.getItem('sh_current_user');
      const token = localStorage.getItem('sh_token');
      if (!token || !userStr) {
        return { success: false, error: 'Unauthorized.' };
      }
      return { success: true, user: JSON.parse(userStr) as User };
    }
  }

  // UPDATE PROFILE (Style Design Canvas)
  static async updateProfile(name: string, bio: string, school: string | null, styleConfig: TextStyleConfig): Promise<AuthResponse> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; user: User }>('/auth/update-profile', {
          method: 'POST',
          body: JSON.stringify({ name, bio, school, styleConfig })
        });
        localStorage.setItem('sh_current_user', JSON.stringify(res.user));
        return { success: true, user: res.user };
      } catch (err: any) {
        return { success: false, error: err.message };
      }
    } else {
      // Mock Mode
      await new Promise((resolve) => setTimeout(resolve, 500));
      const currentUserStr = localStorage.getItem('sh_current_user');
      if (!currentUserStr) return { success: false, error: 'Unauthorized.' };

      const currentUser = JSON.parse(currentUserStr) as User;
      const updatedUser: User = {
        ...currentUser,
        name,
        bio,
        school,
        styleConfig
      };

      // update in full database as well
      const users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
      const targetIdx = users.findIndex(u => u.id === currentUser.id);
      if (targetIdx !== -1) {
        users[targetIdx] = { ...users[targetIdx], ...updatedUser };
        localStorage.setItem('sh_users', JSON.stringify(users));
      }

      localStorage.setItem('sh_current_user', JSON.stringify(updatedUser));
      return { success: true, user: updatedUser };
    }
  }

  // LOGOUT
  static async logout(): Promise<void> {
    localStorage.removeItem('sh_token');
    localStorage.removeItem('sh_current_user');
  }

  // PUBLIC PROJECTS API CATALOG
  static async getProjects(): Promise<Project[]> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; data: Project[] }>('/projects');
        return res.data;
      } catch {
        return JSON.parse(localStorage.getItem('sh_projects') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('sh_projects') || '[]');
    }
  }

  // LIKE PROJECT
  static async likeProject(projectId: string): Promise<Project[]> {
    const projects: Project[] = JSON.parse(localStorage.getItem('sh_projects') || '[]');
    const item = projects.find(p => p.id === projectId);
    if (item) {
      item.likes += 1;
      localStorage.setItem('sh_projects', JSON.stringify(projects));
    }
    return projects;
  }

  // VIEW PROJECT
  static async viewProject(projectId: string): Promise<Project[]> {
    const projects: Project[] = JSON.parse(localStorage.getItem('sh_projects') || '[]');
    const item = projects.find(p => p.id === projectId);
    if (item) {
      item.views += 1;
      localStorage.setItem('sh_projects', JSON.stringify(projects));
    }
    return projects;
  }

  // ADD PROJECT
  static async addProject(title: string, description: string, category: string, image: string, type: string, user: User): Promise<Project[]> {
    if (this._apiMode) {
      try {
        await this.fetchApi('/projects', {
          method: 'POST',
          body: JSON.stringify({ title, description, category, image, type })
        });
        return this.getProjects();
      } catch (err: any) {
        throw new Error(err.message || 'Gagal menambahkan proyek ke backend API.');
      }
    } else {
      // Mock Mode adding
      const projects: Project[] = JSON.parse(localStorage.getItem('sh_projects') || '[]');
      const newPrj: Project = {
        id: `prj-${Date.now()}`,
        title,
        description,
        category,
        image: image || 'https://images.unsplash.com/photo-1531297484001-[2fdbc88b4f3e?w=800&h=600&fit=crop',
        type,
        views: 1,
        likes: 0,
        authorId: user.id,
        authorName: user.name,
        authorSchool: user.school || 'Instansi Umum',
        authorStyle: user.styleConfig,
        createdAt: new Date().toISOString()
      };
      projects.unshift(newPrj);
      localStorage.setItem('sh_projects', JSON.stringify(projects));
      return projects;
    }
  }

  // ADMIN ENDPOINT: GET ALL USERS (FOR USER MANAGEMENT)
  static async getAllUsers(): Promise<User[]> {
    if (this._apiMode) {
      try {
        const res = await this.fetchApi<{ success: boolean; data: User[] }>('/admin/users');
        return res.data;
      } catch {
        const users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
        return users.map(({ password, ...u }) => u);
      }
    } else {
      const users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
      return users.map(({ password, ...u }) => u);
    }
  }

  // ADMIN ENDPOINT: DELETE USER
  static async deleteUser(id: string): Promise<User[]> {
    if (this._apiMode) {
      try {
        await this.fetchApi(`/admin/users/${id}`, { method: 'DELETE' });
        return this.getAllUsers();
      } catch (err: any) {
        throw new Error(err.message || 'Gagal menghapus pengguna.');
      }
    } else {
      let users: any[] = JSON.parse(localStorage.getItem('sh_users') || '[]');
      users = users.filter(u => u.id !== id);
      localStorage.setItem('sh_users', JSON.stringify(users));
      return users.map(({ password, ...u }) => u);
    }
  }
}
