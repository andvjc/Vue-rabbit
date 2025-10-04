<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { queryCategoryAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

// 应该要是一个对象类型的数据
const categoryDataById = ref({})
const route = useRoute()
const queryCategoryById = async() => {
  // 通过 useRoute.params.id 获取路由 id
  const res = await queryCategoryAPI( route.params.id )
  categoryDataById.value = res.result
}

onMounted(() => {
  queryCategoryById()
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
</template>


<style scoped lang="scss">
  .top-category{
    .bread-container {
      padding: 25px 0;
    }
  }
</style>