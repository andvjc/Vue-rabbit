<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import GoodsItem from '../Home/components/GoodsItem.vue';
import { useBanner } from './composables/useBanner';
import { useCategory } from './composables/useCategory';

// 获取 banner 的数据
// 接收封装的函数的返回值
const { bannerList } = useBanner()

// 获取 banner 的数据
// 接收封装的函数的返回值
const { categoryDataById } = useCategory()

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
            <!-- 添加跳转路由 -->
            <RouterLink :to="`/category/sub/${ i.id }`">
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