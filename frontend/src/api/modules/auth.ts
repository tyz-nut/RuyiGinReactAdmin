import { api } from '@/api/request'
import type { LoginParams, LoginResult } from '@/core/auth'

export const authApi = {
  async login(params: LoginParams): Promise<LoginResult> {
    // Mock 登录
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token-' + Date.now(),
          userInfo: {
            id: 1,
            username: 'admin',
            nickname: '见龙',
            roles: ['admin'],
            permissions: ['*'],
          },
        })
      }, 500)
    })
  },

  async logout() {
    return api.post('/auth/logout')
  },

  async getUserInfo() {
    const res = await api.get('/auth/userinfo')
    return res.data
  },
}
