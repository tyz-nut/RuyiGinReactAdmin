import { create } from 'zustand'
import type { UserInfo, AuthState } from './types'

interface AuthActions {
  login: (token: string, userInfo: UserInfo) => void
  logout: () => void
  setUserInfo: (info: Partial<UserInfo>) => void
  hasPermission: (perm: string) => boolean
}

const TOKEN_KEY = 'ruoyi_token'

function getStoredToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY) }
  catch { return null }
}

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
  token: getStoredToken(),
  userInfo: null,
  isLoggedIn: !!getStoredToken(),

  login(token: string, userInfo: UserInfo) {
    localStorage.setItem(TOKEN_KEY, token)
    set({ token, userInfo, isLoggedIn: true })
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null, userInfo: null, isLoggedIn: false })
  },

  setUserInfo(info: Partial<UserInfo>) {
    const prev = get().userInfo
    if (!prev) return
    set({ userInfo: { ...prev, ...info } })
  },

  hasPermission(perm: string) {
    const { userInfo } = get()
    if (!userInfo) return false
    return userInfo.permissions.includes(perm) || userInfo.roles.includes('admin')
  },
}))
