import type { ReactNode } from 'react'
import { Card, Typography } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import CountUpNumber from '@/components/display/CountUpNumber/CountUpNumber'

export interface StatCardProps {
  title: string
  value: number
  suffix?: string
  trend?: number
  icon?: ReactNode
  color?: string
  loading?: boolean
  className?: string
}

export default function StatCard({
  title, value, suffix = '', trend, icon, color = '#3b82f6',
  loading, className = '',
}: StatCardProps) {
  return (
    <Card hoverable className={`card-3d ${className}`} loading={loading}
      bodyStyle={{ padding: 22 }} style={{ borderRadius: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Typography.Text style={{ color: '#6b82ab', fontSize: 13 }}>{title}</Typography.Text>
          <div style={{
            fontWeight: 800, fontSize: 30, color: '#e8edf5', marginTop: 8,
            fontFamily: '"Inter", "PingFang SC", sans-serif',
          }}>
            <CountUpNumber end={value} />
            {suffix && (
              <span style={{ fontSize: 16, color: '#8b9dc9', fontWeight: 400, marginLeft: 4 }}>
                {suffix}
              </span>
            )}
          </div>
          {trend != null && trend !== 0 && (
            <div style={{ marginTop: 8, fontSize: 12 }}>
              {trend > 0 ? (
                <span style={{ color: '#10b981' }}>
                  <ArrowUpOutlined /> {trend}% ↑
                </span>
              ) : (
                <span style={{ color: '#ef4444' }}>
                  <ArrowDownOutlined /> {Math.abs(trend)}% ↓
                </span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `rgba(59,130,246,0.15)`,
            border: '1px solid rgba(59,130,246,0.2)',
            color, fontSize: 22,
            boxShadow: '0 2px 12px rgba(59,130,246,0.2)',
          }}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
