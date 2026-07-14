/**
 * 菜单配置示例 和 预设菜单
 * 如意管理系统框架层 — core/menu/menuConfig.ts
 *
 * 业务项目复制此目录后，只需修改此文件即可驱动整个菜单+路由系统
 */
import type { MenuConfig } from './types'
import {
  DashboardOutlined, TeamOutlined, FileTextOutlined,
  SettingOutlined, FolderOutlined, SafetyOutlined,
  AppstoreOutlined, ApiOutlined,
} from '@ant-design/icons'

/**
 * 默认菜单配置(示例)
 * 业务方替换为自己的菜单结构即可
 */
export const defaultMenuConfig: MenuConfig[] = [
  {
    key: '/',
    label: '首页概览',
    icon: <DashboardOutlined />,
    meta: { title: '首页概览', icon: 'DashboardOutlined', sort: 0 },
  },
  {
    key: '/system',
    label: '系统管理',
    icon: <SettingOutlined />,
    meta: { title: '系统管理', roles: ['admin'], sort: 100 },
    children: [
      {
        key: '/system/users',
        label: '用户管理',
        icon: <TeamOutlined />,
        meta: { title: '用户管理', permissions: ['system:user:list'], sort: 1 },
      },
      {
        key: '/system/roles',
        label: '角色管理',
        icon: <SafetyOutlined />,
        meta: { title: '角色管理', permissions: ['system:role:list'], sort: 2 },
      },
      {
        key: '/system/menus',
        label: '菜单管理',
        icon: <AppstoreOutlined />,
        meta: { title: '菜单管理', permissions: ['system:menu:list'], sort: 3 },
      },
    ],
  },
  {
    key: '/content',
    label: '内容管理',
    icon: <FileTextOutlined />,
    meta: { title: '内容管理', sort: 200 },
    children: [
      {
        key: '/content/articles',
        label: '文章管理',
        meta: { title: '文章管理', permissions: ['content:article:list'], sort: 1 },
      },
      {
        key: '/content/categories',
        label: '分类管理',
        meta: { title: '分类管理', permissions: ['content:category:list'], sort: 2 },
      },
    ],
  },
  {
    key: '/files',
    label: '文件管理',
    icon: <FolderOutlined />,
    meta: { title: '文件管理', permissions: ['file:list'], sort: 300 },
  },
  {
    key: '/api',
    label: '接口文档',
    icon: <ApiOutlined />,
    link: 'http://localhost:8080/swagger/index.html',
    meta: { title: '接口文档', sort: 500 },
  },
]

/**
 * 将菜单配置拍平为 key -> path 的映射，用于匹配路由
 */
export function flattenMenuKeys(menus: MenuConfig[]): string[] {
  const keys: string[] = []
  const walk = (items: MenuConfig[]) => {
    items.forEach((item) => {
      keys.push(item.key)
      if (item.children) walk(item.children)
    })
  }
  walk(menus)
  return keys
}
