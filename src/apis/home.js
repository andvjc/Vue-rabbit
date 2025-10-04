import httpInstance from "@/utils/http";


// 获取轮播图的接口函数
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}

// 获取新鲜好物的接口函数
export const findNewAPI = () => {
  return httpInstance({
    url: '/home/new'
  })
}