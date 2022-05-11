import { defineStore } from 'pinia';

// 定义模态框
export default defineStore('model', {
  state: () => ({
    allowAuthSuccessOnoff: false,
    allowRepeatScanOnoff: false
  })
});
