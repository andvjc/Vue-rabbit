<script setup>
  import LayoutNav from './components/LayoutNav.vue';
  import LayoutHeader from './components/LayoutHeader.vue';
  import LayoutFooter from './components/LayoutFooter.vue';
  import LayoutHeaderFixed from './components/LayoutHeaderFixed.vue';

  // 触发获取导航列表数据的 action
  import { useCategoryStore } from '@/stores/category';
  import { onMounted } from 'vue';

  // 实例化出导航列表数据的对象仓库
  const categoryStore = useCategoryStore()

  // 挂载后获取
  onMounted(() =>{
    // 获取数据
    categoryStore.getCategoryList()
  })
</script>

<template>
  <LayoutHeaderFixed></LayoutHeaderFixed>
  <LayoutNav></LayoutNav>
  <LayoutHeader></LayoutHeader>
  <!-- 二级路由挂载点 -->
  <RouterView></RouterView>
  <LayoutFooter></LayoutFooter>
</template>