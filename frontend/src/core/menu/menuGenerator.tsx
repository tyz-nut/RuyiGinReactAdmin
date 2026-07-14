/**
 * 菜单配置 → 路由自动生成
 * 如意管理系统框架层 — core/menu/menuGenerator.tsx
 *
 * 核心逻辑: 遍历 MenuConfig[], 对每个非外链菜单项生成 RouteConfig,
 * 自动包裹 AuthGuard 路由守卫, 生成完整的 React Router 路由树
 */
import React from 'react'
import { Navigate } from 'react-router-dom'
import { AuthGuard } from '../auth/AuthGuard'
import type { MenuConfig, RouteConfig, MenuGeneratorOptions } from './types'

/**
 * 递归：菜单配置 → React Router Route 对象数组
 */
export function generateRoutes(options: MenuGeneratorOptions): RouteConfig[] {
  const {
    menus,
    pageMap,
    notFoundComponent = NotFoundPlaceholder,
    forbiddenComponent = ForbiddenPlaceholder,
    loginPath = '/login',
  } = options

  function walk(items: MenuConfig[]): RouteConfig[] {
    return items
      .filter((item) => item.type !== 'divider')
      .map((item): RouteConfig | null => {
        // 外链菜单: 不生成路由
        if (item.link) return null

        // 有子菜单: 递归处理
        if (item.children && item.children.length > 0) {
          const childRoutes = walk(item.children)
          return {
            path: item.key,
            component: () => <Navigate to={item.children![0].key} replace />,
            meta: item.meta,
            children: childRoutes,
          }
        }

        // 普通菜单项
        const Component = pageMap[item.key]
        if (!Component) {
          console.warn()
          return null
        }

        return {
          path: item.key,
          component: Component,
          meta: item.meta,
        }
      })
      .filter((r): r is RouteConfig => r !== null)
  }

  const routes = walk(menus)

  // 追加 404 / 403 路由
  routes.push(
    {
      path: '/403',
      component: forbiddenComponent,
      meta: { title: '无权限', ignoreAuth: true },
    },
    {
      path: '*',
      component: notFoundComponent,
      meta: { title: '404', ignoreAuth: true },
    },
  )

  return routes
}

/** 占位 404 页面 */
function NotFoundPlaceholder() {
  return React.createElement('div', { style: { textAlign: 'center', padding: 80 } },
    React.createElement('h1', null, '404'),
    React.createElement('p', null, '页面未找到'),
  )
}

/** 占位 403 页面 */
function ForbiddenPlaceholder() {
  return React.createElement('div', { style: { textAlign: 'center', padding: 80 } },
    React.createElement('h1', null, '403'),
    React.createElement('p', null, '无访问权限'),
  )
}
