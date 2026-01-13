import React, { useState } from 'react'
import { List, Card, Badge, Button, Tag, Empty, message, Popconfirm, Space } from 'antd'
import { BellOutlined, CheckOutlined, DeleteOutlined } from '@ant-design/icons'

interface NotificationItem {
  id: number
  title: string
  content: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createTime: string
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      title: '系统通知',
      content: '系统将于今晚 22:00 进行维护，预计维护时间 2 小时',
      type: 'warning',
      read: false,
      createTime: '2024-01-13 09:00:00',
    },
    {
      id: 2,
      title: '用户注册',
      content: '新用户 user3 已成功注册',
      type: 'success',
      read: false,
      createTime: '2024-01-13 08:30:00',
    },
    {
      id: 3,
      title: '安全提醒',
      content: '您的账户在异地登录，请确认是否为本人操作',
      type: 'error',
      read: true,
      createTime: '2024-01-12 18:00:00',
    },
    {
      id: 4,
      title: '任务完成',
      content: '数据导出任务已完成，请及时下载',
      type: 'info',
      read: true,
      createTime: '2024-01-12 15:00:00',
    },
    {
      id: 5,
      title: '系统更新',
      content: '系统已更新至 v2.0.0 版本，新增多项功能',
      type: 'success',
      read: true,
      createTime: '2024-01-11 10:00:00',
    },
  ])
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all')

  const getTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      info: 'blue',
      success: 'green',
      warning: 'orange',
      error: 'red',
    }
    return colorMap[type] || 'default'
  }

  const getTypeText = (type: string) => {
    const textMap: Record<string, string> = {
      info: '信息',
      success: '成功',
      warning: '警告',
      error: '错误',
    }
    return textMap[type] || '未知'
  }

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    )
    message.success('已标记为已读')
  }

  const handleMarkAllAsRead = () => {
    setNotifications(
      notifications.map((item) => ({ ...item, read: true }))
    )
    message.success('已全部标记为已读')
  }

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter((item) => item.id !== id))
    message.success('删除成功')
  }

  const handleClearAll = () => {
    setNotifications([])
    message.success('已清空所有通知')
  }

  const filteredNotifications = notifications.filter((item) => {
    if (filter === 'unread') return !item.read
    if (filter === 'read') return item.read
    return true
  })

  const unreadCount = notifications.filter((item) => !item.read).length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>
          <Badge count={unreadCount} offset={[10, 0]}>
            <BellOutlined />
          </Badge>
          {' '}
          消息通知
        </h2>
        <Space>
          <Button.Group>
            <Button
              type={filter === 'all' ? 'primary' : 'default'}
              onClick={() => setFilter('all')}
            >
              全部 ({notifications.length})
            </Button>
            <Button
              type={filter === 'unread' ? 'primary' : 'default'}
              onClick={() => setFilter('unread')}
            >
              未读 ({unreadCount})
            </Button>
            <Button
              type={filter === 'read' ? 'primary' : 'default'}
              onClick={() => setFilter('read')}
            >
              已读 ({notifications.length - unreadCount})
            </Button>
          </Button.Group>
        </Space>
      </div>

      <Card style={{ marginTop: 16 }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            icon={<CheckOutlined />}
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            全部标记为已读
          </Button>
          <Popconfirm
            title="确定要清空所有通知吗？"
            onConfirm={handleClearAll}
            okText="确定"
            cancelText="取消"
          >
            <Button danger icon={<DeleteOutlined />} style={{ marginLeft: 8 }}>
              清空全部
            </Button>
          </Popconfirm>
        </div>

        {filteredNotifications.length === 0 ? (
          <Empty description="暂无通知" />
        ) : (
          <List
            itemLayout="horizontal"
            dataSource={filteredNotifications}
            renderItem={(item) => (
              <List.Item
                style={{
                  background: item.read ? '#f5f5f5' : '#fff',
                  padding: '16px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  borderLeft: item.read ? 'none' : '4px solid #1890ff',
                }}
                actions={[
                  !item.read && (
                    <Button
                      type="link"
                      icon={<CheckOutlined />}
                      onClick={() => handleMarkAsRead(item.id)}
                    >
                      标记为已读
                    </Button>
                  ),
                  <Popconfirm
                    title="确定要删除这条通知吗？"
                    onConfirm={() => handleDelete(item.id)}
                    okText="确定"
                    cancelText="取消"
                  >
                    <Button type="link" danger icon={<DeleteOutlined />}>
                      删除
                    </Button>
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Badge dot={!item.read}>
                      <Tag color={getTypeColor(item.type)}>
                        {getTypeText(item.type)}
                      </Tag>
                    </Badge>
                  }
                  title={
                    <span style={{ fontWeight: item.read ? 'normal' : 'bold' }}>
                      {item.title}
                    </span>
                  }
                  description={
                    <div>
                      <div>{item.content}</div>
                      <div style={{ color: '#999', fontSize: '12px', marginTop: '4px' }}>
                        {item.createTime}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  )
}

export default Notifications
