import request from "@/utils/http"

// 获取详情的接口
export const getCheckInfoAPI = () => {
  return request({
    url: '/member/order/pre'
  })
}

// 提交订单的接口
export const createOrderAPI = (data) => {
  return request({
    url: '/member/order',
    method: 'POST',
    data
  })
}
