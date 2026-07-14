/**
 * Mock 接口 — Dashboard 首页数据
 * 后端就绪后替换为真实 API 调用即可
 */

export interface StatCard {
  title: string
  value: number
  suffix: string
  trend: number // 百分比，正为增
  icon: string
  color: string
}

export interface ActivityItem {
  id: number
  user: string
  action: string
  target: string
  time: string
}

export interface VisitsData {
  dates: string[]
  values: number[]
}

/** 模拟获取统计数据 */
export function mockGetStats(): Promise<StatCard[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { title: '总用户数', value: 12846, suffix: '人', trend: 12.5, icon: 'team', color: '#1668dc' },
        { title: '今日访问', value: 3521, suffix: '次', trend: 8.3, icon: 'eye', color: '#1a7878' },
        { title: '内容总量', value: 8743, suffix: '篇', trend: -2.1, icon: 'file', color: '#c9962b' },
        { title: '待办事项', value: 26, suffix: '项', trend: 0, icon: 'bell', color: '#c0392b' },
      ])
    }, 300)
  })
}

/** 模拟获取近7天访问趋势 */
export function mockGetVisits(): Promise<VisitsData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        dates: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
        values: [820, 932, 901, 1290, 1330, 660, 530],
      })
    }, 300)
  })
}

/** 模拟获取最新动态 */
export function mockGetActivities(): Promise<ActivityItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, user: '张伟峰', action: '发布了新文章', target: '《国风设计与现代前端》', time: '2 分钟前' },
        { id: 2, user: '李静', action: '更新了用户角色', target: '王磊 → 管理员', time: '15 分钟前' },
        { id: 3, user: '赵明阳', action: '上传了文件', target: '年度报告.pdf', time: '1 小时前' },
        { id: 4, user: '系统', action: '完成了数据备份', target: '备份大小 1.2 GB', time: '3 小时前' },
        { id: 5, user: '陈思远', action: '修改了系统配置', target: '邮件通知 → 开启', time: '5 小时前' },
        { id: 6, user: '林婉清', action: '删除了过期内容', target: '共 12 篇', time: '8 小时前' },
      ])
    }, 300)
  })
}
