import { getCurrentInstance } from '@tarojs/taro';
import { onMounted } from 'vue';
import { useUserStore } from '@/store/index';
const Current = getCurrentInstance();
const userStore = useUserStore();

// 登录完成后执行的hooks
export function afterAuthDidShow (callback: Function) {
  let once = true;
  userStore.$subscribe((m, state) => {
    if (state.isLoginComplate && once) {
      callback();
      once = false;
    }
  });
}

export function useDidShow (callback) {
  onMounted(callback);
  Current?.page?.onShow && (Current.page.onShow = callback);
}
export function usePullDownRefresh (callback) {
  Current?.page?.onPullDownRefresh && (Current.page.onPullDownRefresh = callback);
}
export function useReachBottom (callback) {
  Current?.page?.onReachBottom && (Current.page.onReachBottom = callback);
}
