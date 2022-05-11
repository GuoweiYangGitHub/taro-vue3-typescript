<template>
  <view class="navbar-con">
    <nut-icon
      v-show="!isHideIcon"
      @click="goBack"
      class="return-back"
      name="left"
      size="16"
    ></nut-icon>
    <view class="navbar-title webfont">{{ title }}</view>
  </view>
</template>

<script lang="ts">
import { defineComponent, toRefs } from 'vue';
import Taro from '@tarojs/taro';

export default defineComponent({
  name: 'Navbar',

  components: {},

  props: {
    // 标题
    title: {
      type: String,
      required: true
    },
    // 是否隐藏icon
    isHideIcon: {
      type: Boolean,
      default: false
    },
    // 是否自定义返回
    isCustomReturn: {
      type: Boolean,
      default: false
    }
  },

  setup (props) {
    function goBack () {
      Taro.navigateBack({
        delta: 1,
        fail: () => {
          Taro.switchTab({
            url: '/pages/index/index'
          });
        }
      });
    }

    return {
      ...toRefs(props),
      goBack
    };
  }

});
</script>

<style lang="scss">
 .navbar-con {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    position: relative;

    .navbar-title {
      font-size: 42px;
    }
  }

  .return-back {
    position: absolute !important;
    left: 20px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
  }
</style>
