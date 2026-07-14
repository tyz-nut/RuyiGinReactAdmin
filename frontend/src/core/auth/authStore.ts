/**
 * JWT Token 存储管理
 * 如意管理系统框架层 — core/auth/authStore.ts
 */
import type { UserInfo, AuthState } from './types'

const TOKEN_KEY = 'ruyi_access_token'
const REFRESH_TOKEN_KEY = 'ruyi_refresh_token'
const USER_KEY = 'ruyi_user_info'

/** 从 localStorage 读取初始认证状态 */
export function loadAuthState(): AuthState {
  const token = localStorage.getItem(TOKEN_KEY)
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)
  const userStr = localStorage.getItem(USER_KEY)
  let user: UserInfo | null = null
  try { if (userStr) user = JSON.parse(userStr) } catch { user = null }
  return { isAuthenticated: !!token && !!user, user, token, refreshToken, loading: false }
}

export function saveAuthState(token: string, refreshToken: string | undefined, user: UserInfo): void {
  localStorage.setItem(TOKEN_KEY, token)
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearAuthState(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getToken(): string | null { return localStorage.getItem(TOKEN_KEY) }
export function getRefreshToken(): string | null { return localStorage.getItem(REFRESH_TOKEN_KEY) }

export function updateToken(token: string, refreshToken?: string): void {
  localStorage.setItem(TOKEN_KEY, token)
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
}

export function getUserInfo(): UserInfo | null {
  const str = localStorage.getItem(USER_KEY)
  if (!str) return null
  try { return JSON.parse(str) } catch { return null }
}
