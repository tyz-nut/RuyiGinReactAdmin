import { useState } from 'react'
import { Typography, Tag, Space, Button, Modal, Form, Input, Select } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { SearchForm, DataTable } from '@/components'
import { VAuth } from '@/core/permission'
import type { ColumnsType } from 'antd/es/table'

interface User {
  id: number
  username: string
  nickname: string
  role: string
  status: 'active' | 'disabled'
}

const mockUsers: User[] = [
  { id: 1, username: 'admin', nickname: '见龙', role: 'admin', status: 'active' },
  { id: 2, username: 'zhangwei', nickname: '张伟峰', role: 'editor', status: 'active' },
  { id: 3, username: 'lijing', nickname: '李静', role: 'editor', status: 'disabled' },
]

export default function UserPage() {
  const [searchValues, setSearchValues] = useState<Record<string,unknown>>({})
  const [modalOpen, setModalOpen] = useState(false)

  const cols: ColumnsType<User> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username' },
    { title: '昵称', dataIndex: 'nickname' },
    { title: '角色', dataIndex: 'role',
      render: (v) => <Tag color={v==='admin'?'gold':'blue'}>{v}</Tag> },
    { title: '状态', dataIndex: 'status',
      render: (v) => <Tag color={v==='active'?'green':'default'}>{v==='active'?'启用':'禁用'}</Tag> },
    { title: '操作', width: 150, render: () => (
      <Space>
        <VAuth permission="user:edit"><Button type="link" size="small" icon={<EditOutlined />}>编辑</Button></VAuth>
        <VAuth permission="user:delete"><Button type="link" danger size="small" icon={<DeleteOutlined />}>删除</Button></VAuth>
      </Space>
    )},
  ]

  return (
    <div style={{ padding: 20 }}>
      <Typography.Title level={4} style={{color:'#e8edf5',marginBottom:16}}>用户管理</Typography.Title>

      <SearchForm
        fields={[
          { name:'username', label:'用户名', render:() => <Input placeholder="输入用户名" /> },
          { name:'role', label:'角色', render:() => (
            <Select placeholder="选择角色" allowClear style={{width:140}}
              options={[{label:'管理员',value:'admin'},{label:'编辑',value:'editor'}]} />
          )},
        ]}
        onSearch={setSearchValues}
        onReset={() => setSearchValues({})}
      />

      <VAuth permission="user:add">
        <Button type="primary" icon={<PlusOutlined />} onClick={()=>setModalOpen(true)}
          style={{marginBottom:16}}>新增用户</Button>
      </VAuth>

      <DataTable columns={cols} dataSource={mockUsers} rowKey="id"
        pagination={{pageSize:10,size:'small'}} size="small" />

      <Modal title="新增用户" open={modalOpen} onCancel={()=>setModalOpen(false)} onOk={()=>setModalOpen(false)}>
        <Form layout="vertical">
          <Form.Item label="用户名" name="username"><Input /></Form.Item>
          <Form.Item label="昵称" name="nickname"><Input /></Form.Item>
          <Form.Item label="角色" name="role">
            <Select options={[{label:'管理员',value:'admin'},{label:'编辑',value:'editor'}]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
