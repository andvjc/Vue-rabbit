import { loginAPI } from "@/apis/user";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useRouter } from "vue-router";

// 使用 pinia 管理 user 数据
export const useUserStore = defineStore('user', () => {
  // 定义用户数据 state
  const userInfo = ref({})

  // 定义获取数据的 action
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
  }

  // 用户退出登录，清空信息并跳转至登录页面
  const router = useRouter()
  const clearUserInfo = () => {
    // 清空数据
    userInfo.value = {}
    // 跳转登录页面
    router.push({ path: '/login' })
  }

  // 最后记得返回
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
}, {
  // 配置持久化, 存入 localStorage
  persist: true,
})