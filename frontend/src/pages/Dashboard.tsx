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
import { cssVars } from '@/styles/theme'

const iconMap: Record<string, React.ReactNode> = {
  team: <TeamOutlined />,
  eye: <EyeOutlined />,
  file: <FileTextOutlined />,
  bell: <BellOutlined />,
}

const colorMap: Record<string, string> = {
  '#1668dc': 'rgba(22,104,220,0.12)',
  '#1a7878': 'rgba(26,120,120,0.12)',
  '#c9962b': 'rgba(201,150,43,0.12)',
  '#c0392b': 'rgba(192,57,43,0.12)',
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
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
      },
    )
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: 300 }}>
        <Spin size="large" />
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
        <Tag color={v === '系统' ? 'default' : 'blue'} style={{ borderRadius: 4 }}>{v}</Tag>
      ),
    },
    { title: '操作', dataIndex: 'action', key: 'action', width: 140 },
    { title: '对象', dataIndex: 'target', key: 'target', render: (v) => <Typography.Text strong>{v}</Typography.Text> },
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
      width: 120,
      render: (v) => (
        <Space size={4}>
          <ClockCircleOutlined style={{ color: '#8099b8' }} />
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>{v}</Typography.Text>
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: 20 }}>
      {/* ========== 页面标题 ========== */}
      <div style={{ marginBottom: 20 }}>
        <Typography.Title level={4} style={{ marginBottom: 4 }}>
          首页概览
        </Typography.Title>
        <Typography.Text type="secondary" style={{ fontSize: 13 }}>
          如意后台管理系统 · 数据概览与最新动态
        </Typography.Text>
      </div>

      {/* ========== 统计卡片 · 玻璃拟态 + 错落入场动画 ========== */}
      <Row gutter={[16, 16]}>
        {stats.map((s, idx) => (
          <Col xs={24} sm={12} lg={6} key={s.title}>
            <Card
              hoverable
              className={'glass-depth-1 glass-lift glass-animate-in glass-stagger-' + (idx + 1)}
              bodyStyle={{ padding: 20 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Typography.Text type="secondary" style={{ fontSize: 13 }}>{s.title}</Typography.Text>
                  <Statistic
                    value={s.value}
                    suffix={s.suffix}
                    style={{ marginTop: 8 }}
                    valueStyle={{ fontWeight: 700, fontSize: 28, color: '#0a1f44' }}
                  />
                  {s.trend !== 0 && (
                    <div style={{ marginTop: 6, fontSize: 12 }}>
                      {s.trend > 0 ? (
                        <span style={{ color: '#1a7878' }}>
                          <ArrowUpOutlined /> {s.trend}% 较上周
                        </span>
                      ) : (
                        <span style={{ color: '#c0392b' }}>
                          <ArrowDownOutlined /> {Math.abs(s.trend)}% 较上周
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: colorMap[s.color],
                    color: s.color,
                    fontSize: 22,
                  }}
                >
                  {iconMap[s.icon]}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ========== 图表 + 动态 · 玻璃深度 ========== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card
            className="glass-depth-2 glass-animate-in"
            title="近 7 日访问趋势"
            bodyStyle={{ padding: '12px 16px 16px' }}
          >
            <MiniBarChart dates={visits.dates} values={visits.values} color={cssVars.primary} />
            <Divider style={{ margin: '12px 0 12px' }} />
            <Row gutter={24}>
              <Col span={8}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>本周总访问</Typography.Text>
                <Statistic value={visits.values.reduce((a, b) => a + b, 0)} suffix="次" valueStyle={{ fontSize: 20, color: cssVars.primary }} />
              </Col>
              <Col span={8}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>日均访问</Typography.Text>
                <Statistic value={Math.round(visits.values.reduce((a, b) => a + b, 0) / 7)} suffix="次" valueStyle={{ fontSize: 20, color: cssVars.jade }} />
              </Col>
              <Col span={8}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>峰值访问</Typography.Text>
                <Statistic value={Math.max(...visits.values)} suffix="次" valueStyle={{ fontSize: 20, color: cssVars.gold }} />
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            className="glass-depth-1 glass-animate-in"
            title={
              <Space>
                <BellOutlined style={{ color: cssVars.gold }} />
                <span>最新动态</span>
              </Space>
            }
            bodyStyle={{ padding: '0 0 8px' }}
          >
            <List
              dataSource={activities.slice(0, 5)}
              renderItem={(item) => (
                <List.Item style={{ padding: '12px 16px', borderBottom: '1px solid rgba(22, 104, 220, 0.06)' }}>
                  <List.Item.Meta
                    avatar={
                      <div
                        style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: item.user === '系统' ? 'rgba(0,0,0,0.04)' : 'rgba(22,104,220,0.12)',
                          color: item.user === '系统' ? '#999' : cssVars.primary,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 13, fontWeight: 600,
                        }}
                      >
                        {item.user.slice(0, 1)}
                      </div>
                    }
                    title={
                      <Typography.Text style={{ fontSize: 13 }}>
                        <strong>{item.user}</strong> {item.action}
                      </Typography.Text>
                    }
                    description={
                      <Space direction="vertical" size={2}>
                        <Typography.Text style={{ fontSize: 12, color: '#5a7090' }}>{item.target}</Typography.Text>
                        <Typography.Text style={{ fontSize: 11, color: '#a8b8d0' }}>{item.time}</Typography.Text>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* ========== 最近活动表 · 玻璃深度 ========== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card
            className="glass-depth-1 glass-animate-in"
            title="活动记录"
            bodyStyle={{ padding: 0 }}
          >
            <Table
              columns={columns}
              dataSource={activities}
              rowKey="id"
              pagination={{ pageSize: 5, size: 'small' }}
              size="small"
              style={{ borderRadius: 8 }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card
            className="glass-depth-1 glass-animate-in"
            title="系统状态"
            bodyStyle={{ paddingTop: 8 }}
          >
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Typography.Text style={{ fontSize: 13 }}>CPU 使用率</Typography.Text>
                  <Typography.Text style={{ fontSize: 13, color: cssVars.primary }} strong>42%</Typography.Text>
                </div>
                <Progress percent={42} showInfo={false} strokeColor={cssVars.primary} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Typography.Text style={{ fontSize: 13 }}>内存占用</Typography.Text>
                  <Typography.Text style={{ fontSize: 13, color: cssVars.jade }} strong>68%</Typography.Text>
                </div>
                <Progress percent={68} showInfo={false} strokeColor={cssVars.jade} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Typography.Text style={{ fontSize: 13 }}>磁盘使用</Typography.Text>
                  <Typography.Text style={{ fontSize: 13, color: cssVars.gold }} strong>55%</Typography.Text>
                </div>
                <Progress percent={55} showInfo={false} strokeColor={cssVars.gold} />
              </div>
              <Divider style={{ margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>运行时间</Typography.Text>
                <Typography.Text style={{ fontSize: 13 }}>99 天 12 时</Typography.Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>系统版本</Typography.Text>
                <Tag color="blue" style={{ borderRadius: 4 }}>v1.0.0</Tag>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
