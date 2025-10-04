<script setup>
import HomePanel from './HomePanel.vue'
import { getGoodsAPI } from '@/apis/home';
import { onMounted, ref } from 'vue';

const goodsProduct = ref([])

const getGoodsProduct = async() => {
  const res = await getGoodsAPI()
  goodsProduct.value = res.result
}

onMounted(() => {
  getGoodsProduct()
  console.log(goodsProduct)
})

</script>

<template>
  <div class="home-product">
    <HomePanel :title="cate.name" v-for="cate in goodsProduct" :key="cate.id">
      <!-- 插槽内容 -->
       <div class="box">
        <!-- 左侧图片 -->
        <RouterLink class="cover" to="/">
          <img v-img-lazy="cate.picture" alt="">
          <strong class="label">
            <span>{{ cate.name }}馆</span>
            <span>{{ cate.saleInfo }}</span>
          </strong>
        </RouterLink>
        <!-- 右侧商品列表 -->
         <ul class="goods-list">
          <li v-for="goods in cate.goods" :key="goods.id">
            <RouterLink class="goods-item" to="/">
              <img v-img-lazy="goods.picture" alt="">
              <p class="name ellipsis">{{ goods.name }}</p>
              <p class="desc ellipsis">{{ goods.desc }}</p>
              <p class="price">{{ goods.price }}</p>
            </RouterLink>
          </li>
         </ul>
       </div>
    </HomePanel>
  </div>
</template>

<style scoped lang='scss'>
  .home-product{
    background: #fff;
    margin-top: 20px;

    .box{
      display: flex;

      .cover{
        width: 240px;
        height: 610px;
        margin-right: 10px;
        position: relative;

        img{
          width: 100%;
          height: 100%;
        }

        .label{
          width: 188px;
          height: 66px;
          display: flex;
          font-size: 18px;
          color: #fff;
          line-height: 66px;  // 内容垂直居中
          font-weight: normal;
          position: absolute;  // 子绝父相，标签浮在图片上
          left: 0;
          // 浮在图片垂直方向的中间
          top: 50%;  // 离顶部 50% 的距离
          transform: translate3d(0, -50%, 0);  // 往上移动自身高度的 50%
          
          span{
            text-align: center;

            &:first-child{
              width: 76px;
              background: rgba(0, 0, 0, 0.9);
            }

            &:last-child {
              flex: 1;
              background: rgba(0, 0, 0, 0.7);
            }
          }
        }
      }

      .goods-list{
        width: 990px;
        display: flex;
        flex-wrap: wrap;  // 自动换行

        li{
          width: 240px;
          height: 300px;
          margin-right: 10px;
          margin-bottom: 10px;

          &:nth-child(4n) {
            margin-right: 0;
          }

          // 最后一行的四个
          &:nth-last-child(-n + 4) {
            margin-bottom: 0;
          }
        }
      }

      .goods-item{
        display: block;
        width: 220px;
        padding: 20px 30px;
        text-align: center;
        transition: all .5s;

        &:hover{
          transform: translate3d(0, -3px, 0);
          box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
        }

        img {
          width: 160px;
          height: 160px;
        }

        p {
          padding-top: 10px;
        }

        .name {
          font-size: 16px;
        }

        .desc {
          color: #999;
          height: 29px;
        }

        .price {
          color: $priceColor;
          font-size: 20px;
        }
      }
    }
  }
</style>