<template>
 <container title="京A玩家俱乐部" isLayout isHideIcon>
   <view>
     徽章馆
   </view>
  </container>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import './index.scss';
import { useDefaultStore } from '@/store/index';

export default defineComponent({

  setup () {
    // 修改tab
    const defaultStore = useDefaultStore();
    defaultStore.$patch({
      customTabbarActive: 1
    });

    return {
      defaultStore
    };
  }
});
</script>
