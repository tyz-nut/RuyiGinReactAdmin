/**
 * 全局 AppLayout — 四槽插槽式布局
 * 根据 LayoutProvider 注册的插槽渲染 header/sider/content/footer
 * 如意管理系统框架层 — core/layout/AppLayout.tsx
 */
import React, { useState } from 'react'
import { Layout } from 'antd'
import { useLayoutContext } from './LayoutProvider'
import type { LayoutConfig } from './types'

interface AppLayoutProps {
  /** Layout 配置(侧边栏宽度等) */
  config?: LayoutConfig
  /** 额外内容(注入到 content 区域内部) */
  children?: React.ReactNode
}

export const AppLayout: React.FC<AppLayoutProps> = ({ config, children }) => {
  const { getSlot } = useLayoutContext()
  const [collapsed, setCollapsed] = useState(config?.defaultCollapsed ?? false)

  const siderWidth = config?.siderWidth ?? 220
  const siderCollapsedWidth = config?.siderCollapsedWidth ?? 64
  const headerHeight = config?.headerHeight ?? 56
  const showFooter = config?.showFooter ?? false

  const slotProps = { collapsed, onCollapse: setCollapsed }

  const HeaderSlot = getSlot('header')
  const SiderSlot = getSlot('sider')
  const ContentSlot = getSlot('content')
  const FooterSlot = getSlot('footer')

  return (
    <Layout style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* 侧边栏插槽 */}
      <SiderSlot {...slotProps} />

      <Layout>
        {/* 顶栏插槽 */}
        <HeaderSlot {...slotProps} />

        {/* 内容区插槽 */}
        <ContentSlot {...slotProps}>
          {children}
        </ContentSlot>

        {/* 底部插槽(可选) */}
        {showFooter && <FooterSlot {...slotProps} />}
      </Layout>
    </Layout>
  )
}
