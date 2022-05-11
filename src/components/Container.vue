<template>
  <view class="page">
    <!-- 头部自定义标题 -->
    <view
      class="navbar"
      :style="{ paddingTop: systemInfo.safeArea.top + 20 + 'rpx' }"
    >
      <navbar
        :title="title"
        :isHideIcon="isHideIcon"
        :isCustomReturn="isCustomReturn"
      ></navbar>
      <!-- <image class="navbar-bg" :src="images.navbarBg"></image> -->
    </view>

    <view :class="['container', isLayout ? 'container-layout' : '']">
      <!-- 核心内容 -->
      <view class="container-con">
        <slot />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import config from '@/setting';
import { defineComponent, toRefs, onMounted } from 'vue';
import { navbarBg } from '@/assets/index';
export default defineComponent({
  name: 'Container',

  components: {},

  props: {
    title: {
      type: String,
      default: '京A玩家俱乐部',
    },
    // 是否展示按钮
    isHideIcon: {
      type: Boolean,
      default: false,
    },
    // 是否自定义返回
    isCustomReturn: {
      type: Boolean,
      default: false,
    },
    // 是否layout布局
    isLayout: {
      type: Boolean,
      default: false,
    },
  },

  setup(props) {
    const images = {
      navbarBg,
    };

    const { systemInfo } = config;

    onMounted(() => {
      console.log('组件加载');
    });

    return {
      images,
      systemInfo,
      ...toRefs(props),
    };
  },
});
</script>

<style lang="scss">
.page {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  background-image: url($backgroundUrl);
  background-size: 100% 100%;

  .container {
    box-sizing: border-box;
    display: flex;
    flex: 1;
    padding: $navbarHeight 0 0;
    position: relative;
    overflow: hidden;
  }

  .container-layout {
    padding: $navbarHeight 0 $tabbarHeight;
  }

  .container-con {
    width: 100%;
    height: 100%;
    overflow: auto;
  }
}

.navbar {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1;
  box-sizing: border-box;
  width: 100%;
  height: $navbarHeight;
  color: color(light);
  @include navbarBg;
}
</style>
