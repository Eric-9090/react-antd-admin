import React, { useState } from 'react'
import { Table, Card, Input, Select, DatePicker, Button, Space, Tag, message } from 'antd'
import { SearchOutlined, ReloadOutlined, ExportOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const { Option } = Select

interface Log {
  id: number
  username: string
  action: string
  module: string
  ip: string
  status: string
  createTime: string
}

const LogManagement: React.FC = () => {
  const [logs, setLogs] = useState<Log[]>([
    { id: 1, username: 'admin', action: '登录', module: '认证', ip: '192.168.1.1', status: '成功', createTime: '2024-01-13 10:00:00' },
    { id: 2, username: 'admin', action: '添加用户', module: '用户管理', ip: '192.168.1.1', status: '成功', createTime: '2024-01-13 10:05:00' },
    { id: 3, username: 'user1', action: '登录', module: '认证', ip: '192.168.1.2', status: '失败', createTime: '2024-01-13 10:10:00' },
    { id: 4, username: 'admin', action: '删除用户', module: '用户管理', ip: '192.168.1.1', status: '成功', createTime: '2024-01-13 10:15:00' },
    { id: 5, username: 'admin', action: '修改密码', module: '个人中心', ip: '192.168.1.1', status: '成功', createTime: '2024-01-13 10:20:00' },
    { id: 6, username: 'user2', action: '登录', module: '认证', ip: '192.168.1.3', status: '成功', createTime: '2024-01-13 10:25:00' },
    { id: 7, username: 'admin', action: '导出数据', module: '数据管理', ip: '192.168.1.1', status: '成功', createTime: '2024-01-13 10:30:00' },
    { id: 8, username: 'user1', action: '查看数据', module: '数据管理', ip: '192.168.1.2', status: '成功', createTime: '2024-01-13 10:35:00' },
  ])
  const [loading, setLoading] = useState(false)

  const columns: ColumnsType<Log> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '操作',
      dataIndex: 'action',
      key: 'action',
    },
    {
      title: '模块',
      dataIndex: 'module',
      key: 'module',
      render: (text) => <Tag color="purple">{text}</Tag>,
    },
    {
      title: 'IP 地址',
      dataIndex: 'ip',
      key: 'ip',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === '成功' ? 'success' : 'error'}>
          {status}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      sorter: (a, b) => dayjs(a.createTime).unix() - dayjs(b.createTime).unix(),
    },
  ]

  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      message.success('查询成功')
    }, 1000)
  }

  const handleReset = () => {
    message.info('已重置搜索条件')
  }

  const handleExport = () => {
    message.success('导出成功')
  }

  return (
    <div>
      <h2>日志管理</h2>
      <Card style={{ marginTop: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <Space wrap>
            <Input placeholder="用户名" style={{ width: 150 }} allowClear />
            <Select placeholder="选择模块" style={{ width: 150 }} allowClear>
              <Option value="认证">认证</Option>
              <Option value="用户管理">用户管理</Option>
              <Option value="角色管理">角色管理</Option>
              <Option value="权限管理">权限管理</Option>
              <Option value="系统设置">系统设置</Option>
              <Option value="数据管理">数据管理</Option>
            </Select>
            <Select placeholder="选择状态" style={{ width: 120 }} allowClear>
              <Option value="成功">成功</Option>
              <Option value="失败">失败</Option>
            </Select>
            <RangePicker showTime style={{ width: 350 }} />
            <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
              查询
            </Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              重置
            </Button>
            <Button icon={<ExportOutlined />} onClick={handleExport}>
              导出
            </Button>
          </Space>

          <Table
            columns={columns}
            dataSource={logs}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条`,
            }}
          />
        </Space>
      </Card>
    </div>
  )
}

export default LogManagement
