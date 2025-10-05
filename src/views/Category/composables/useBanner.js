// 将与 banner 业务逻辑相关的代码封装出来

import { ref, onMounted } from "vue"
import { getBannerAPI } from "@/apis/home"

export function useBanner() {
  // 获取分类页轮播图数据
  const bannerList = ref([])

  const getBannerList = async () => {
    const res = await getBannerAPI({
      distributionSite: '2'
    })
    bannerList.value = res.result
  }

  onMounted(() => {
    getBannerList()
  })

  // 关键 一定要记得 return 相关的数据
  return {
    bannerList
  }
}
