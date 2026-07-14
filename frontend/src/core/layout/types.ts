import type { ReactNode, ComponentType } from 'react'

/** 菜单配置项 */
export interface MenuItem {
  key: string
  label: string
  icon?: string
  path?: string
  permission?: string
  children?: MenuItem[]
  hidden?: boolean
}

/** Layout 插槽配置 */
export interface LayoutSlots {
  headerLeft?: ReactNode
  headerRight?: ReactNode
  siderTop?: ReactNode
  siderBottom?: ReactNode
  footer?: ReactNode
}

/** 布局全局配置 */
export interface LayoutConfig {
  title: string
  logo?: string
  headerHeight: number
  siderWidth: number
  siderCollapsedWidth: number
  fixedHeader: boolean
  fixedSider: boolean
  showFooter: boolean
  slots?: LayoutSlots
}
