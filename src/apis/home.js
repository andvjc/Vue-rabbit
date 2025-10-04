import httpInstance from "@/utils/http";


// 获取轮播图的接口函数
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}