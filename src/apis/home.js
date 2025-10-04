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

// 获取人气推荐的接口函数
export const getHotAPI = () => {
  return httpInstance({
    url: '/home/hot'
  })
}

// 获取产品列表中商品的数据
export const getGoodsAPI = () => {
  return httpInstance({
    url: '/home/goods'
  })
}