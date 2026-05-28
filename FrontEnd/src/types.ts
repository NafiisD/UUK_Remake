/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'ADMIN' | 'CUSTOMER';

export interface TextStyleConfig {
  color: 'neon-blue' | 'plasma-purple' | 'gold-shine' | 'holo-cyber' | 'emerald-glow';
  glow: boolean;
  emoji: string;
  fontStyle: 'sans' | 'display' | 'mono' | 'vintage';
  transform: 'none' | 'uppercase' | 'lowercase' | 'spaced';
  badgeTitle: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  school?: string | null;
  avatar?: string | null;
  bio?: string | null;
  styleConfig: TextStyleConfig;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  type: string;
  views: number;
  likes: number;
  authorId: string;
  authorName: string;
  authorSchool: string;
  authorStyle?: TextStyleConfig;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  school?: string;
  role?: UserRole;
}

export interface AppStats {
  totalProjects: number;
  totalSchools: number;
  totalStudents: number;
  viewsTrend: number[];
  likesTrend: number[];
  categoryDistribution: { name: string; value: number }[];
}
