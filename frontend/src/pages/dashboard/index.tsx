import { useEffect, useState } from 'react'
import { Row, Col, Card, Typography, Space, Divider, Progress, List, Tag } from 'antd'
import {
  TeamOutlined, EyeOutlined, FileTextOutlined, BellOutlined,
  ClockCircleOutlined, ArrowUpOutlined, ArrowDownOutlined,
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { StatCard } from '@/components'
import { DataTable } from '@/components'
import { MiniBarChart } from '@/components'
import { CountUpNumber } from '@/components'
import { dashboardApi } from '@/api/modules/dashboard'
import type { StatCard as StatCardType, ActivityItem, VisitsData } from '@/api/mock/dashboard'
import { cssVars } from '@/config/theme'

const iconMap: Record<string, React.ReactNode> = {
  team: <TeamOutlined />, eye: <EyeOutlined />,
  file: <FileTextOutlined />, bell: <BellOutlined />,
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<StatCardType[]>([])
  const [visits, setVisits] = useState<VisitsData>({ dates: [], values: [] })
  const [activities, setActivities] = useState<ActivityItem[]>([])

  useEffect(() => {
    Promise.all([
      dashboardApi.getStats(),
      dashboardApi.getVisits(),
      dashboardApi.getActivities(),
    ]).then(([s, v, a]) => {
      setStats(s)
      setVisits(v)
      setActivities(a)
      setLoading(false)
    })
  }, [])

  const cols: ColumnsType<ActivityItem> = [
    { title: '用户', dataIndex: 'user', width: 100, render: (v) => (
      <Tag color={v==='系统'?'default':'blue'} style={{borderRadius:4,border:'none'}}>{v}</Tag>
    )},
    { title: '操作', dataIndex: 'action', width: 140 },
    { title: '对象', dataIndex: 'target', render: (v) => (
      <Typography.Text style={{color:'#e8edf5',fontWeight:500}}>{v}</Typography.Text>
    )},
    { title: '时间', dataIndex: 'time', width: 120, render: (v) => (
      <Space size={4}><ClockCircleOutlined style={{color:'#5a7090',fontSize:11}}/>
        <Typography.Text style={{color:'#6b82ab',fontSize:12}}>{v}</Typography.Text></Space>
    )},
  ]

  const total = visits.values.reduce((a,b)=>a+b,0)
  const avg = Math.round(total/7)
  const peak = Math.max(...visits.values)

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
        <Typography.Title level={4} style={{color:'#e8edf5',marginBottom:4,fontWeight:600}}>
          首页概览
        </Typography.Title>
        <Typography.Text style={{color:'#6b82ab',fontSize:13}}>
          如意后台管理系统 · 数据概览与最新动态
        </Typography.Text>
      </div>

      {/* 统计卡片 — 使用 StatCard 组件 */}
      <Row gutter={[16,16]}>
        {stats.map((s) => (
          <Col xs={24} sm={12} lg={6} key={s.title}>
            <StatCard title={s.title} value={s.value} suffix={s.suffix}
              trend={s.trend} icon={iconMap[s.icon]} color={s.color} loading={loading} />
          </Col>
        ))}
      </Row>

      {/* 图表 + 动态 */}
      <Row gutter={[16,16]} style={{marginTop:16}}>
        <Col xs={24} lg={16}>
          <Card title={<span style={{color:'#e8edf5',fontWeight:600}}>近 7 日访问趋势</span>}
            className="card-3d" bodyStyle={{padding:'12px 16px 16px'}}>
            <MiniBarChart dates={visits.dates} values={visits.values} color={cssVars.primary} />
            <Divider style={{margin:'14px 0',borderColor:'rgba(59,130,246,0.1)'}} />
            <Row gutter={24}>
              {[
                {label:'周总访问', val:total, color:cssVars.primary},
                {label:'日均访问', val:avg, color:cssVars.jade},
                {label:'峰值访问', val:peak, color:cssVars.gold},
              ].map((x) => (
                <Col span={8} key={x.label}>
                  <Typography.Text style={{color:'#6b82ab',fontSize:12}}>{x.label}</Typography.Text>
                  <div style={{fontSize:22,fontWeight:700,color:x.color,marginTop:4}}>
                    <CountUpNumber end={x.val} />
                    <span style={{fontSize:13,fontWeight:400,color:'#8b9dc9',marginLeft:4}}>次</span>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title={<Space><BellOutlined style={{color:'#f59e0b'}}/>
            <span style={{color:'#e8edf5',fontWeight:600}}>最新动态</span></Space>}
            className="card-3d" bodyStyle={{padding:'0 0 8px'}}>
            <List dataSource={activities.slice(0,5)} renderItem={(item) => (
              <List.Item style={{padding:'12px 16px',borderBottom:'1px solid rgba(59,130,246,0.08)'}}>
                <List.Item.Meta
                  avatar={<div style={{width:32,height:32,borderRadius:10,
                    background:item.user==='系统'?'rgba(107,130,171,0.15)':'rgba(59,130,246,0.15)',
                    color:item.user==='系统'?'#6b82ab':'#3b82f6',
                    display:'flex',alignItems:'center',justifyContent:'center',
                    fontSize:13,fontWeight:600,border:'1px solid rgba(59,130,246,0.15)'
                  }}>{item.user.slice(0,1)}</div>}
                  title={<Typography.Text style={{fontSize:13,color:'#c8d6e5'}}>
                    <strong style={{color:'#e8edf5'}}>{item.user}</strong> {item.action}</Typography.Text>}
                  description={<Space direction="vertical" size={2}>
                    <Typography.Text style={{fontSize:12,color:'#5a7090'}}>{item.target}</Typography.Text>
                    <Typography.Text style={{fontSize:11,color:'#475570'}}>{item.time}</Typography.Text>
                  </Space>}
                />
              </List.Item>
            )} />
          </Card>
        </Col>
      </Row>

      {/* 活动记录 + 系统状态 */}
      <Row gutter={[16,16]} style={{marginTop:16}}>
        <Col xs={24} lg={16}>
          <Card title={<span style={{color:'#e8edf5',fontWeight:600}}>活动记录</span>}
            className="card-3d" bodyStyle={{padding:0}}>
            <DataTable columns={cols} dataSource={activities} rowKey="id"
              pagination={{pageSize:5,size:'small'}} size="small" />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title={<span style={{color:'#e8edf5',fontWeight:600}}>系统状态</span>}
            className="card-3d" bodyStyle={{paddingTop:8}}>
            <Space direction="vertical" style={{width:'100%'}} size="large">
              {[
                { label: 'CPU 使用率', value: 42, color: '#3b82f6' },
                { label: '内存占用', value: 68, color: '#10b981' },
                { label: '磁盘使用', value: 55, color: '#f59e0b' },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                    <Typography.Text style={{fontSize:13,color:'#c8d6e5'}}>{item.label}</Typography.Text>
                    <Typography.Text style={{fontSize:13,color:item.color,fontWeight:600}}>
                      <CountUpNumber end={item.value} />%
                    </Typography.Text>
                  </div>
                  <Progress percent={item.value} showInfo={false}
                    strokeColor={{'0%':item.color,'100%':item.color+'88'}}
                    trailColor="rgba(59,130,246,0.08)" />
                </div>
              ))}
              <Divider style={{margin:'4px 0',borderColor:'rgba(59,130,246,0.1)'}} />
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <Typography.Text style={{fontSize:12,color:'#6b82ab'}}>运行时间</Typography.Text>
                <Typography.Text style={{fontSize:13,color:'#c8d6e5',fontWeight:500}}>99 天 12 时</Typography.Text>
              </div>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <Typography.Text style={{fontSize:12,color:'#6b82ab'}}>系统版本</Typography.Text>
                <Tag color="blue" style={{borderRadius:4,border:'none',background:'rgba(59,130,246,0.15)',color:'#3b82f6'}}>v1.0.0</Tag>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
