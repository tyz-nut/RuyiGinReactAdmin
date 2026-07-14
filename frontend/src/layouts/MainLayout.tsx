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
    <Layout style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* ===== 左侧固定宽度 · 玻璃侧边栏 ===== */}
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
          boxShadow:
            '2px 0 12px rgba(10, 31, 68, 0.10),' +
            '8px 0 32px rgba(10, 31, 68, 0.04)',
        }}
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
            background: 'rgba(0,0,0,0.15)',
            borderBottom: '1px solid rgba(201, 150, 43, 0.08)',
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #c9962b, #ecc94b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              color: '#0a1f44',
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: '0 0 8px rgba(201, 150, 43, 0.35)',
            }}
          >
            如
          </div>
          {!collapsed && (
            <span style={{ color: '#fff', fontSize: 15, fontWeight: 600, letterSpacing: 1 }}>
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
          style={{ borderRight: 0, paddingTop: 4 }}
        />
      </Sider>

      <Layout>
        {/* ===== 顶部固定高度 · 玻璃顶栏 ===== */}
        <Header
          style={{
            height: 56,
            lineHeight: '56px',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
            boxShadow:
              '0 2px 8px rgba(10, 31, 68, 0.08),' +
              '0 4px 16px rgba(10, 31, 68, 0.04)',
          }}
        >
          {/* 左侧: 标题 */}
          <Space size="large">
            <Typography.Text style={{ color: '#a8c4ec', fontSize: 13 }}>
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Typography.Text>
            <Typography.Text style={{ color: '#a8c4ec', fontSize: 13 }}>
              欢迎回来，见龙
            </Typography.Text>
          </Space>

          {/* 右侧: 操作区 */}
          <Space size="middle">
            <SearchOutlined style={{ color: '#a8c4ec', fontSize: 16, cursor: 'pointer' }} />
            <Badge count={5} offset={[-2, 2]}>
              <BellOutlined style={{ color: '#a8c4ec', fontSize: 16, cursor: 'pointer' }} />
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
                  size={28}
                  style={{ background: '#c9962b', color: '#0a1f44', fontWeight: 600 }}
                >
                  见
                </Avatar>
                <Typography.Text style={{ color: '#fff', fontSize: 13 }}>见龙</Typography.Text>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* 国风金线 */}
        <div className="ruoyi-gold-line" />

        {/* ===== 内容区: 自适应 + 滚动 + 背景透明透出网格 ===== */}
        <Content
          style={{
            flex: 1,
            overflow: 'auto',
            background: 'transparent',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
