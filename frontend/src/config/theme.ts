import type { ThemeConfig } from 'antd'

/** 如意国风科技蓝 2.0 — 全深色科技主题 */
export const ruoyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#3b82f6',
    colorInfo: '#3b82f6',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    colorBgBase: '#060b14',
    colorBgContainer: '#0a1628',
    colorBgElevated: '#0f1d36',
    colorBgLayout: '#060b14',
    colorTextBase: '#e8edf5',
    colorText: '#c8d6e5',
    colorTextSecondary: '#8b9dc9',
    colorTextTertiary: '#5a7090',
    colorBorder: 'rgba(59,130,246,0.12)',
    colorBorderSecondary: 'rgba(59,130,246,0.08)',
    borderRadius: 8,
    borderRadiusLG: 12,
    fontFamily: '"Inter", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  components: {
    Layout: {
      headerBg: '#060b14', headerHeight: 56,
      siderBg: '#060b14', bodyBg: '#060b14',
      triggerBg: '#0a1628', triggerColor: '#8b9dc9',
    },
    Menu: {
      darkItemBg: '#060b14',
      darkSubMenuItemBg: '#0a1628',
      darkItemColor: '#6b82ab',
      darkItemHoverBg: 'rgba(59,130,246,0.12)',
      darkItemSelectedBg: 'rgba(59,130,246,0.18)',
      darkItemHoverColor: '#e8edf5',
      darkItemSelectedColor: '#ffffff',
      itemHeight: 42, itemMarginInline: 8,
      borderRadius: 8, itemBorderRadius: 8,
    },
    Card: {
      borderRadiusLG: 12,
      colorBgContainer: 'rgba(10,22,40,0.6)',
      boxShadowTertiary: '0 4px 24px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
    },
    Table: {
      headerBg: 'rgba(10,22,40,0.8)',
      rowHoverBg: 'rgba(59,130,246,0.08)',
      borderColor: 'rgba(59,130,246,0.08)',
      colorBgContainer: 'rgba(10,22,40,0.4)',
    },
    Progress: { defaultColor: '#3b82f6', remainingColor: 'rgba(59,130,246,0.08)' },
    Dropdown: { colorBgElevated: '#0f1d36', controlItemBgHover: 'rgba(59,130,246,0.12)' },
    Input: { colorBgContainer: 'rgba(10,22,40,0.5)', activeBorderColor: '#3b82f6' },
  },
}

export const cssVars = {
  primary: '#3b82f6', primaryDeep: '#0a1628', bgDark: '#060b14',
  bgElevated: '#0f1d36', siderBg: '#060b14',
  gold: '#c9962b', goldLight: '#f0d060', jade: '#10b981',
  textPrimary: '#e8edf5', textSecondary: '#8b9dc9',
  glassBg: 'rgba(10,22,40,0.5)', glassBorder: 'rgba(59,130,246,0.15)',
} as const
