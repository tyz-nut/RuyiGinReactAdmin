import type { RouteObject } from 'react-router-dom'

export interface ModuleRoute {
  path: string
  meta?: {
    title?: string
    icon?: string
    permission?: string
    hidden?: boolean
  }
  element?: React.ReactNode
  children?: RouteObject[]
}

/**
 * 业务模块路由 → 扁平路由列表
 * 每个 pages/<module>/route.tsx 导出一个 ModuleRoute 数组
 */
export function mergeRoutes(...modules: RouteObject[][]): RouteObject[] {
  return modules.flat()
}
