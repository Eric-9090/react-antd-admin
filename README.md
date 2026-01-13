# React Ant Design Admin

基于 React + Ant Design 全家桶搭建的后台管理系统

## 技术栈

- React 18
- TypeScript
- Vite
- Ant Design 5
- React Router 6
- Redux Toolkit
- Axios
- Less

## 功能特性

- 登录页面
- 仪表盘
- 用户管理
- 响应式布局
- 侧边栏导航
- 用户认证

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
src/
├── components/     # 公共组件
├── layouts/        # 布局组件
│   └── MainLayout/ # 主布局
├── pages/          # 页面组件
│   ├── Dashboard/  # 仪表盘
│   ├── Login/      # 登录页
│   └── UserManagement/ # 用户管理
├── router/         # 路由配置
├── services/       # API 服务
├── store/          # Redux 状态管理
├── styles/         # 全局样式
├── types/          # TypeScript 类型定义
├── utils/          # 工具函数
├── hooks/          # 自定义 Hooks
├── main.tsx        # 应用入口
└── index.css       # 全局样式
```

## 默认账号

- 用户名: admin
- 密码: 任意密码（演示模式）

## 开发说明

本项目使用 Vite 作为构建工具，支持热模块替换（HMR），开发体验极佳。

### 添加新页面

1. 在 `src/pages/` 下创建新页面组件
2. 在 `src/router/index.tsx` 中添加路由配置
3. 在 `src/layouts/MainLayout/index.tsx` 中添加菜单项

### API 请求

所有 API 请求统一使用 `src/utils/request.ts` 中的 axios 实例，已配置请求拦截器和响应拦截器。

### 状态管理

使用 Redux Toolkit 进行状态管理，相关配置在 `src/store/` 目录下。
