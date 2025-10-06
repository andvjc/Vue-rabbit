import { loginAPI } from "@/apis/user";
import { defineStore } from "pinia";
import { ref } from "vue";

// 使用 pinia 管理 user 数据
export const useUserStore = defineStore('user', () => {
  // 定义用户数据 state
  const userInfo = ref({})

  // 定义获取数据的 action
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
  }

  // 最后记得返回
  return {
    userInfo,
    getUserInfo
  }
}, {
  // 配置持久化, 存入 localStorage
  persist: true,
})