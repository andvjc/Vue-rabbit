<script setup>
  import { useCategoryStore } from '@/stores/category';

  const categoryStore = useCategoryStore()
</script>

<template>
  <div class="home-category">
    <!-- 左侧菜单分类 -->
    <ul class="menu">
      <li v-for="item in categoryStore.categoryList" :key="item.id">
        <RouterLink to="/">{{ item.name }}</RouterLink>
        <!-- 只取前两项数据 item.children.slice(0, 2) -->
        <RouterLink v-for="i in item.children.slice(0, 2)" :key="i" to="/">{{ i.name }}</RouterLink>
        <!-- 菜单悬停弹层 -->
        <div class="layer">
          <!-- 顶部说明 -->
          <h4>
            分类推荐
            <small>根据您的购买或浏览记录推荐</small>
          </h4>
          <!-- 推荐商品卡片 -->
          <ul>
            <li v-for="i in item.goods" :key="i.id">
              <RouterLink to="/">
                <!-- 商品图片 -->
                <img :src="i.picture">
                <!-- 商品简介 -->
                <div class="info">
                  <p class="name ellipsis-2">{{ i.name }}</p>
                  <p class="desc ellipsis">{{ i.desc }}</p>
                  <p class="price"><i>¥</i>{{ i.price }}</p>
                </div>
              </RouterLink>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </div>
</template>


<style scoped lang='scss'>
  .home-category{
    width: 250px;
    height: 500px;
    background: rgba(0, 0, 0, 0.8);
    position: relative;
    z-index: 99;

    .menu{
      li{
        padding-left: 40px;
        height: 55px;
        line-height: 55px;
        // color: #fff;

        &:hover{
          background: xtxColor;
          // 关键样式 当鼠标悬停在分类菜单上时，layer盒子变成block
          .layer{
            display: block;
          }
        }

        a{
          margin-right: 4px;
          color: #fff;

          &:first-child{
            font-size: 16px;
          }
        }

        // 弹层部分
        .layer{
          width: 990px;
          height: 500px;
          background: rgba(255, 255, 255, 0.8);
          position: absolute;
          left: 250px;
          top: 0;
          display: none;
          padding: 0 15px;

          h4{
            font-size: 20px;
            font-weight: normal;
            line-height: 80px;

            small{
              font-size: 16px;
              color: #666;
            }
          }

          ul{
            display: flex;
            // 自动换行
            flex-wrap: wrap;

            li{
              width: 310px;
              height: 120px;
              margin-right: 15px;
              margin-bottom: 15px;
              padding-left: 0;
              border: 1px solid #eee;
              border-radius: 4px;
              background: #fff;

              &:nth-child(3n){
                margin-right: 0;
              }

              a{
                display: flex;
                width: 100%;
                height: 100%;
                align-items: center;
                padding: 10px;

                &:hover{
                  background: #e3f9f4;
                }

                img{
                  width: 95px;
                  height: 95px;
                }

                .info{
                  padding-left: 10px;
                  line-height: 24px;
                  overflow: hidden;

                  .name{
                    font-size: 16px;
                    color: #666;
                  }

                  .desc {
                    color: #999;
                  }

                  .price{
                    font-size: 22px;
                    color: $priceColor;

                    i {
                      font-size: 16px;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

</style>