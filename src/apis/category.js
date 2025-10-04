// 由于是默认导出，故可以随意修改名称
import request from "@/utils/http"

export const queryCategoryAPI = (id) => {
  return request({
    url: '/category',
    // 通过 id 获取到对应的数据
    params: {
      id
    }
  })
}