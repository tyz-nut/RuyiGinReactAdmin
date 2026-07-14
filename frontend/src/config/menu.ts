import type { MenuItem } from '@/core/layout'

export const menuConfig: MenuItem[] = [
  { key: '/dashboard', label: '首页概览', icon: 'DashboardOutlined', path: '/' },
  { key: '/user', label: '用户管理', icon: 'TeamOutlined', path: '/user' },
  { key: '/content', label: '内容管理', icon: 'FileTextOutlined', path: '/content' },
  { key: '/files', label: '文件管理', icon: 'FolderOutlined', path: '/files' },
  { key: '/settings', label: '系统设置', icon: 'SettingOutlined', path: '/settings' },
]

export default menuConfig
