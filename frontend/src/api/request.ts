import { message } from 'antd'
import { useAuthStore } from '@/core/auth'
import type { ApiResponse } from '@/types/api'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

interface RequestConfig extends Omit<RequestInit, 'body'> {
  params?: Record<string, string | number>
  body?: unknown
  /** 跳过错误提示 */
  silent?: boolean
}

/** 通用请求 — 自动注入 Token、统一错误处理 */
export async function request<T = unknown>(
  path: string,
  config: RequestConfig = {}
): Promise<ApiResponse<T>> {
  const { params, body, silent, ...rest } = config
  const { token, logout } = useAuthStore.getState()

  // 拼接查询参数
  let url = `${BASE_URL}${path}`
  if (params) {
    const qs = new URLSearchParams(
      Object.entries(params).map(([k, v]) => [k, String(v)])
    ).toString()
    if (qs) url += `?${qs}`
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(rest.headers as Record<string, string>),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  try {
    const res = await fetch(url, {
      ...rest,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
    const data: ApiResponse<T> = await res.json()

    // 101: token 过期
    if (data.code === 101) {
      logout()
      window.location.href = '/login'
      throw new Error('Token expired')
    }

    if (data.code !== 200 && !silent) {
      message.error(data.message || '请求失败')
    }

    return data
  } catch (err: any) {
    if (!silent && err.name !== 'AbortError') {
      message.error(err.message || '网络错误')
    }
    throw err
  }
}

/** 便捷方法 */
export const api = {
  get<T>(path: string, config?: RequestConfig) {
    return request<T>(path, { ...config, method: 'GET' })
  },
  post<T>(path: string, body?: unknown, config?: RequestConfig) {
    return request<T>(path, { ...config, method: 'POST', body })
  },
  put<T>(path: string, body?: unknown, config?: RequestConfig) {
    return request<T>(path, { ...config, method: 'PUT', body })
  },
  delete<T>(path: string, config?: RequestConfig) {
    return request<T>(path, { ...config, method: 'DELETE' })
  },
}
