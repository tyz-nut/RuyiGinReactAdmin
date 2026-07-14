import { useState } from 'react'
import { Layout, Menu, Avatar, Space, Typography, Badge, Dropdown } from 'antd'
import {
  DashboardOutlined,
  TeamOutlined,
  FileTextOutlined,
  SettingOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SearchOutlined,
  FolderOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { cssVars } from '@/styles/theme'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '首页概览' },
  { key: '/users', icon: <TeamOutlined />, label: '用户管理' },
  { key: '/articles', icon: <FileTextOutlined />, label: '内容管理' },
  { key: '/files', icon: <FolderOutlined />, label: '文件管理' },
  { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
]

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <Layout style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      {/* ===== 左侧深色侧栏 ===== */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        width={220}
        collapsedWidth={64}
        theme="dark"
        style={{
          height: '100vh',
          overflow: 'hidden',
          borderRight: '1px solid rgba(59,130,246,0.1)',
          zIndex: 2,
        }}
        trigger={null}
      >
        {/* Logo 区 */}
        <div
          style={{
            height: 56,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: collapsed ? '0 0 0 18px' : '0 16px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            borderBottom: '1px solid rgba(59,130,246,0.1)',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: `linear-gradient(135deg, #3b82f6, #6366f1)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              color: '#fff',
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: '0 2px 12px rgba(59,130,246,0.4)',
            }}
          >
            如
          </div>
          {!collapsed && (
            <span style={{
              color: '#e8edf5',
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: 1,
              transition: 'opacity 0.3s',
            }}>
              如意管理后台
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, paddingTop: 6 }}
        />

        {/* 折叠触发器 */}
        <div
          onClick={() => setCollapsed(!collapsed)}
          style={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'rgba(59,130,246,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#8b9dc9',
            fontSize: 14,
            transition: 'all 0.3s',
            border: '1px solid rgba(59,130,246,0.2)',
          }}
        >
          {collapsed ? '→' : '←'}
        </div>
      </Sider>

      <Layout style={{ zIndex: 1 }}>
        {/* ===== 顶部固定 ===== */}
        <Header
          style={{
            height: 56,
            lineHeight: '56px',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
            background: cssVars.bgDark,
            borderBottom: '1px solid rgba(59,130,246,0.1)',
          }}
        >
          <Space size="large">
            <Typography.Text style={{ color: '#6b82ab', fontSize: 13 }}>
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                weekday: 'short',
              })}
            </Typography.Text>
            <Typography.Text style={{ color: '#8b9dc9', fontSize: 13 }}>
              欢迎回来，见龙
            </Typography.Text>
          </Space>

          <Space size="middle">
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(59,130,246,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s',
              border: '1px solid rgba(59,130,246,0.15)',
            }}>
              <SearchOutlined style={{ color: '#8b9dc9', fontSize: 14 }} />
            </div>
            <Badge count={5} size="small" offset={[-2, 2]}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'rgba(245,158,11,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
                border: '1px solid rgba(245,158,11,0.15)',
              }}>
                <BellOutlined style={{ color: '#f59e0b', fontSize: 14 }} />
              </div>
            </Badge>
            <Dropdown
              menu={{
                items: [
                  { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
                  { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
                ],
              }}
              placement="bottomRight"
            >
              <Space style={{ cursor: 'pointer' }}>
                <Avatar
                  size={30}
                  style={{
                    background: `linear-gradient(135deg, #3b82f6, #6366f1)`,
                    color: '#fff',
                    fontWeight: 600,
                    boxShadow: '0 2px 8px rgba(59,130,246,0.3)',
                  }}
                >
                  见
                </Avatar>
                <Typography.Text style={{ color: '#c8d6e5', fontSize: 13 }}>见龙</Typography.Text>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* 国风金线呼吸 */}
        <div className="ruoyi-gold-line" />

        {/* ===== 内容区 ===== */}
        <Content
          style={{
            flex: 1,
            overflow: 'auto',
            background: 'transparent',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
