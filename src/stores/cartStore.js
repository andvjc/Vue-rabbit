import { defineStore } from "pinia";
import { ref } from "vue";



export const useCartStore = defineStore('cart', () => {
  // state
  const cartList = ref([])

  // action
  const addCart = (goods) => {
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

  return {
    cartList,
    addCart
  }
}, {
  persist: true,
})