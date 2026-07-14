import { useEffect, useState } from 'react'

interface Props {
  dates: string[]
  values: number[]
  color?: string
}

export default function MiniBarChart({ dates, values, color = '#1668dc' }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...values) * 1.15

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 200, padding: '8px 4px 0' }}>
      {values.map((v, i) => {
        const h = (v / max) * 100
        return (
          <div
            key={i}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            {/* tooltip */}
            <div
              style={{
                fontSize: 11,
                color: '#0a1f44',
                fontWeight: 600,
                opacity: hover === i ? 1 : 0,
                transition: 'opacity 0.15s',
              }}
            >
              {v}
            </div>
            {/* bar */}
            <div
              style={{
                width: '60%',
                minWidth: 18,
                height: `${h}%`,
                borderRadius: '4px 4px 0 0',
                background:
                  hover === i
                    ? `linear-gradient(180deg, ${color}, ${color}aa)`
                    : `linear-gradient(180deg, ${color}cc, ${color}88)`,
                transition: 'all 0.2s ease',
                transform: hover === i ? 'scaleY(1.03)' : 'none',
                boxShadow: hover === i ? `0 0 12px ${color}55` : 'none',
              }}
            />
            {/* label */}
            <span style={{ fontSize: 11, color: '#8099b8' }}>{dates[i]}</span>
          </div>
        )
      })}
    </div>
  )
}
