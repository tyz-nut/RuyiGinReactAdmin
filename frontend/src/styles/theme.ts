import type { ThemeConfig } from 'antd'

/**
 * 如意国风科技蓝主题
 * — 主色调: 科技蓝 #1668dc → 渐变至 #0a2e6d
 * — 辅助色: 国风赤金 #c9962b / 如意青 #1a7878
 * — 背景: 极淡蓝灰层叠
 */
export const ruoyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1668dc',
    colorInfo: '#1668dc',
    colorSuccess: '#1a7878',
    colorWarning: '#c9962b',
    colorError: '#c0392b',
    colorBgBase: '#f0f4fa',
    borderRadius: 6,
    fontFamily:
      '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  components: {
    Layout: {
      headerBg: '#0a1f44',
      headerHeight: 56,
      headerColor: '#ffffff',
      siderBg: '#0e2a5c',
      bodyBg: '#eef3fb',
    },
    Menu: {
      darkItemBg: '#0e2a5c',
      darkSubMenuItemBg: '#08213f',
      darkItemColor: '#a8c4ec',
      darkItemHoverBg: '#13409a',
      darkItemSelectedBg: '#1668dc',
      darkItemHoverColor: '#ffffff',
      darkItemSelectedColor: '#ffffff',
    },
    Card: {
      borderRadiusLG: 8,
    },
  },
}

/** 国风科技蓝 CSS 变量（供非 antd 组件使用） */
export const cssVars = {
  primary: '#1668dc',
  primaryDeep: '#0a2e6d',
  bgDark: '#0a1f44',
  siderBg: '#0e2a5c',
  gold: '#c9962b',
  jade: '#1a7878',
} as const
