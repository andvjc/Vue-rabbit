<script setup>
import { defineProps } from 'vue';

defineProps({
  // 主标题
  title:{
    type:String
  },
  // 副标题
  subTitle:{
    type:String
  }
})
</script>


<template>
  <div class="home-panel">
    <div class="container">
      <div class="head">
        <!-- 主副标题 -->
        <h3>
          {{ title }}
          <small>{{ subTitle }}</small>
        </h3>
      </div>
  
      <!-- 商品内容 -->
      <!-- 这里不像文本数据单一，所以通过插槽来实现 -->
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang='scss'>
  .home-panel{
    background-color: #fff;

    .head{
      padding: 40px 0;
      display: flex;
      align-items: flex-end;

      h3 {
        flex: 1;
        font-size: 32px;
        font-weight: normal;
        margin-left: 6px;
        height: 35px;
        line-height: 35px;

        small {
          font-size: 16px;
          color: #999;
          margin-left: 20px;
        }
      }
    }
  }
</style>