import React, { useState } from 'react'
import { Table, Button, Modal, Form, Input, Switch, Space, message, Tag, Checkbox } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface Role {
  id: number
  name: string
  code: string
  status: boolean
  description: string
  permissions: string[]
}

const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: 1,
      name: '超级管理员',
      code: 'super_admin',
      status: true,
      description: '拥有所有权限',
      permissions: ['user:view', 'user:add', 'user:edit', 'user:delete', 'role:manage'],
    },
    {
      id: 2,
      name: '管理员',
      code: 'admin',
      status: true,
      description: '拥有大部分权限',
      permissions: ['user:view', 'user:add', 'user:edit', 'role:manage'],
    },
    {
      id: 3,
      name: '普通用户',
      code: 'user',
      status: true,
      description: '只能查看',
      permissions: ['user:view'],
    },
  ])
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [form] = Form.useForm()

  const allPermissions = [
    { label: '用户查看', value: 'user:view' },
    { label: '用户添加', value: 'user:add' },
    { label: '用户编辑', value: 'user:edit' },
    { label: '用户删除', value: 'user:delete' },
    { label: '角色管理', value: 'role:manage' },
    { label: '权限管理', value: 'permission:manage' },
    { label: '系统设置', value: 'system:setting' },
    { label: '日志查看', value: 'log:view' },
  ]

  const columns: ColumnsType<Role> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '角色名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '角色代码',
      dataIndex: 'code',
      key: 'code',
      render: (text) => <Tag color="purple">{text}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status ? 'success' : 'default'}>
          {status ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '权限数量',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permissions) => <Tag>{permissions.length} 个权限</Tag>,
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ]

  const handleAdd = () => {
    setEditingRole(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  const handleEdit = (role: Role) => {
    setEditingRole(role)
    form.setFieldsValue(role)
    setIsModalVisible(true)
  }

  const handleDelete = (id: number) => {
    setRoles(roles.filter((r) => r.id !== id))
    message.success('删除成功')
  }

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editingRole) {
        setRoles(
          roles.map((r) =>
            r.id === editingRole.id ? { ...r, ...values } : r
          )
        )
        message.success('更新成功')
      } else {
        const newRole: Role = {
          id: Date.now(),
          ...values,
        }
        setRoles([...roles, newRole])
        message.success('添加成功')
      }
      setIsModalVisible(false)
      form.resetFields()
    })
  }

  const handleCancel = () => {
    setIsModalVisible(false)
    form.resetFields()
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加角色
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={roles}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />
      <Modal
        title={editingRole ? '编辑角色' : '添加角色'}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="角色名称"
            rules={[{ required: true, message: '请输入角色名称' }]}
          >
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item
            name="code"
            label="角色代码"
            rules={[{ required: true, message: '请输入角色代码' }]}
          >
            <Input placeholder="例如: admin" />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item
            name="permissions"
            label="权限"
            rules={[{ required: true, message: '请选择权限' }]}
          >
            <Checkbox.Group options={allPermissions} />
          </Form.Item>
          <Form.Item
            name="description"
            label="描述"
          >
            <Input.TextArea rows={3} placeholder="请输入角色描述" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default RoleManagement
