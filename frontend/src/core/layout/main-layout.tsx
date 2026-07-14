import { useState } from 'react'
import { Layout, Menu } from 'antd'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import type { MenuItem, LayoutConfig, LayoutSlots } from './types'
import { generateMenuItems } from './menu-generator'
import { cssVars } from '@/config/theme'

const { Header, Sider, Content } = Layout

interface Props {
  config: LayoutConfig
  menuItems: MenuItem[]
  slots?: LayoutSlots
}

/** 通用后台管理布局 — 根据配置渲染，插槽机制支持定制 */
export default function MainLayout({ config, menuItems, slots }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const menus = generateMenuItems(menuItems)

  return (
    <Layout style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: 'transparent' }}>
      <Sider
        collapsible collapsed={collapsed}
        trigger={null}
        width={config.siderWidth}
        collapsedWidth={config.siderCollapsedWidth}
        theme="dark"
        style={{
          height: '100vh', overflow: 'hidden',
          borderRight: '1px solid rgba(59,130,246,0.1)',
          zIndex: 2,
          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Logo区 */}
        <div style={{
          height: 56, display: 'flex', alignItems: 'center', gap: 8,
          padding: collapsed ? '0 0 0 18px' : '0 16px',
          borderBottom: '1px solid rgba(59,130,246,0.1)',
          overflow: 'hidden', whiteSpace: 'nowrap',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, color: '#fff', fontWeight: 700,
            boxShadow: '0 2px 12px rgba(59,130,246,0.4)',
          }}>
            {config.logo || config.title.charAt(0)}
          </div>
          <span style={{
            color: '#e8edf5', fontSize: 15, fontWeight: 600, letterSpacing: 1,
            opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto',
            overflow: 'hidden', whiteSpace: 'nowrap',
            transition: 'opacity 0.3s, width 0.3s',
          }}>
            {config.title}
          </span>
        </div>

        {slots?.siderTop}

        <Menu
          theme="dark" mode="inline"
          selectedKeys={[location.pathname]}
          items={menus}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, paddingTop: 6 }}
        />

        {slots?.siderBottom}

        {/* 折叠触发器 */}
        <div onClick={() => setCollapsed(!collapsed)} style={{
          position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(59,130,246,0.15)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#8b9dc9', fontSize: 14,
          border: '1px solid rgba(59,130,246,0.2)',
        }}>
          {collapsed ? '→' : '←'}
        </div>
      </Sider>

      <Layout style={{ zIndex: 1, background: 'transparent' }}>
        <Header style={{
          height: config.headerHeight, lineHeight: `${config.headerHeight}px`,
          padding: '0 20px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexShrink: 0,
          background: cssVars.bgDark,
          borderBottom: '1px solid rgba(59,130,246,0.1)',
          position: config.fixedHeader ? 'sticky' : 'relative',
          top: 0, zIndex: 10,
        }}>
          <div>{slots?.headerLeft}</div>
          <div>{slots?.headerRight}</div>
        </Header>

        <div className="ruoyi-gold-line" style={{ flexShrink: 0 }} />

        <Content style={{ flex: 1, overflow: 'auto', background: 'transparent', position: 'relative', zIndex: 1 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
