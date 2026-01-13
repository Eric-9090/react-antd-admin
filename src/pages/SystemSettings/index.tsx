import React, { useState } from 'react'
import { Card, Form, Input, Switch, Button, message, Tabs, Space, InputNumber, Select } from 'antd'
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons'

const { TextArea } = Input
const { Option } = Select

const SystemSettings: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const handleSave = async (values: any) => {
    setLoading(true)
    setTimeout(() => {
      console.log('保存设置:', values)
      message.success('保存成功')
      setLoading(false)
    }, 1000)
  }

  const handleReset = () => {
    form.resetFields()
    message.info('已重置为默认值')
  }

  const basicSettings = (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSave}
      initialValues={{
        siteName: 'React Ant Design Admin',
        siteUrl: 'https://example.com',
        siteDescription: '基于 React + Ant Design 的后台管理系统',
        adminEmail: 'admin@example.com',
        pageSize: 10,
        timezone: 'Asia/Shanghai',
        language: 'zh-CN',
      }}
    >
      <Form.Item
        name="siteName"
        label="站点名称"
        rules={[{ required: true, message: '请输入站点名称' }]}
      >
        <Input placeholder="请输入站点名称" />
      </Form.Item>

      <Form.Item
        name="siteUrl"
        label="站点地址"
        rules={[{ required: true, message: '请输入站点地址' }]}
      >
        <Input placeholder="https://example.com" />
      </Form.Item>

      <Form.Item
        name="siteDescription"
        label="站点描述"
      >
        <TextArea rows={3} placeholder="请输入站点描述" />
      </Form.Item>

      <Form.Item
        name="adminEmail"
        label="管理员邮箱"
        rules={[
          { required: true, message: '请输入管理员邮箱' },
          { type: 'email', message: '请输入有效的邮箱地址' },
        ]}
      >
        <Input placeholder="admin@example.com" />
      </Form.Item>

      <Form.Item
        name="pageSize"
        label="默认分页大小"
      >
        <InputNumber min={5} max={100} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="timezone"
        label="时区"
      >
        <Select>
          <Option value="Asia/Shanghai">Asia/Shanghai</Option>
          <Option value="America/New_York">America/New_York</Option>
          <Option value="Europe/London">Europe/London</Option>
          <Option value="Asia/Tokyo">Asia/Tokyo</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="language"
        label="默认语言"
      >
        <Select>
          <Option value="zh-CN">简体中文</Option>
          <Option value="en-US">English</Option>
          <Option value="ja-JP">日本語</Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
            保存设置
          </Button>
          <Button onClick={handleReset} icon={<ReloadOutlined />}>
            重置
          </Button>
        </Space>
      </Form.Item>
    </Form>
  )

  const securitySettings = (
    <Form
      layout="vertical"
      onFinish={handleSave}
      initialValues={{
        enableRegister: true,
        enableEmailVerify: true,
        passwordMinLength: 6,
        sessionTimeout: 30,
        enableTwoFactor: false,
        maxLoginAttempts: 5,
      }}
    >
      <Form.Item
        name="enableRegister"
        label="允许注册"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="enableEmailVerify"
        label="邮箱验证"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="passwordMinLength"
        label="密码最小长度"
      >
        <InputNumber min={6} max={20} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="sessionTimeout"
        label="会话超时时间（分钟）"
      >
        <InputNumber min={5} max={1440} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="enableTwoFactor"
        label="双因素认证"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="maxLoginAttempts"
        label="最大登录尝试次数"
      >
        <InputNumber min={3} max={10} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
            保存设置
          </Button>
          <Button onClick={handleReset} icon={<ReloadOutlined />}>
            重置
          </Button>
        </Space>
      </Form.Item>
    </Form>
  )

  const notificationSettings = (
    <Form
      layout="vertical"
      onFinish={handleSave}
      initialValues={{
        enableEmailNotification: true,
        enableSmsNotification: false,
        enablePushNotification: true,
        emailSmtpHost: 'smtp.example.com',
        emailSmtpPort: 587,
        emailSmtpUser: 'noreply@example.com',
      }}
    >
      <Form.Item
        name="enableEmailNotification"
        label="邮件通知"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="enableSmsNotification"
        label="短信通知"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="enablePushNotification"
        label="推送通知"
        valuePropName="checked"
      >
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>

      <Form.Item
        name="emailSmtpHost"
        label="SMTP 服务器"
      >
        <Input placeholder="smtp.example.com" />
      </Form.Item>

      <Form.Item
        name="emailSmtpPort"
        label="SMTP 端口"
      >
        <InputNumber min={1} max={65535} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="emailSmtpUser"
        label="SMTP 用户"
      >
        <Input placeholder="noreply@example.com" />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
            保存设置
          </Button>
          <Button onClick={handleReset} icon={<ReloadOutlined />}>
            重置
          </Button>
        </Space>
      </Form.Item>
    </Form>
  )

  const tabItems = [
    {
      key: 'basic',
      label: '基础设置',
      children: basicSettings,
    },
    {
      key: 'security',
      label: '安全设置',
      children: securitySettings,
    },
    {
      key: 'notification',
      label: '通知设置',
      children: notificationSettings,
    },
  ]

  return (
    <div>
      <h2>系统设置</h2>
      <Card style={{ marginTop: 16 }}>
        <Tabs items={tabItems} />
      </Card>
    </div>
  )
}

export default SystemSettings
