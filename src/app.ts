import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './app.scss';
import { mountedGlobalComponent, mountedNutui } from '@/plugins/index';
import sendCepTrack from '~/packages/cepTrack/index';
import { useUserStore } from '@/store/index';
import Taro from '@tarojs/taro';
import config from '@/setting';
const app = createApp({

  setup () {
    // 当跳到一个不存在页面是的处理
    Taro.onPageNotFound(() => {
      Taro.switchTab({
        url: '/pages/index/index'
      });
    });

  },

  // 可以使用所有的 Vue 生命周期方法
  async mounted () {
    console.log('mounted');
  },

  // 对应 onLaunch
  async onLaunch (options) {
    console.log('onLaunch', options);
    // ================ 注册登录 ===================
    const userStore = useUserStore();
    userStore.registerLogin(options.query);
    // ================ 注册登录 ===================

    // 加载字体
    Taro.loadFontFace({
      family: 'webfont',
      global: true,
      source: `url(${config.fontFamilyUrl})`,
      success (res) {},
      fail (res) {
        console.log(res);
      }
    });

  },

  // 对应 onShow
  onShow (options) {
    // cep埋点
    if (options.query.ev === 'type:cepac') {
      sendCepTrack(options.query);
    }
    console.log('onShow', options);
  },

  // 对应 onHide
  onHide () {
    console.log('onHide');
  }

});

// ============= 挂载store ===================
app.use(createPinia());
// ============= 挂载store ===================

// ============= 注册全局组件 ===================
mountedGlobalComponent(app);
// ============= 注册全局组件 ===================

// ============= 注册nutui ===================
mountedNutui(app);
// ============= 注册nutui ===================

export default app;
