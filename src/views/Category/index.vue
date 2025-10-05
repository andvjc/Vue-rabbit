<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { queryCategoryAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';
import { onBeforeRouteUpdate, useRoute } from 'vue-router';
import { getBannerAPI } from '@/apis/home';
import GoodsItem from '../Home/components/GoodsItem.vue';

// 应该要是一个对象类型的数据
const categoryDataById = ref({})
// 专门用于获取路由参数
const route = useRoute()
const queryCategoryById = async(id) => {
  // 通过 route.params.id 获取路由 id
  const res = await queryCategoryAPI(id)
  categoryDataById.value = res.result
}

// 获取分类页轮播图数据
const bannerList = ref([])

const getBannerList = async() =>{
  const res = await getBannerAPI({
    distributionSite: '2' 
  })
  bannerList.value = res.result
}

// 路由更新时，重新获取一下 categoryDataById 的数据
onBeforeRouteUpdate((to) => {
  queryCategoryById(to.params.id)
})

onMounted(() => {
  queryCategoryById(route.params.id),
  getBannerList()
})
</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 面包屑 -->
      <div class="bread-container">
        <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ categoryDataById.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- 轮播图 -->
      <div class="home-banner">
        <el-carousel height="500px">
          <el-carousel-item v-for="item in bannerList" :key="item.id">
            <img :src="item.imgUrl" alt="">
          </el-carousel-item>
        </el-carousel>
      </div>
      <!-- 分类列表数据展示 -->
      <div class="sub-list">
        <h3>全部分类</h3>
        <ul>
          <li v-for="i in categoryDataById.children" :key="i.id">
            <RouterLink to="/">
              <img :src="i.picture" />
              <p>{{ i.name }}</p>
            </RouterLink>
          </li>
        </ul>
      </div>
      <!-- 各二级分类部分商品展示 -->
      <div class="ref-goods" v-for="item in categoryDataById.children" :key="item.id">
        <!-- 分类标题 -->
        <div class="head">
          <h3>- {{ item.name }} -</h3>
        </div>
        <!-- 商品展示 -->
        <div class="body">
          <GoodsItem v-for="good in item.goods" :goods="good" :key="good.id"></GoodsItem>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
  .top-category{
    // h3{
    //   font-size: 28px;
    //   color: #666;
    //   font-weight: normal;
    //   text-align: center;
    //   line-height: 100px;
    // }
    .sub-list{
      margin-top: 20px;
      background-color: #fff;

      h3{
        font-size: 28px;
        color: #666;
        font-weight: normal;
        text-align: center;
        line-height: 100px;
      }

      ul{
        display: flex;
        padding: 0 32px;
        flex-wrap: wrap;

        li{
          width: 168px;
          height: 160px;

          a{
            text-align: center;
            display: block;
            font-size: 16px;

            img{
              width: 100px;
              height: 100px;
            }

            p{
              line-height: 40px;
            }
          }

          a:hover{
            color: $xtxColor;
          }
        }
      }
    }

    .ref-goods{
      background-color: #fff;
      margin-top: 20px;
      position: relative;

      .head{
        h3{
          font-size: 28px;
          color: #666;
          font-weight: normal;
          text-align: center;
          line-height: 100px;
        }
        .xtx-more {
          position: absolute;
          top: 20px;
          right: 20px;
        }

        .tag {
          text-align: center;
          color: #999;
          font-size: 20px;
          position: relative;
          top: -20px;
        }
      }

      .body{
        display: flex;
        padding: 0 40px 30px;
        justify-content: space-around;
      }
    }

    .bread-container {
      padding: 25px 0;
    }
  }

  .home-banner {
    width: 1240px;
    height: 500px;
    // position: absolute;
    // left: 0;
    // top: 0;
    margin: 0 auto;
    z-index: 98;

    img {
      width: 100%;
      height: 500px;
    }
  }
</style>