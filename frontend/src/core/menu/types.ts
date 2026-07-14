/**
 * 菜单系统 - 类型定义
 * 如意管理系统框架层 — core/menu/types.ts
 */
import type React from 'react'
import type { RouteMeta } from '../auth/types'

/** 菜单项配置 - 驱动菜单渲染和路由生成 */
export interface MenuConfig {
  /** 唯一标识(对应路由 path) */
  key: string
  /** 菜单显示名称 */
  label: string
  /** 图标(Antd Icon 组件 或 字符串标识) */
  icon?: React.ReactNode | string
  /** 子菜单 */
  children?: MenuConfig[]
  /** 路由元信息 */
  meta?: RouteMeta
  /** 菜单类型: 'menu'=菜单项, 'group'=分组(不可点击), 'divider'=分割线 */
  type?: 'menu' | 'group' | 'divider'
  /** 是否禁用 */
  disabled?: boolean
  /** 外部链接 */
  link?: string
}

/** 路由配置 - 从菜单配置生成的完整路由 */
export interface RouteConfig {
  /** 路由路径 */
  path: string
  /** 页面组件 */
  component: React.ComponentType
  /** 路由元信息 */
  meta?: RouteMeta
  /** 子路由 */
  children?: RouteConfig[]
  /** 重定向 */
  redirect?: string
}

/** 菜单生成器选项 */
export interface MenuGeneratorOptions {
  /** 菜单配置数组 */
  menus: MenuConfig[]
  /** 页面组件映射: key -> Component */
  pageMap: Record<string, React.ComponentType>
  /** 404 页面组件 */
  notFoundComponent?: React.ComponentType
  /** 403 页面组件 */
  forbiddenComponent?: React.ComponentType
  /** 登录页路径 */
  loginPath?: string
}
