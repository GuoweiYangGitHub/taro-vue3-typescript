<template>
 <container title="京A玩家俱乐部" isLayout isHideIcon>
   <view>
      <view class="webfont">{{userInfo.nickname}}</view>
      <image :src="userInfo.avatar"></image>
      <view>{{ userInfo.point }}积分</view>
      <nut-button type="primary">主要按钮</nut-button>
      <view>2</view>
      <view>2</view>
      <view>2</view>
      <view>2</view>
      <view>2</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>1233123</view>
      <view>bottom</view>
      <view @click="goMall">去商城</view>

   </view>
  </container>
</template>

<script lang="ts">
import Taro from '@tarojs/taro';
import { useUserStore, useDefaultStore } from '@/store/index';
import { storeToRefs } from 'pinia';
import { afterAuthDidShow } from '@/hooks/index';
import './index.scss';
import { defineComponent } from 'vue';
import { brandList } from '@/api/index';
export default defineComponent({
  setup () {

    afterAuthDidShow(() => {
      getBannerList();
      console.log('页面加载中。。。');
    });
const
    const store = useUserStore();
    const { userInfo } = storeToRefs(store);
    console.log(userInfo, 'userInfo');

    // 修改tab
    const defaultStore = useDefaultStore();
    defaultStore.$patch({
      customTabbarActive: 0
    });

    // 获取bannerlist
    async function getBannerList () {
      const res:any = await brandList();
      console.log('getBannerList', res.data);
    }

    function goMall () {
      Taro.navigateTo({
        url: '/pages/mall/shop/index'
      });
    }

    return {
      userInfo,
      defaultStore,
      goMall

    };
  }

});
</script>
