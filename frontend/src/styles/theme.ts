import type { ThemeConfig } from 'antd'

/**
 * 如意国风科技蓝 · 玻璃拟态主题
 * — 主色调: 科技蓝 #1668dc → 渐变至 #0a2e6d
 * — 辅助色: 国风赤金 #c9962b / 如意青 #1a7878
 * — 玻璃拟态: 半透明背景 + backdrop-filter + 多层深度阴影
 */
export const ruoyiTheme: ThemeConfig = {
  token: {
    // ═══ 主色体系（不变） ═══
    colorPrimary: '#1668dc',
    colorInfo: '#1668dc',
    colorSuccess: '#1a7878',
    colorWarning: '#c9962b',
    colorError: '#c0392b',

    // ═══ 玻璃基底 — 冷调微透蓝灰 ═══
    colorBgBase: '#e4ecf8',

    // ═══ 容器背景 → 半透明毛玻璃 ═══
    colorBgContainer: 'rgba(255, 255, 255, 0.52)',

    // ═══ 悬浮层背景 → 更强的玻璃质感 ═══
    colorBgElevated: 'rgba(255, 255, 255, 0.78)',

    // ═══ 微妙的玻璃边框 ═══
    colorBorder: 'rgba(22, 104, 220, 0.10)',
    colorBorderSecondary: 'rgba(22, 104, 220, 0.06)',

    // ═══ 填充色 — 微妙的蓝调 ═══
    colorFillAlter: 'rgba(22, 104, 220, 0.04)',
    colorFillContent: 'rgba(22, 104, 220, 0.06)',

    // ═══ 玻璃拟态专属多层阴影（3D微透视） ═══
    boxShadow:
      '0 1px 3px rgba(10, 31, 68, 0.08),' +
      '0 4px 12px rgba(10, 31, 68, 0.06),' +
      '0 8px 32px rgba(10, 31, 68, 0.04),' +
      'inset 0 1px 0 rgba(255,255,255,0.6)',

    boxShadowSecondary:
      '0 2px 6px rgba(10, 31, 68, 0.10),' +
      '0 6px 20px rgba(10, 31, 68, 0.08),' +
      '0 12px 40px rgba(10, 31, 68, 0.05),' +
      'inset 0 1px 0 rgba(255,255,255,0.7)',

    borderRadius: 8,

    fontFamily:
      '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
  },

  components: {
    Layout: {
      headerBg: 'rgba(10, 31, 68, 0.85)',
      headerHeight: 56,
      headerColor: '#ffffff',
      siderBg: 'rgba(14, 42, 92, 0.80)',
      bodyBg: 'transparent',
      triggerBg: 'rgba(14, 42, 92, 0.70)',
      triggerColor: '#a8c4ec',
    },

    Menu: {
      darkItemBg: 'transparent',
      darkSubMenuItemBg: 'rgba(8, 33, 63, 0.55)',
      darkItemColor: '#a8c4ec',
      darkItemHoverBg: 'rgba(19, 64, 154, 0.45)',
      darkItemSelectedBg: 'rgba(22, 104, 220, 0.65)',
      darkItemHoverColor: '#ffffff',
      darkItemSelectedColor: '#ffffff',
      itemBg: 'rgba(255, 255, 255, 0.72)',
      subMenuItemBg: 'rgba(255, 255, 255, 0.55)',
    },

    Card: {
      borderRadiusLG: 12,
      boxShadow:
        '0 2px 8px rgba(10, 31, 68, 0.07),' +
        '0 6px 24px rgba(10, 31, 68, 0.05),' +
        '0 12px 48px rgba(10, 31, 68, 0.03),' +
        'inset 0 1px 0 rgba(255,255,255,0.7)',
      paddingLG: 20,
    },

    Table: {
      headerBg: 'rgba(22, 104, 220, 0.06)',
      rowHoverBg: 'rgba(22, 104, 220, 0.04)',
      borderColor: 'rgba(22, 104, 220, 0.08)',
    },

    Input: {
      activeBorderColor: '#1668dc',
      hoverBorderColor: 'rgba(22, 104, 220, 0.35)',
      activeShadow: '0 0 0 2px rgba(22, 104, 220, 0.12)',
    },

    Tag: {
      defaultBg: 'rgba(22, 104, 220, 0.06)',
      defaultColor: '#1668dc',
    },

    Modal: {
      contentBg: 'rgba(255, 255, 255, 0.82)',
      headerBg: 'rgba(255, 255, 255, 0.60)',
    },

    Progress: {
      remainingColor: 'rgba(22, 104, 220, 0.08)',
    },
  },
}

/** 国风科技蓝 CSS 变量（供非 antd 组件及全局样式使用） */
export const cssVars = {
  primary: '#1668dc',
  primaryDeep: '#0a2e6d',
  bgDark: '#0a1f44',
  siderBg: '#0e2a5c',
  gold: '#c9962b',
  jade: '#1a7878',
} as const
