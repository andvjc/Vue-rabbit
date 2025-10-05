<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { getSubCategoryAPI, queryCategoryFilterAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import GoodsItem from '../Home/components/GoodsItem.vue';

// 获取分类页面数据用于面包屑导航
const categoryFilterDataById = ref({})
const route = useRoute()

const queryCategoryFilterDate = async() => {
  const res = await queryCategoryFilterAPI(route.params.id)
  categoryFilterDataById.value = res.result
}

onMounted(() => {
  queryCategoryFilterDate()
})

// 请求商品列表数据
const goodList = ref([])
// 定义请求数据的筛选条件
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime'
})

const getGoodList = async() => {
  const res = await getSubCategoryAPI(reqData.value)
  goodList.value = res.result.items
}

onMounted(() => {
  getGoodList()
})

// 
const tabChange = () => {
  reqData.value.page = 1
  getGoodList()
}
</script>

<template>
  <div class="container">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${categoryFilterDataById.parentId}` }">{{ categoryFilterDataById.parentName }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ categoryFilterDataById.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <!-- 二级分类商品模块 -->
    <div class="sub-container">
      <!-- 商品筛选按钮 -->
      <el-tabs v-model="reqData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <!-- 商品列表 -->
      <div class="body">
        <GoodsItem v-for="goods in goodList" :goods="goods" :key="goods.id"></GoodsItem>
      </div>
    </div>
  </div>

</template>

<style lang="scss" scoped>
  .bread-container{
    padding: 25px 0;
    color: #666;
  }

  .sub-container{
    padding: 20px 10px;
    background-color: #fff;

    .body{
      display: flex;
      flex-wrap: wrap;
      padding: 0 10px;
    }
  }
</style>