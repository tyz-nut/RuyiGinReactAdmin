import type { ReactNode } from 'react'
import type { MenuItem } from './types'
import * as Icons from '@ant-design/icons'
import { useAuthStore } from '@/core/auth'

type IconKeys = keyof typeof Icons

/** 根据字符串名获取 Antd 图标 */
function getIcon(name?: string): ReactNode {
  if (!name) return null
  const IconComp = (Icons as Record<string, React.ComponentType>)[name]
  return IconComp ? <IconComp /> : null
}

/** 过滤无权限菜单项 */
function filterByPermission(items: MenuItem[]): MenuItem[] {
  const { hasPermission } = useAuthStore.getState()
  return items
    .filter((item) => !item.hidden)
    .map((item) => ({
      ...item,
      children: item.children ? filterByPermission(item.children) : undefined,
    }))
    .filter((item) => {
      if (item.permission) return hasPermission(item.permission)
      return true
    })
}

/** 菜单配置 → Antd Menu items */
export function generateMenuItems(menuConfig: MenuItem[]): any[] {
  const filtered = filterByPermission(menuConfig)

  return filtered.map((item) => ({
    key: item.path || item.key,
    icon: getIcon(item.icon),
    label: item.label,
    children: item.children
      ? item.children.map((child) => ({
          key: child.path || child.key,
          label: child.label,
          icon: getIcon(child.icon),
        }))
      : undefined,
  }))
}
