<template>
 <container title="京A玩家俱乐部" isLayout isHideIcon>
   <view>
     个人中心页面
   </view>
  </container>
</template>

<script lang="ts">
import './index.scss';
import { useDefaultStore } from '@/store/index';
import { defineComponent } from 'vue';

export default defineComponent({
  setup () {
    // 修改tab
    const defaultStore = useDefaultStore();
    defaultStore.$patch({
      customTabbarActive: 2
    });

    return {
      defaultStore
    };
  }
});
</script>
