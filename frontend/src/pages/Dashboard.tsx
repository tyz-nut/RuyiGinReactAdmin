import { useEffect, useState } from 'react'
import { Row, Col, Card, Statistic, Table, Tag, Spin, Typography, Space, Divider, Progress, List } from 'antd'
import {
  TeamOutlined,
  EyeOutlined,
  FileTextOutlined,
  BellOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { mockGetStats, mockGetVisits, mockGetActivities } from '@/mock/dashboard'
import type { StatCard, ActivityItem, VisitsData } from '@/mock/dashboard'
import MiniBarChart from '@/components/MiniBarChart'
import { useCountUp } from '@/hooks/useCountUp'
import { cssVars } from '@/styles/theme'

const iconMap: Record<string, React.ReactNode> = {
  team: <TeamOutlined />,
  eye: <EyeOutlined />,
  file: <FileTextOutlined />,
  bell: <BellOutlined />,
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [stats, setStats] = useState<StatCard[]>([])
  const [visits, setVisits] = useState<VisitsData>({ dates: [], values: [] })
  const [activities, setActivities] = useState<ActivityItem[]>([])

  useEffect(() => {
    Promise.all([mockGetStats(), mockGetVisits(), mockGetActivities()]).then(
      ([s, v, a]) => {
        setStats(s)
        setVisits(v)
        setActivities(a)
        setLoading(false)
        setTimeout(() => setShowContent(true), 50)
      },
    )
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: 400 }}>
        <Spin size="large">
          <div style={{ color: '#8b9dc9', fontSize: 14 }}>加载中...</div>
        </Spin>
      </div>
    )
  }

  const columns: ColumnsType<ActivityItem> = [
    {
      title: '用户',
      dataIndex: 'user',
      key: 'user',
      width: 100,
      render: (v) => (
        <Tag
          color={v === '系统' ? 'default' : 'blue'}
          style={{ borderRadius: 4, border: 'none' }}
        >
          {v}
        </Tag>
      ),
    },
    { title: '操作', dataIndex: 'action', key: 'action', width: 140 },
    {
      title: '对象',
      dataIndex: 'target',
      key: 'target',
      render: (v) => <Typography.Text style={{ color: '#e8edf5', fontWeight: 500 }}>{v}</Typography.Text>,
    },
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
      width: 120,
      render: (v) => (
        <Space size={4}>
          <ClockCircleOutlined style={{ color: '#5a7090', fontSize: 11 }} />
          <Typography.Text style={{ color: '#6b82ab', fontSize: 12 }}>{v}</Typography.Text>
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      {/* ========== 页面标题 ========== */}
      <div
        className={`fade-in-up ${showContent ? '' : ''}`}
        style={{ marginBottom: 20, opacity: 1 }}
      >
        <Typography.Title level={4} style={{ color: '#e8edf5', marginBottom: 4, fontWeight: 600, letterSpacing: 1 }}>
          首页概览
        </Typography.Title>
        <Typography.Text style={{ color: '#6b82ab', fontSize: 13 }}>
          如意后台管理系统 · 数据概览与最新动态
        </Typography.Text>
      </div>

      {/* ========== 统计卡片 ========== */}
      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={24} sm={12} lg={6} key={s.title}>
            <Card
              hoverable
              className="card-3d"
              style={{ borderRadius: 12 }}
              bodyStyle={{ padding: 22 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Typography.Text style={{ color: '#6b82ab', fontSize: 13 }}>
                    {s.title}
                  </Typography.Text>
                  <Statistic
                    value={useCountUp(s.value, 1000, showContent)}
                    suffix={
                      <span style={{ fontSize: 16, color: '#8b9dc9' }}>{s.suffix}</span>
                    }
                    style={{ marginTop: 8 }}
                    valueStyle={{
                      fontWeight: 800,
                      fontSize: 30,
                      color: '#e8edf5',
                      fontFamily: '"Inter", "PingFang SC", sans-serif',
                    }}
                  />
                  {s.trend !== 0 && (
                    <div style={{ marginTop: 8, fontSize: 12 }}>
                      {s.trend > 0 ? (
                        <span style={{ color: '#10b981' }}>
                          <ArrowUpOutlined /> {s.trend}% ↑
                        </span>
                      ) : (
                        <span style={{ color: '#ef4444' }}>
                          <ArrowDownOutlined /> {Math.abs(s.trend)}% ↓
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `rgba(59,130,246,0.15)`,
                    border: '1px solid rgba(59,130,246,0.2)',
                    color: '#3b82f6',
                    fontSize: 22,
                    boxShadow: '0 2px 12px rgba(59,130,246,0.2)',
                  }}
                >
                  {iconMap[s.icon]}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ========== 图表 + 动态 ========== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card
            title={
              <span style={{ color: '#e8edf5', fontWeight: 600 }}>近 7 日访问趋势</span>
            }
            className="card-3d"
            bodyStyle={{ padding: '12px 16px 16px' }}
          >
            <MiniBarChart dates={visits.dates} values={visits.values} color={cssVars.primary} />
            <Divider style={{ margin: '14px 0', borderColor: 'rgba(59,130,246,0.1)' }} />
            <Row gutter={24}>
              <Col span={8}>
                <Typography.Text style={{ color: '#6b82ab', fontSize: 12 }}>周总访问</Typography.Text>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#3b82f6', marginTop: 4 }}>
                  {useCountUp(visits.values.reduce((a, b) => a + b, 0), 1000, showContent)}
                  <span style={{ fontSize: 13, fontWeight: 400, color: '#8b9dc9', marginLeft: 4 }}>次</span>
                </div>
              </Col>
              <Col span={8}>
                <Typography.Text style={{ color: '#6b82ab', fontSize: 12 }}>日均访问</Typography.Text>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#10b981', marginTop: 4 }}>
                  {useCountUp(Math.round(visits.values.reduce((a, b) => a + b, 0) / 7), 1000, showContent)}
                  <span style={{ fontSize: 13, fontWeight: 400, color: '#8b9dc9', marginLeft: 4 }}>次</span>
                </div>
              </Col>
              <Col span={8}>
                <Typography.Text style={{ color: '#6b82ab', fontSize: 12 }}>峰值访问</Typography.Text>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#f59e0b', marginTop: 4 }}>
                  {useCountUp(Math.max(...visits.values), 1000, showContent)}
                  <span style={{ fontSize: 13, fontWeight: 400, color: '#8b9dc9', marginLeft: 4 }}>次</span>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title={
              <Space>
                <BellOutlined style={{ color: '#f59e0b' }} />
                <span style={{ color: '#e8edf5', fontWeight: 600 }}>最新动态</span>
              </Space>
            }
            className="card-3d"
            bodyStyle={{ padding: '0 0 8px' }}
          >
            <List
              dataSource={activities.slice(0, 5)}
              renderItem={(item) => (
                <List.Item
                  style={{
                    padding: '12px 16px',
                    borderBottom: '1px solid rgba(59,130,246,0.08)',
                    transition: 'background 0.2s',
                  }}
                  className="glass-card"
                >
                  <List.Item.Meta
                    avatar={
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 10,
                          background:
                            item.user === '系统'
                              ? 'rgba(107,130,171,0.15)'
                              : 'rgba(59,130,246,0.15)',
                          color: item.user === '系统' ? '#6b82ab' : '#3b82f6',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 13,
                          fontWeight: 600,
                          border: '1px solid rgba(59,130,246,0.15)',
                        }}
                      >
                        {item.user.slice(0, 1)}
                      </div>
                    }
                    title={
                      <Typography.Text style={{ fontSize: 13, color: '#c8d6e5' }}>
                        <strong style={{ color: '#e8edf5' }}>{item.user}</strong>{' '}
                        {item.action}
                      </Typography.Text>
                    }
                    description={
                      <Space direction="vertical" size={2}>
                        <Typography.Text style={{ fontSize: 12, color: '#5a7090' }}>
                          {item.target}
                        </Typography.Text>
                        <Typography.Text style={{ fontSize: 11, color: '#475570' }}>
                          {item.time}
                        </Typography.Text>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* ========== 活动记录 + 系统状态 ========== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card
            title={<span style={{ color: '#e8edf5', fontWeight: 600 }}>活动记录</span>}
            className="card-3d"
            bodyStyle={{ padding: 0 }}
          >
            <Table
              columns={columns}
              dataSource={activities}
              rowKey="id"
              pagination={{ pageSize: 5, size: 'small' }}
              size="small"
            />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title={<span style={{ color: '#e8edf5', fontWeight: 600 }}>系统状态</span>}
            className="card-3d"
            bodyStyle={{ paddingTop: 8 }}
          >
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              {[
                { label: 'CPU 使用率', value: 42, color: '#3b82f6' },
                { label: '内存占用', value: 68, color: '#10b981' },
                { label: '磁盘使用', value: 55, color: '#f59e0b' },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Typography.Text style={{ fontSize: 13, color: '#c8d6e5' }}>
                      {item.label}
                    </Typography.Text>
                    <Typography.Text style={{ fontSize: 13, color: item.color, fontWeight: 600 }}>
                      {useCountUp(item.value, 800, showContent)}%
                    </Typography.Text>
                  </div>
                  <Progress
                    percent={item.value}
                    showInfo={false}
                    strokeColor={{
                      '0%': item.color,
                      '100%': item.color + '88',
                    }}
                    trailColor="rgba(59,130,246,0.08)"
                  />
                </div>
              ))}

              <Divider style={{ margin: '4px 0', borderColor: 'rgba(59,130,246,0.1)' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography.Text style={{ fontSize: 12, color: '#6b82ab' }}>运行时间</Typography.Text>
                <Typography.Text style={{ fontSize: 13, color: '#c8d6e5', fontWeight: 500 }}>
                  99 天 12 时
                </Typography.Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography.Text style={{ fontSize: 12, color: '#6b82ab' }}>系统版本</Typography.Text>
                <Tag
                  color="blue"
                  style={{
                    borderRadius: 4,
                    border: 'none',
                    background: 'rgba(59,130,246,0.15)',
                    color: '#3b82f6',
                  }}
                >
                  v1.0.0
                </Tag>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

