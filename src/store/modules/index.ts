import { defineStore } from 'pinia';

// 全局状态管理
export default defineStore('index', {
  state: () => ({
    // 自定义tabbar切换
    customTabbarActive: 0,

    isScan: false
  })
});
