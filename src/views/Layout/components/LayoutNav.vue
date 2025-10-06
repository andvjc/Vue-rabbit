<script setup>
import { useUserStore } from '@/stores/user';
import { useRouter } from "vue-router";

const userStore = useUserStore()

// 用户退出登录并跳转登录页面
const router = useRouter()
const confirm = () => {
  // 清空信息
  userStore.clearUserInfo()
  // 跳转登录页面
  router.push({ path: '/login' })
}
</script>

<template>
  <!-- 顶部导航 nav + ul + li + a -->
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <!-- 登录成功的导航栏 -->
        <template v-if="userStore.userInfo.token">
          <li><a href=""><i class="iconfont icon-user"></i>{{ userStore.userInfo.account }}</a></li>
          <li>
            <el-popconfirm @confirm="confirm" title="确认退出登录吗？" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;">退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a href="">我的订单</a></li>
          <li><a href="">会员中心</a></li>
        </template>
        <!-- 未登录的导航栏 -->
        <template v-else>
          <li><a href="" @click="$router.push('/login')">请先登录</a></li>
          <li><a href="">帮助中心</a></li>
          <li><a href="">关于我们</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>


<style scoped lang="scss">
  .app-topnav{
    background-color: #333;
    ul{
      display: flex;
      height: 53px;
      // 靠右对齐
      justify-content: flex-end;
      // 垂直居中
      align-items: center;
      li{
        a{
          padding: 0 15px;
          color: #cdcdcd;
          line-height: 1;
          display: inline-block;
          i {
            font-size: 14px;
            margin-right: 2px;
          }
        }
        // 悬停变色
        a:hover {
          color: $xtxColor;
        }
        // ~li 的意思是从第二个 li 开始
        ~li {
          a {
            border-left: 2px solid #666;
          }
        }
      }
    }
  }
</style>