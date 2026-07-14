import { useState } from 'react'
import { cssVars } from '@/styles/theme'

interface Props {
  dates: string[]
  values: number[]
  color?: string
}

export default function MiniBarChart({ dates, values, color = '#3b82f6' }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...values) * 1.15

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 200, padding: '8px 4px 0' }}>
      {values.map((v, i) => {
        const h = (v / max) * 100
        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            {/* Value tooltip */}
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
              }}
            >
              {v}
            </div>
            {/* Bar */}
            <div
              style={{
                width: '70%',
                minWidth: 20,
                height: `${h}%`,
                borderRadius: '6px 6px 0 0',
                background:
                  hover === i
                    ? `linear-gradient(180deg, ${color}, #6366f1)`
                    : `linear-gradient(180deg, ${color}aa, ${color}55)`,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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
