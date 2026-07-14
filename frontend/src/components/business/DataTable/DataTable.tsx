import { Table } from 'antd'
import type { TableProps } from 'antd'
import type { PageData } from '@/types/api'

export interface DataTableProps<T> extends Omit<TableProps<T>, 'dataSource' | 'pagination'> {
  pageData?: PageData<T>
  loading?: boolean
  onPageChange?: (page: number, pageSize: number) => void
  /** 页码固定大小, 默认 ['10','20','50'] */
  pageSizeOptions?: string[]
}

export default function DataTable<T extends Record<string, unknown>>({
  pageData, loading, onPageChange,
  pageSizeOptions = ['10', '20', '50'],
  ...rest
}: DataTableProps<T>) {
  return (
    <Table<T>
      {...rest}
      dataSource={pageData?.list ?? []}
      loading={loading}
      pagination={pageData ? {
        current: pageData.page,
        pageSize: pageData.pageSize,
        total: pageData.total,
        showSizeChanger: true,
        showQuickJumper: true,
        pageSizeOptions,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      } : false}
      size="small"
      scroll={{ x: 'max-content' }}
    />
  )
}
