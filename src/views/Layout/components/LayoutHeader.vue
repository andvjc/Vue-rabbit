<script setup>
  // 使用 pinia 中的数据
  import { useCategoryStore } from '@/stores/category';
  import HeaderCart from './HeaderCart.vue';


  const categoryStore = useCategoryStore()
// 封装一下接口函数
// const categoryList = ref([])
// const getCategoryList = async () =>{
//   const res = await getCategoryAPI()
//   categoryList.value = res.result
// }


// 生命周期函数中调用
// onMounted(() =>{
//   getCategoryList()

//   // 导航栏滑动固定(由于使用了 document.querySelector(), 所以一定要在挂载完成后再使用)
//   // const header = document.querySelector('.app-header')
//   // window.addEventListener('scroll', () =>{
//   //   // 页面向上卷走的高度
//   //   const n = document.documentElement.scrollTop
//   //   if(n >= 78){
//   //     header.style.position = 'fixed'
//   //     header.style.top = '0'
//   //   }
//   //   else{
//   //     header.style.position = 'relative'
//   //   }
//   // })
// })

// onMounted(() => {
//   // 给首页添加 active 
//   const nav = document.querySelector('.app-header-nav ul')
//   nav.addEventListener('click', (e) => {
//     if(e.target.tagName === 'A'){
//       const navActive = document.querySelector('.app-header-nav .active')
//       navActive.classList.remove('active')
//       e.target.classList.add('active')
//     }
//   })   
// })
</script>

<template>
  <header class="app-header">
    <div class="container">
      <!-- logo 标签 -->
      <h1 class="logo">
        <RouterLink to="/">小兔鲜</RouterLink>
      </h1>

      <!-- 二级路由内容导航栏 -->
      <ul class="app-header-nav">
        <li class="home">
          <RouterLink to="/">首页</RouterLink>
        </li>
        <li v-for="item in categoryStore.categoryList" :key="item.id">
          <!-- 添加跳转路由 -->
          <RouterLink active-class="active" :to="`/category/${ item.id }`">{{ item.name }}</RouterLink>
        </li>
      </ul>

      <!-- 搜索框 -->
      <div class="search">
        <i class="iconfont icon-search"></i>
        <input type="text" placeholder="搜一搜">
      </div>

      <!-- 购物车图标 -->
      <HeaderCart></HeaderCart>
    </div>
  </header>
</template>


<style scoped lang='scss'>
  .app-header{
    background-color: #fff;
    width: 100%;

    .container{
      display: flex;
      align-items: center;
    }

    .logo{
      width: 200px;

      a{
        display: block;
        height: 132px;
        width: 100%;
        // 把文字挤到屏幕外，视觉上只显示背景图 
        text-indent: -9999px;
        // 背景图：不平铺、水平居中，垂直偏移 18px，大小自适应（contain）
        background: url('@/assets/images/logo.png') 
        no-repeat center 18px / contain;
      }
    }

    .app-header-nav{
      display: flex;
      width: 820px;
      padding-left: 40px;
      position: relative;
      z-index: 998;

      li{
        // flex: 1;
        margin-right: 40px;
        width: 38px;
        text-align: center;

        a{
          display: inline-block;
          font-size: 16px;
          height: 32px;
          line-height: 32px;
        }

        a:hover{
          color: $xtxColor;
          border-bottom: 1px solid $xtxColor;
        }

        // 选中状态
        .active{
          color: $xtxColor;
          border-bottom: 1px solid $xtxColor;
        }
      }
    }

    .search{
      position: relative;
      width: 170px;
      height: 32px;
      border-bottom: 1px solid #e7e7e7;
      line-height: 32px;

      .icon-search{
        font-size: 18px;
        margin-left: 5px;
      }

      input{
        width: 140px;
        padding-left: 5px;
        color: #666;
      }
    }

    // 购物车部分
    .cart {
      width: 50px;

      .curr {
        height: 32px;
        line-height: 32px;
        text-align: center;
        position: relative;
        display: block;

        .icon-cart {
          font-size: 22px;
        }

        em {
          font-style: normal;
          position: absolute;
          right: 0;
          top: 0;
          padding: 1px 6px;
          line-height: 1;
          background: $helpColor;
          color: #fff;
          font-size: 12px;
          border-radius: 10px;
          font-family: Arial;
        }
      }
    }

  }

</style>