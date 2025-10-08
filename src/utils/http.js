// axios 基础的封装
import axios from "axios";
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from "@/stores/user";
import router from "@/router";
//基础配置通常包括：
// 1. 实例化 - baseURL + timeout
// 2. 拦截器 - 携带token 401拦截等

// 创建axios实例
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  // 超时时间
  timeout: 20000
})

// 拦截器

// axios请求拦截器
httpInstance.interceptors.request.use(config => {
  // 从 pinia 中获取 token 数据
  const userStore = useUserStore()
  const token = userStore.userInfo.token
  // 按照后端要求在请求接口的 header 中拼接 token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, e => Promise.reject(e))

// axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {
  // 在拦截器里进行统一的登录错误提示
  ElMessage({
    type: 'warning',
    message: e.response.data.message
  })

  // token 校验失败 401 ，重新登录
  const userStore = useUserStore()
  if (e.response.status === 401) {
    userStore.clearUserInfo()
    router.push('/login')
  }
  return Promise.reject(e)
})

// 默认导出实例 
export default httpInstance