// 由于是默认导出，故可以随意修改名称
import request from "@/utils/http"

// 一级分类
export const queryCategoryAPI = (id) => {
  return request({
    url: '/category',
    // 通过 id 获取到对应的数据
    params: {
      id
    }
  })
}

// 二级分类
export const queryCategoryFilterAPI = (id) => {
  return request({
    url: '/category/sub/filter',
    // 通过 id 获取到对应的数据
    params: {
      id
    }
  })
}

// 获取二级分类商品列表数据
export const getSubCategoryAPI = (data) => {
  return request({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
}