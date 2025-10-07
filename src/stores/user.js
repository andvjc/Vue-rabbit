import { loginAPI } from "@/apis/user";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useCartStore } from "./cartStore";
import { mergeCartAPI } from "@/apis/cart";

// 使用 pinia 管理 user 数据
export const useUserStore = defineStore('user', () => {
  // 定义用户数据 state
  const userInfo = ref({})

  const cartStore = useCartStore()
  // 定义获取数据的 action
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result

    // 用户登录后就合并购物车
    await mergeCartAPI(cartStore.cartList.map((item) => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))

    // 获取用户最新的购物车数据
    cartStore.updateNewList()
  }

  // 用户退出登录，清空信息
  const clearUserInfo = () => {
    // 清空用户数据
    userInfo.value = {}
    // 清空本地购物车数据
    cartStore.clearCart()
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