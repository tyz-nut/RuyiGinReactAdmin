import { useEffect, useState, useRef } from 'react'

interface Props {
  end: number
  duration?: number
  trigger?: boolean
  suffix?: string
  className?: string
  style?: React.CSSProperties
}

/**
 * 数字滚动组件（非Hook，可在循环内使用）
 * 接收 end 作为 prop，内部管理动画状态
 */
export default function CountUpNumber({
  end,
  duration = 800,
  trigger = true,
  suffix = '',
  className = '',
  style = {},
}: Props) {
  const [value, setValue] = useState(0)
  const frameRef = useRef<number>(0)
  const prevEnd = useRef(end)

  useEffect(() => {
    if (!trigger) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setValue(end)
      return
    }

    const startTime = performance.now()
    const startVal = prevEnd.current !== end ? value : 0
    prevEnd.current = end

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutCubic(progress)
      setValue(Math.round(startVal + eased * (end - startVal)))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [end, duration, trigger])

  return (
    <span className={className} style={style}>
      {value.toLocaleString()}
      {suffix && <span>{suffix}</span>}
    </span>
  )
}
