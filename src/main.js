import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useIntersectionObserver } from '@vueuse/core'

import App from './App.vue'
import router from './router'

// 引入初始化样式文件
import '@/styles/common.scss'

// 测试接口函数
// import { getCategory } from './apis/testAPI'
// getCategory().then(res => {
//   console.log(res)
// })

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// 定义全局指令

app.directive('img-lazy', {
  mounted(el, binding) {
    // el: 指令绑定的标签元素  img
    // binding: binding.value  指令绑定的标签元素等号后面的值  图片Url
    console.log(el, binding)
    // 监测函数
    useIntersectionObserver(
      el,
      // isIntersecting 是否进入视口
      ([{ isIntersecting }]) => {
        console.log(isIntersecting)
        if (isIntersecting) {
          // 进入视口区域，开始请求加载
          el.src = binding.value
        }
      },
    )
  }
})
