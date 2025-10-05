<script setup>
import { ArrowRight } from '@element-plus/icons-vue'

</script>

<template>
  <div class="container">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/' }">居家</el-breadcrumb-item>
        <el-breadcrumb-item>居家生活用品</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <!-- 二级分类商品模块 -->
    <div class="sub-container">
      <!-- 商品筛选按钮 -->
      <el-tabs>
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <!-- 商品列表 -->
      <div class="body">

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