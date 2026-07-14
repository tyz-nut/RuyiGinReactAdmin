import { Form, Row, Col, Button, Space } from 'antd'
import { SearchOutlined, ReloadOutlined, DownloadOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

export interface SearchField {
  name: string
  label: string
  /** antd Form.Item children 渲染函数 */
  render: () => ReactNode
  colSpan?: number
}

export interface SearchFormProps {
  fields: SearchField[]
  onSearch: (values: Record<string, unknown>) => void
  onReset?: () => void
  onExport?: () => void
  loading?: boolean
  /** 默认 3 列 */
  cols?: number
}

export default function SearchForm({
  fields, onSearch, onReset, onExport, loading, cols = 3,
}: SearchFormProps) {
  const [form] = Form.useForm()

  const handleSearch = () => {
    const values = form.getFieldsValue()
    onSearch(values)
  }

  const handleReset = () => {
    form.resetFields()
    onReset?.()
    onSearch({})
  }

  return (
    <Form form={form} layout="inline" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
      <Row gutter={[16, 12]} style={{ width: '100%' }}>
        {fields.map((f) => (
          <Col key={f.name} xs={24} sm={12} md={f.colSpan ?? Math.floor(24 / cols)}>
            <Form.Item name={f.name} label={f.label} style={{ marginBottom: 0, width: '100%' }}>
              {f.render()}
            </Form.Item>
          </Col>
        ))}
        <Col flex="auto" style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Space>
            <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch} loading={loading}>
              搜索
            </Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
            {onExport && (
              <Button icon={<DownloadOutlined />} onClick={onExport}>导出</Button>
            )}
          </Space>
        </Col>
      </Row>
    </Form>
  )
}
