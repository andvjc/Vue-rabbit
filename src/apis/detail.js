import request from '@/utils/http'

// 获取商品详情数据
export const getDetailById = (id) => {
  return request({
    url: '/goods',
    params: {
      id
    }
  })
}