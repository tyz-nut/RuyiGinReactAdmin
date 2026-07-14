/**
 * 菜单系统 - 统一导出
 * 如意管理系统框架层 — core/menu/index.ts
 */
export { MenuRenderer } from './MenuRenderer'
export { generateRoutes, generateRoutes as createRoutesFromMenu } from './menuGenerator'
export { defaultMenuConfig, flattenMenuKeys } from './menuConfig'
export type { MenuConfig, RouteConfig, MenuGeneratorOptions } from './types'
