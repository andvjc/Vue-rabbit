import { computed, onUnmounted, ref } from "vue"
import dayjs from "dayjs"
export const useCountDown = () => {
  // 定时器变量
  let timer = null
  // 响应式数据
  const time = ref(0)
  // 格式化时间为 xx分xx秒
  const formaTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  // 开启倒计时的函数
  const start = (currentTime) => {
    // 每隔一秒，时间减 1
    time.value = currentTime
    // 设置定时器
    timer = setInterval(() => {
      time.value--
    }, 1000)
  }

  // 组件销毁时清除定时器
  onUnmounted(() => {
    if (timer) {
      clearInterval(timer)
    }
  })

  return {
    formaTime,
    start
  }
}