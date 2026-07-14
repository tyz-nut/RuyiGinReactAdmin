import type { LayoutConfig } from '@/core/layout'

export const appConfig = {
  name: '如意后台管理系统',
  version: '1.0.0',
  description: '基于 React + Antd 的通用后台管理框架',
}

export const layoutConfig: LayoutConfig = {
  title: '如意管理后台',
  logo: '如',
  headerHeight: 56,
  siderWidth: 220,
  siderCollapsedWidth: 64,
  fixedHeader: true,
  fixedSider: true,
  showFooter: false,
}

export default appConfig
