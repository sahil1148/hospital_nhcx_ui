// src/app/core/models/auth.model.ts
export interface LoginRequest  { email: string; password: string; }
export interface LoginResponse { accessToken: string; refreshToken: string; tokenType: string; }


