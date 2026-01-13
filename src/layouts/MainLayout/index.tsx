import React, { useState } from 'react'
import { Layout, Menu, Dropdown, Avatar, Badge } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  TeamOutlined,
  SafetyOutlined,
  SettingOutlined,
  FileTextOutlined,
  BellOutlined,
  CloudUploadOutlined,
  BarChartOutlined,
  UserSwitchOutlined,
  ExperimentOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux'
import { logout as logoutAction } from '@/store/authSlice'
import './MainLayout.less'

const { Header, Sider, Content } = Layout

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.auth.user)

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: '仪表盘',
      onClick: () => navigate('/dashboard'),
    },
    {
      key: '/statistics',
      icon: <BarChartOutlined />,
      label: '数据统计',
      onClick: () => navigate('/statistics'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: '用户管理',
      onClick: () => navigate('/users'),
    },
    {
      key: '/roles',
      icon: <TeamOutlined />,
      label: '角色管理',
      onClick: () => navigate('/roles'),
    },
    {
      key: '/permissions',
      icon: <SafetyOutlined />,
      label: '权限管理',
      onClick: () => navigate('/permissions'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: '/notifications',
      icon: <BellOutlined />,
      label: '消息通知',
      onClick: () => navigate('/notifications'),
    },
    {
      key: '/upload',
      icon: <CloudUploadOutlined />,
      label: '文件上传',
      onClick: () => navigate('/upload'),
    },
    {
      key: '/logs',
      icon: <FileTextOutlined />,
      label: '日志管理',
      onClick: () => navigate('/logs'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: '系统设置',
      onClick: () => navigate('/settings'),
    },
    {
      key: '/profile',
      icon: <UserSwitchOutlined />,
      label: '个人中心',
      onClick: () => navigate('/profile'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: '/antdx-demo',
      icon: <ExperimentOutlined />,
      label: 'Ant Design X',
      onClick: () => navigate('/antdx-demo'),
    },
  ]

  const handleLogout = () => {
    dispatch(logoutAction())
    navigate('/login')
  }

  const userMenu = {
    items: [
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: '退出登录',
        onClick: handleLogout,
      },
    ],
  }

  return (
    <Layout className="main-layout">
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">
          {collapsed ? 'Admin' : 'React Admin'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header className="site-layout-header">
          <div className="header-left">
            {React.createElement(
              collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
              {
                className: 'trigger',
                onClick: () => setCollapsed(!collapsed),
              }
            )}
          </div>
          <div className="header-right">
            <Badge count={5} style={{ marginRight: 16 }}>
              <BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} onClick={() => navigate('/notifications')} />
            </Badge>
            <Dropdown menu={userMenu} placement="bottomRight">
              <div className="user-info">
                <Avatar icon={<UserOutlined />} />
                <span className="username">{user?.username || 'Admin'}</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className="site-layout-content">
          <div className="content-wrapper">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
