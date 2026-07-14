import { api } from '@/api/request'
import type { StatCard, ActivityItem, VisitsData } from '@/api/mock/dashboard'

/** 在真实 API 就绪前，使用 mock */
const USE_MOCK = true

export const dashboardApi = {
  async getStats(): Promise<StatCard[]> {
    if (USE_MOCK) {
      const { mockGetStats } = await import('@/api/mock/dashboard')
      return mockGetStats()
    }
    const res = await api.get<StatCard[]>('/dashboard/stats')
    return res.data
  },

  async getVisits(): Promise<VisitsData> {
    if (USE_MOCK) {
      const { mockGetVisits } = await import('@/api/mock/dashboard')
      return mockGetVisits()
    }
    const res = await api.get<VisitsData>('/dashboard/visits')
    return res.data
  },

  async getActivities(): Promise<ActivityItem[]> {
    if (USE_MOCK) {
      const { mockGetActivities } = await import('@/api/mock/dashboard')
      return mockGetActivities()
    }
    const res = await api.get<ActivityItem[]>('/dashboard/activities')
    return res.data
  },
}
