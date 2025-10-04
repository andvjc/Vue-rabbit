// 定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'

export const lazyPlugin = {
  // 定义插件固定写法 install(app)
  install(app) {
    // 定义全局懒加载指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        // el: 指令绑定的标签元素  img
        // binding: binding.value  指令绑定的标签元素等号后面的值  图片Url
        console.log(el, binding)
        // 监测函数
        const { stop } = useIntersectionObserver(
          el,
          // isIntersecting 是否进入视口
          ([{ isIntersecting }]) => {
            console.log(isIntersecting)
            if (isIntersecting) {
              // 进入视口区域，开始请求加载
              el.src = binding.value
              stop()
            }
          },
        )
      }
    })
  }
}