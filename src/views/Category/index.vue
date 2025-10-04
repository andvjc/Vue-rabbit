<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { queryCategoryAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getBannerAPI } from '@/apis/home';

// 应该要是一个对象类型的数据
const categoryDataById = ref({})
// 专门用于获取路由参数
const route = useRoute()
const queryCategoryById = async() => {
  // 通过 route.params.id 获取路由 id
  const res = await queryCategoryAPI( route.params.id )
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

onMounted(() => {
  queryCategoryById(),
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
    </div>
  </div>
  <!-- 轮播图 -->
  <div class="home-banner">
    <el-carousel height="500px">
      <el-carousel-item v-for="item in bannerList" :key="item.id">
        <img :src="item.imgUrl" alt="">
      </el-carousel-item>
    </el-carousel>
  </div>
</template>


<style scoped lang="scss">
  .top-category{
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