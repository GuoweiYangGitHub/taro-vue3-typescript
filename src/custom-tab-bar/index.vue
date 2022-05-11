<template>
  <view class="tabbar">
    <image class="tabbar-bg" :src="images.tabbarBg" mode="widthFix" alt="" />
    <view class="tabbar-con">
      <view
        v-for="(item, i) in tabList"
        :class="['block', item.className]"
        :key="i"
        @click="tabClick(item, i)"
      >
        <image
          :style="item.style"
          :src="
            defaultStore.customTabbarActive
              ? item.activeImage
              : item.defaultImage
          "
        ></image>
        <view
          :class="[
            'tabbar-txt',
            defaultStore.customTabbarActive == i ? 'active' : '',
          ]"
          >{{ item.title }}</view
        >
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import Taro from '@tarojs/taro';
import { defineComponent, toRefs, reactive } from 'vue';
import { useDefaultStore } from '@/store/index';
import {
  tabbarBg,
  tabbarHomeDefault,
  tabbarHomeActive,
  tabbarCenterDefault,
  tabbarCenterActive,
  tabbarBadgeHallDefault,
  tabbarBadgeHallActive,
} from '@/assets/index';

export default defineComponent({
  name: 'Tabbar',

  components: {},

  props: {},

  setup() {
    const images = {
      tabbarBg,
      tabbarHomeDefault,
      tabbarHomeActive,
      tabbarCenterDefault,
      tabbarCenterActive,
      tabbarBadgeHallDefault,
      tabbarBadgeHallActive,
    };

    const defaultStore = useDefaultStore();

    const state = reactive({
      tabList: [
        {
          defaultImage: images.tabbarHomeDefault,
          activeImage: images.tabbarHomeActive,
          title: '首页',
          className: 'home',
          style: {
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            width: '59rpx',
            height: '60rpx',
          },
          url: '/pages/index/index',
        },
        {
          defaultImage: images.tabbarBadgeHallDefault,
          activeImage: images.tabbarBadgeHallActive,
          title: '京A徽章馆',
          className: 'badge-hall',
          style: {
            position: 'absolute',
            left: '66rpx',
            top: '10rpx',
            width: '116rpx',
            height: '116rpx',
          },
          url: '/pages/badgeHall/index',
        },
        {
          defaultImage: images.tabbarCenterDefault,
          activeImage: images.tabbarCenterActive,
          title: '我的',
          className: 'center',
          style: {
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            width: '78rpx',
            height: '94rpx',
          },
          url: '/pages/center/index',
        },
      ],
    });

    // tab切换
    function tabClick(e, i: number) {
      console.log(e.url, 'eee');

      defaultStore.$patch({
        customTabbarActive: i,
      });

      Taro.switchTab({
        url: e.url,
        fail: (err) => {
          Taro.showToast({
            icon: 'none',
            title: `跳转失败:${err}`,
          });
        },
      });
    }

    return {
      ...toRefs(state),
      tabClick,
      defaultStore,
      state,
      images,
    };
  },

  // onLoad
  onLoad() {},

  // onReady
  onReady() {},

  // 对应 onShow
  onShow() {},

  // 对应 onHide
  onHide() {},

  // 对应 onPullDownRefresh
  onPullDownRefresh() {},
});
</script>

<style lang="scss">
.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 1;
  font-size: 20px;
  height: $tabbarHeight;
  width: 100%;
}

.tabbar-bg {
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
}

.tabbar-con {
  width: 100%;
  height: 100%;
  display: flex;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;

  .block {
    flex: 1;
    position: relative;
  }

  .tabbar-txt {
    font-size: 24px;
    text-align: center;
    width: 100%;
    position: absolute;
    bottom: 30px;
    color: #fff;
  }

  .tabbar-txt.active {
    color: #000;
  }
}
</style>
