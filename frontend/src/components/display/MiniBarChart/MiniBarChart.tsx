import { useEffect, useState } from 'react'

interface Props {
  dates: string[]
  values: number[]
  color?: string
}

/** 柱状图可用高度（px），为底部标签留出空间 */
const BAR_AREA = 148

export default function MiniBarChart({ dates, values, color = '#3b82f6' }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const [entered, setEntered] = useState(false)

  // 入场延迟 200ms 触发弹跳动画
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setEntered(true)
      return
    }
    const timer = setTimeout(() => setEntered(true), 200)
    return () => clearTimeout(timer)
  }, [])

  const maxVal = Math.max(...values)

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 200, padding: '8px 4px 0' }}>
      {values.map((v, i) => {
        // 使用像素高度，避免 CSS % 高度因父级无显式高度而失效
        const barH = entered ? Math.round((v / (maxVal * 1.15)) * BAR_AREA) : 0
        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              cursor: 'pointer',
            }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            {/* Value tooltip — 绝对定位避免挤占柱体空间 */}
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#e8edf5',
                opacity: hover === i ? 1 : 0,
                transform: hover === i ? 'translateY(0)' : 'translateY(4px)',
                transition: 'all 0.2s ease',
                background: 'rgba(10,22,40,0.9)',
                padding: '2px 6px',
                borderRadius: 4,
                marginBottom: 2,
              }}
            >
              {v}
            </div>
            {/* Bar — with bounce entrance */}
            <div
              style={{
                width: '70%',
                minWidth: 20,
                height: barH,
                borderRadius: '6px 6px 0 0',
                background:
                  hover === i
                    ? `linear-gradient(180deg, ${color}, #6366f1)`
                    : `linear-gradient(180deg, ${color}aa, ${color}55)`,
                transition: `height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.06}s, background 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease`,
                transform: hover === i ? 'scaleY(1.04)' : 'none',
                boxShadow:
                  hover === i
                    ? `0 0 20px ${color}44, 0 0 8px ${color}22`
                    : '0 1px 4px rgba(0,0,0,0.3)',
              }}
            />
            {/* Label */}
            <span
              style={{
                fontSize: 11,
                color: '#6b82ab',
                fontWeight: hover === i ? 600 : 400,
                transition: 'all 0.2s',
                marginTop: 4,
              }}
            >
              {dates[i]}
            </span>
          </div>
        )
      })}
    </div>
  )
}
