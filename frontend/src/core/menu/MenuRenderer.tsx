/**
 * 菜单渲染组件 - 根据 MenuConfig 渲染 Antd Menu
 * 如意管理系统框架层 — core/menu/MenuRenderer.tsx
 *
 * 特点:
 * 1. 自动处理 icon (支持 ReactNode 和字符串)
 * 2. 自动跳过 divider 类型
 * 3. 递归处理子菜单
 * 4. 外链在新窗口打开
 * 5. 支持权限过滤(自动隐藏无权限菜单)
 */
import React, { useMemo } from 'react'
import { Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { usePermission } from '../auth/usePermission'
import type { MenuConfig } from './types'

interface MenuRendererProps extends Omit<MenuProps, 'items'> {
  /** 菜单配置 */
  menus: MenuConfig[]
  /** 是否开启权限过滤(自动隐藏无权限菜单) */
  enableAuth?: boolean
}

export const MenuRenderer: React.FC<MenuRendererProps> = ({
  menus, enableAuth = true, ...menuProps
}) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { check } = usePermission()

  /** 将 MenuConfig 转为 Antd Menu items */
  const antdItems = useMemo(() => {
    function convert(items: MenuConfig[]): MenuProps['items'] {
      return items
        .filter((item) => {
          // divider 不渲染
          if (item.type === 'divider') return false
          // 权限过滤
          if (enableAuth && item.meta) {
            const { roles, permissions } = item.meta
            if (roles || permissions) {
              return check({ permissions: permissions ?? [], roles: roles ?? [], mode: 'some', roleMode: 'some' })
            }
          }
          return !item.meta?.hidden
        })
        .map((item) => ({
          key: item.key,
          icon: item.icon as React.ReactNode,
          label: item.label,
          children: item.children ? convert(item.children) : undefined,
          type: item.type as MenuProps['items'][number] extends { type?: infer T } ? T : never,
          disabled: item.disabled,
        }))
    }
    return convert(menus)
  }, [menus, enableAuth, check])

  /** 点击处理: 外链新开窗口, 内链路由跳转 */
  const handleClick: MenuProps['onClick'] = (info) => {
    const found = findMenuItem(menus, info.key)
    if (found?.link) {
      window.open(found.link, '_blank')
      return
    }
    navigate(info.key)
  }

  return (
    <Menu
      {...menuProps}
      items={antdItems}
      selectedKeys={[location.pathname]}
      onClick={handleClick}
    />
  )
}

/** 递归查找菜单项 */
function findMenuItem(items: MenuConfig[], key: string): MenuConfig | null {
  for (const item of items) {
    if (item.key === key) return item
    if (item.children) {
      const found = findMenuItem(item.children, key)
      if (found) return found
    }
  }
  return null
}
