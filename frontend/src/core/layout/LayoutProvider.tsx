/**
 * Layout 上下文 Provider - 提供插槽注册与替换能力
 * 如意管理系统框架层 — core/layout/LayoutProvider.tsx
 */
import React, { createContext, useContext, useMemo } from 'react'
import type { SlotRegistry, SlotComponent, LayoutSlot } from './types'
import { DefaultHeader, DefaultSider, DefaultContent, DefaultFooter } from './defaultSlots'

export interface LayoutContextValue {
  /** 获取指定插槽的组件(已合并默认值) */
  getSlot: (slot: LayoutSlot) => SlotComponent
  /** 当前注册的插槽映射 */
  slots: SlotRegistry
}

export const LayoutContext = createContext<LayoutContextValue | null>(null)

interface LayoutProviderProps {
  children: React.ReactNode
  /** 业务自定义插槽(会合并到默认插槽之上) */
  slots?: SlotRegistry
}

/** 默认插槽(当业务未覆盖时使用) */
const DEFAULT_SLOTS: SlotRegistry = {
  header: DefaultHeader,
  sider: DefaultSider,
  content: DefaultContent,
  footer: DefaultFooter,
}

export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children, slots: customSlots }) => {
  const mergedSlots = useMemo<SlotRegistry>(
    () => ({ ...DEFAULT_SLOTS, ...customSlots }),
    [customSlots],
  )

  const getSlot = (slot: LayoutSlot): SlotComponent => {
    return mergedSlots[slot] ?? DEFAULT_SLOTS[slot]!
  }

  return (
    <LayoutContext.Provider value={{ getSlot, slots: mergedSlots }}>
      {children}
    </LayoutContext.Provider>
  )
}

/** 获取 Layout 上下文 */
export function useLayoutContext(): LayoutContextValue {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayoutContext 必须在 <LayoutProvider> 内部使用')
  return ctx
}
