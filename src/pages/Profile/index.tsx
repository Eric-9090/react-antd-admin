import React, { useState } from 'react'
import { Card, Form, Input, Button, message, Tabs, Avatar, Upload, Descriptions, Divider } from 'antd'
import { UserOutlined, LockOutlined, UploadOutlined, SaveOutlined } from '@ant-design/icons'
import type { UploadProps } from 'antd'
import { useAppSelector } from '@/hooks/useRedux'

const { TextArea } = Input

const Profile: React.FC = () => {
  const [form] = Form.useForm()
  const [passwordForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const user = useAppSelector((state) => state.auth.user)

  const handleProfileSave = async (values: any) => {
    setLoading(true)
    setTimeout(() => {
      console.log('保存个人信息:', values)
      message.success('保存成功')
      setLoading(false)
    }, 1000)
  }

  const handlePasswordChange = async (values: any) => {
    setLoading(true)
    setTimeout(() => {
      console.log('修改密码:', values)
      message.success('密码修改成功，请重新登录')
      setLoading(false)
      passwordForm.resetFields()
    }, 1000)
  }

  const uploadProps: UploadProps = {
    name: 'file',
    action: '/api/upload',
    showUploadList: false,
    onChange(info) {
      if (info.file.status === 'done') {
        message.success('头像上传成功')
      } else if (info.file.status === 'error') {
        message.error('头像上传失败')
      }
    },
  }

  const profileForm = (
    <Card>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Avatar size={100} icon={<UserOutlined />} src={user?.avatar} />
        <div style={{ marginTop: 16 }}>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>更换头像</Button>
          </Upload>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleProfileSave}
        initialValues={{
          username: user?.username || 'admin',
          email: user?.email || 'admin@example.com',
          phone: '13800138000',
          bio: '这是个人简介',
        }}
      >
        <Form.Item
          name="username"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="请输入用户名" />
        </Form.Item>

        <Form.Item
          name="email"
          label="邮箱"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '请输入有效的邮箱地址' },
          ]}
        >
          <Input placeholder="请输入邮箱" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="手机号"
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
          ]}
        >
          <Input placeholder="请输入手机号" />
        </Form.Item>

        <Form.Item
          name="bio"
          label="个人简介"
        >
          <TextArea rows={4} placeholder="请输入个人简介" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
            保存
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )

  const passwordFormContent = (
    <Card>
      <Form
        form={passwordForm}
        layout="vertical"
        onFinish={handlePasswordChange}
      >
        <Form.Item
          name="oldPassword"
          label="当前密码"
          rules={[{ required: true, message: '请输入当前密码' }]}
        >
          <Input.Password placeholder="请输入当前密码" />
        </Form.Item>

        <Form.Item
          name="newPassword"
          label="新密码"
          rules={[
            { required: true, message: '请输入新密码' },
            { min: 6, message: '密码长度不能少于6位' },
          ]}
        >
          <Input.Password placeholder="请输入新密码" />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="确认密码"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: '请确认新密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve()
                }
                return Promise.reject(new Error('两次输入的密码不一致'))
              },
            }),
          ]}
        >
          <Input.Password placeholder="请再次输入新密码" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} icon={<LockOutlined />}>
            修改密码
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )

  const userInfo = (
    <Card>
      <Descriptions title="基本信息" bordered column={1}>
        <Descriptions.Item label="用户名">{user?.username || 'admin'}</Descriptions.Item>
        <Descriptions.Item label="邮箱">{user?.email || 'admin@example.com'}</Descriptions.Item>
        <Descriptions.Item label="角色">{user?.role || '管理员'}</Descriptions.Item>
        <Descriptions.Item label="注册时间">2024-01-01 00:00:00</Descriptions.Item>
        <Descriptions.Item label="最后登录">2024-01-13 10:00:00</Descriptions.Item>
        <Descriptions.Item label="登录次数">128</Descriptions.Item>
      </Descriptions>

      <Divider />

      <Descriptions title="账户状态" bordered column={1}>
        <Descriptions.Item label="账户状态">
          <span style={{ color: '#52c41a' }}>正常</span>
        </Descriptions.Item>
        <Descriptions.Item label="邮箱验证">
          <span style={{ color: '#52c41a' }}>已验证</span>
        </Descriptions.Item>
        <Descriptions.Item label="手机绑定">
          <span style={{ color: '#52c41a' }}>已绑定</span>
        </Descriptions.Item>
        <Descriptions.Item label="两步验证">
          <span style={{ color: '#faad14' }}>未开启</span>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  )

  const tabItems = [
    {
      key: 'profile',
      label: '个人信息',
      children: profileForm,
    },
    {
      key: 'security',
      label: '安全设置',
      children: passwordFormContent,
    },
    {
      key: 'info',
      label: '账户信息',
      children: userInfo,
    },
  ]

  return (
    <div>
      <h2>个人中心</h2>
      <Tabs items={tabItems} style={{ marginTop: 16 }} />
    </div>
  )
}

export default Profile
