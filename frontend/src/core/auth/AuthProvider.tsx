/**
 * JWT 认证上下文 Provider
 * 提供全局认证状态、登录/登出/刷新Token能力
 * 如意管理系统框架层 — core/auth/AuthProvider.tsx
 */
import React, { createContext, useCallback, useReducer } from 'react'
import type { AuthState, UserInfo, LoginRequest, LoginResponse } from './types'
import { loadAuthState, saveAuthState, clearAuthState, updateToken } from './authStore'

// ─── Action ───────────────────────────────────
type AuthAction =
  | { type: 'LOGIN'; payload: { token: string; refreshToken?: string; user: UserInfo } }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'UPDATE_TOKEN'; payload: { token: string; refreshToken?: string } }
  | { type: 'UPDATE_USER'; payload: UserInfo }

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return {
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken ?? null,
        loading: false,
      }
    case 'LOGOUT':
      return { isAuthenticated: false, user: null, token: null, refreshToken: null, loading: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'UPDATE_TOKEN':
      return { ...state, token: action.payload.token, refreshToken: action.payload.refreshToken ?? state.refreshToken }
    case 'UPDATE_USER':
      return { ...state, user: action.payload }
    default:
      return state
  }
}

// ─── Context ──────────────────────────────────
export interface AuthContextValue extends AuthState {
  login: (params: LoginRequest) => Promise<void>
  logout: () => void
  refreshToken: () => Promise<void>
  updateUser: (user: UserInfo) => void
  hasRole: (role: string | string[]) => boolean
  hasPermission: (permission: string | string[]) => boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: React.ReactNode
  /** 登录 API 函数 */
  loginApi: (params: LoginRequest) => Promise<LoginResponse>
  /** 刷新 token API 函数 (可选) */
  refreshTokenApi?: (refreshToken: string) => Promise<{ accessToken: string; refreshToken?: string }>
  /** 登录页面路径 */
  loginPath?: string
}

export const AuthProvider: React.FC<AuthProviderProps> = ({
  children,
  loginApi,
  refreshTokenApi,
  loginPath = '/login',
}) => {
  const [state, dispatch] = useReducer(authReducer, null, loadAuthState)

  const login = useCallback(async (params: LoginRequest) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const res = await loginApi(params)
      saveAuthState(res.accessToken, res.refreshToken, res.user)
      dispatch({ type: 'LOGIN', payload: { token: res.accessToken, refreshToken: res.refreshToken, user: res.user } })
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      throw error
    }
  }, [loginApi])

  const logout = useCallback(() => {
    clearAuthState()
    dispatch({ type: 'LOGOUT' })
  }, [])

  const refresh = useCallback(async () => {
    if (!refreshTokenApi || !state.refreshToken) return
    try {
      const res = await refreshTokenApi(state.refreshToken)
      updateToken(res.accessToken, res.refreshToken)
      dispatch({ type: 'UPDATE_TOKEN', payload: { token: res.accessToken, refreshToken: res.refreshToken } })
    } catch { logout() }
  }, [refreshTokenApi, state.refreshToken, logout])

  const updateUser = useCallback((user: UserInfo) => {
    localStorage.setItem('ruyi_user_info', JSON.stringify(user))
    dispatch({ type: 'UPDATE_USER', payload: user })
  }, [])

  const hasRole = useCallback((role: string | string[]) => {
    if (!state.user?.roles?.length) return false
    if (Array.isArray(role)) return role.some((r) => state.user!.roles.includes(r))
    return state.user.roles.includes(role)
  }, [state.user])

  const hasPermission = useCallback((permission: string | string[]) => {
    if (!state.user?.permissions?.length) return false
    if (Array.isArray(permission)) return permission.some((p) => state.user!.permissions.includes(p))
    return state.user.permissions.includes(permission)
  }, [state.user])

  const value: AuthContextValue = { ...state, login, logout, refreshToken: refresh, updateUser, hasRole, hasPermission }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
