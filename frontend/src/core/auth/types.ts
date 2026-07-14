/** 认证相关类型 */
export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar?: string
  roles: string[]
  permissions: string[]
}

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

export interface AuthState {
  token: string | null
  userInfo: UserInfo | null
  isLoggedIn: boolean
}
