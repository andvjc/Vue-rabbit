import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useUserStore } from "./user";
import { insertCartAPI, findNewCartListAPI, delCartAPI } from "@/apis/cart";

export const useCartStore = defineStore('cart', () => {
  // state
  const cartList = ref([])
  // 获取用户数据实例
  const userStore = useUserStore()
  // 通过计算属性，获取用户的登录状态
  const isLogin = computed(() => {
    return userStore.userInfo.token
  })
  // action
  // 添加购物车
  const addCart = async (goods) => {
    // 登录状态下，通过接口操作购物车
    const { skuId, count } = goods
    if (isLogin.value) {
      // 登录状态下，加入购物车的逻辑
      await insertCartAPI({ skuId, count })
      // 通过接口拿到购物车数据
      updateNewList()
    }
    else {
      // 添加购物车操作
      // 如果已经在购物车里，count++
      // 如果没有，就 push 到 cartList
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        // 已经添加了，数量加 1
        item.count++
      }
      else {
        cartList.value.push(goods)
      }
    }
  }

  // 删除购物车
  const delCart = async (skuId) => {
    // 登录状态下，删除购物车数据
    if (isLogin.value) {
      // 通过调用接口删除购物车中的商品
      await delCartAPI([skuId])
      // 删除后重新调用接口获取最新购物车数据
      updateNewList()
    }
    else {
      // 通过 skuId 找到对应项的下标
      const idx = cartList.value.findIndex((item) => item.skuId === skuId)
      cartList.value.splice(idx, 1)
    }
  }

  // 获取购物车最新数据
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }

  // 退出登录，清空本地购物车数据
  const clearCart = () => {
    cartList.value = []
  }

  // 单选框功能
  const singleCheck = (skuId, selected) => {
    // 通过 skuId 找到对应项的选中状态，修改为最新传入的状态
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  // 计算属性
  // arr.reduce(callback(accumulator, currentValue, currentIndex, array), initialValue)
  //  initialValue 初始值 赋值给第一个 accumulator
  //  accumulator（累加器，上一次返回的结果）
  //  currentValue（当前元素）
  //  currentIndex（当前索引，可选）
  //  array（原数组本身，可选）
  // 总的商品数量
  const allCount = computed(() => {
    return cartList.value.reduce((a, c) => a + c.count, 0)
  })
  // 总的价格
  const allPrice = computed(() => {

    return cartList.value.reduce((a, c) => a + c.count * c.price, 0)
  })
  // 已选择的商品数量
  const selectedCount = computed(() => {
    return cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count, 0)
  })
  // 已选择商品的总价钱
  const selectedPrice = computed(() => {
    return cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count * c.price, 0)
  })

  // 全选框
  const isAll = computed(() => {
    // every() 用于检测数组中的所有元素是否都满足指定条件
    // 如果所有元素都返回 true，则 every 返回 true；只要有一个不满足，就返回 false。
    return cartList.value.every((item) => item.selected)
  })

  // 单选框跟随全选框
  const allCheck = (selected) => {
    cartList.value.forEach((item) => {
      item.selected = selected
    })
  }
  return {
    cartList,
    allCount,
    allPrice,
    isAll,
    selectedCount,
    selectedPrice,
    addCart,
    delCart,
    updateNewList,
    clearCart,
    singleCheck,
    allCheck
  }
}, {
  persist: true,
})