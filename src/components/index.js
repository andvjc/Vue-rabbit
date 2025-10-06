// 实现一个全局注册通用组件的插件
import ImageView from '@/components/ImageView/index.vue'
import XtxSku from '@/components/XtxSku/index.vue'

export const componentPlugin = {
  install(app) {
    // app.component('组件名', 引用对象) 用于注册组件
    app.component('ImageView', ImageView)
    app.component('XtxSku', XtxSku)
  }
}