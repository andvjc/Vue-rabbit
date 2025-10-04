<script setup>
  import LayoutNav from './components/LayoutNav.vue';
  import LayoutHeader from './components/LayoutHeader.vue';
  import LayoutFooter from './components/LayoutFooter.vue';
  import LayoutHeaderFixed from './components/LayoutHeaderFixed.vue';
</script>

<template>
  <LayoutHeaderFixed></LayoutHeaderFixed>
  <LayoutNav></LayoutNav>
  <LayoutHeader></LayoutHeader>
  <!-- 二级路由出口 -->
  <RouterView></RouterView>
  <LayoutFooter></LayoutFooter>
</template>