/**
 * 默认插槽实现 - Header / Sider / Content / Footer
 * 如意管理系统框架层 — core/layout/defaultSlots.tsx
 */
import React, { useState } from 'react'
import { Layout, Menu, Avatar, Space, Typography, Badge, Dropdown } from 'antd'
import {
  DashboardOutlined, TeamOutlined, FileTextOutlined,
  SettingOutlined, BellOutlined, UserOutlined, LogoutOutlined,
  SearchOutlined, FolderOutlined, MenuFoldOutlined, MenuUnfoldOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import type { SlotRenderProps } from './types'

const { Header: AntHeader, Sider: AntSider, Content: AntContent, Footer: AntFooter } = Layout

// ─── 默认侧边栏 ──────────────────────────────
export const DefaultSider: React.FC<SlotRenderProps> = ({ collapsed, onCollapse }) => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { key: '/', icon: <DashboardOutlined />, label: '首页概览' },
    { key: '/users', icon: <TeamOutlined />, label: '用户管理' },
    { key: '/articles', icon: <FileTextOutlined />, label: '内容管理' },
    { key: '/files', icon: <FolderOutlined />, label: '文件管理' },
    { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
  ]

  return (
    <AntSider
      collapsible collapsed={collapsed} onCollapse={onCollapse}
      width={220} collapsedWidth={64}
      theme="dark"
      style={{ height: '100vh', overflow: 'hidden' }}
    >
      <div style={{
        height: 56, display: 'flex', alignItems: 'center', gap: 8,
        padding: collapsed ? '0 0 0 18px' : '0 16px', overflow: 'hidden',
        background: 'rgba(0,0,0,0.15)', borderBottom: '1px solid rgba(201,150,43,0.08)',
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg, #c9962b, #ecc94b)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, color: '#0a1f44', fontWeight: 700, flexShrink: 0,
          boxShadow: '0 0 8px rgba(201,150,43,0.35)',
        }}>如</div>
        {!collapsed && <span style={{ color: '#fff', fontSize: 15, fontWeight: 600, letterSpacing: 1 }}>如意管理后台</span>}
      </div>
      <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]}
        items={menuItems} onClick={({ key }) => navigate(key)}
        style={{ borderRight: 0, paddingTop: 4 }} />
    </AntSider>
  )
}

// ─── 默认顶栏 ────────────────────────────────
export const DefaultHeader: React.FC<SlotRenderProps> = ({ collapsed, onCollapse }) => {
  return (
    <AntHeader style={{
      height: 56, lineHeight: '56px', padding: '0 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
    }}>
      <Space size="large">
        {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
          style: { color: '#a8c4ec', fontSize: 18, cursor: 'pointer' },
          onClick: () => onCollapse(!collapsed),
        })}
        <Typography.Text style={{ color: '#a8c4ec', fontSize: 13 }}>
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
        </Typography.Text>
        <Typography.Text style={{ color: '#a8c4ec', fontSize: 13 }}>欢迎回来</Typography.Text>
      </Space>
      <Space size="middle">
        <SearchOutlined style={{ color: '#a8c4ec', fontSize: 16, cursor: 'pointer' }} />
        <Badge count={5} offset={[-2, 2]}>
          <BellOutlined style={{ color: '#a8c4ec', fontSize: 16, cursor: 'pointer' }} />
        </Badge>
        <Dropdown menu={{ items: [
          { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
          { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
        ]}} placement="bottomRight">
          <Space style={{ cursor: 'pointer' }}>
            <Avatar size={28} style={{ background: '#c9962b', color: '#0a1f44', fontWeight: 600 }}>管</Avatar>
            <Typography.Text style={{ color: '#fff', fontSize: 13 }}>管理员</Typography.Text>
          </Space>
        </Dropdown>
      </Space>
    </AntHeader>
  )
}

// ─── 默认内容区 ──────────────────────────────
export const DefaultContent: React.FC<SlotRenderProps> = () => (
  <AntContent style={{ flex: 1, overflow: 'auto', background: 'transparent' }}>
    <Outlet />
  </AntContent>
)

// ─── 默认底部 ────────────────────────────────
export const DefaultFooter: React.FC<SlotRenderProps> = () => (
  <AntFooter style={{
    textAlign: 'center', padding: '12px 50px',
    background: 'rgba(10,31,68,0.03)', borderTop: '1px solid rgba(22,104,220,0.08)',
  }}>
    <Typography.Text style={{ color: 'rgba(10,31,68,0.45)', fontSize: 12 }}>
      如意管理系统 ©{new Date().getFullYear()} · Powered by Ruyi Framework
    </Typography.Text>
  </AntFooter>
)
