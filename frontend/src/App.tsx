import { Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '@/core/layout'
import { menuConfig, layoutConfig } from '@/config'

// 业务路由 — 每个模块独立 route.tsx
import dashboardRoutes from '@/pages/dashboard/route'
import userRoutes from '@/pages/user/route'

/** 所有业务页面路由 */
const pageRoutes = [
  ...dashboardRoutes,
  ...userRoutes,
]

export default function App() {
  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <Routes>
        {/* 登录页（无需布局） */}
        {/* <Route path="/login" element={<LoginPage />} /> */}

        {/* 主布局 — 配置菜单 + 插槽 */}
        <Route element={
          <MainLayout
            config={layoutConfig}
            menuItems={menuConfig}
            slots={{
              headerLeft: (
                <span style={{ color: '#6b82ab', fontSize: 13 }}>
                  {new Date().toLocaleDateString('zh-CN', {
                    year: 'numeric', month: 'long', day: 'numeric', weekday: 'short',
                  })}
                  <span style={{ marginLeft: 16, color: '#8b9dc9' }}>欢迎回来，见龙</span>
                </span>
              ),
            }}
          />
        }>
          {/* 所有业务页面 */}
          {pageRoutes.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  )
}
