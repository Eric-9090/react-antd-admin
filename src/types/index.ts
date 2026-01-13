import React from 'react'

export interface User {
  id: number
  username: string
  email: string
  role: string
  avatar?: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface RouteItem {
  path: string
  element: React.ComponentType
  title: string
  icon?: React.ReactNode
  children?: RouteItem[]
}
