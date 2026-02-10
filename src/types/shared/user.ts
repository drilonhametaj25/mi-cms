/**
 * User types
 */

import type { ID, Timestamp, UserRole, MediaRef } from './common';

export interface User {
  id: ID;
  email: string;
  name: string;
  role: UserRole;
  avatar?: MediaRef;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface CreateUserData {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
}

export interface UpdateUserData {
  email?: string;
  name?: string;
  role?: UserRole;
  avatar?: ID;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  exp: number;
}
