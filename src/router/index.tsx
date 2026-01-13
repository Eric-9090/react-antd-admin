import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import UserManagement from '@/pages/UserManagement'
import RoleManagement from '@/pages/RoleManagement'
import PermissionManagement from '@/pages/PermissionManagement'
import SystemSettings from '@/pages/SystemSettings'
import Profile from '@/pages/Profile'
import LogManagement from '@/pages/LogManagement'
import Notifications from '@/pages/Notifications'
import FileUpload from '@/pages/FileUpload'
import Statistics from '@/pages/Statistics'
import AntDXDemo from '@/pages/AntDXDemo'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'users',
        element: <UserManagement />,
      },
      {
        path: 'roles',
        element: <RoleManagement />,
      },
      {
        path: 'permissions',
        element: <PermissionManagement />,
      },
      {
        path: 'settings',
        element: <SystemSettings />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'logs',
        element: <LogManagement />,
      },
      {
        path: 'notifications',
        element: <Notifications />,
      },
      {
        path: 'upload',
        element: <FileUpload />,
      },
      {
        path: 'statistics',
        element: <Statistics />,
      },
      {
        path: 'antdx-demo',
        element: <AntDXDemo />,
      },
    ],
  },
])

export default router
