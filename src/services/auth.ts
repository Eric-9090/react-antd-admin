import request from '@/utils/request'
import { LoginParams, LoginResponse, User } from '@/types'

export const login = (data: LoginParams) => {
  return request.post<LoginResponse>('/auth/login', data)
}

export const getUserInfo = () => {
  return request.get<User>('/user/info')
}

export const logout = () => {
  return request.post('/auth/logout')
}
