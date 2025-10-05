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

// 改变筛选条件
const tabChange = () => {
  reqData.value.page = 1
  getGoodList()
}

// 声明是否加载的变量标志
const disabled = ref(false)
// 滚动页面增添数据并拼接数据
const load = async () => {
  // 请求数据的 page + 1
  reqData.value.page++
  // 重新请求数据
  const res = await getSubCategoryAPI(reqData.value)
  // 将新老数据进行拼接
  // goodList.value = goodList.value.concat(res.result.items)
  goodList.value = [...goodList.value, ...res.result.items]
  // 判断是否还有数据，如果没有，则停止加载
  if(res.result.items.length === 0){
    disabled.value = true
  }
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
      <!-- 利用 elementPlus 的 v-infinite-scroll 来处理滚动页面增添数据 -->
      <!-- :infinite-scroll-disabled="disabled" 用于停止加载，注意有加冒号，所以 disabled 是一个需要声明的变量 -->
      <div class="body" v-infinite-scroll="load" :infinite-scroll-disabled="disabled">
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