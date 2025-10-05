// 将与 category 业务逻辑相关的代码封装出来

import { ref, onMounted } from "vue"
import { queryCategoryAPI } from "@/apis/category"
import { onBeforeRouteUpdate } from "vue-router"
import { useRoute } from "vue-router"

export function useCategory() {
  // 应该要是一个对象类型的数据
  const categoryDataById = ref({})
  // 专门用于获取路由参数
  const route = useRoute()
  const queryCategoryById = async (id) => {
    // 通过 route.params.id 获取路由 id
    const res = await queryCategoryAPI(id)
    categoryDataById.value = res.result
  }

  // 路由更新时，重新获取一下 categoryDataById 的数据
  onBeforeRouteUpdate((to) => {
    // 这里的 to 是函数本身的，里面会记录下一跳路由的信息
    queryCategoryById(to.params.id)
  })

  onMounted(() => {
    queryCategoryById(route.params.id)
  })

  // 将相关数据返回
  return {
    categoryDataById
  }
}