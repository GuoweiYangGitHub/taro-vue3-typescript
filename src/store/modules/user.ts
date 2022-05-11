import { defineStore } from 'pinia';
import Taro from '@tarojs/taro';
import { login, getUserInfo } from '@/api/index';
import config from '@/setting';

const { envVersion } = config;

import Log from '~/packages/log/index';
// 定义用户信息
export default defineStore('userInfo', {
  state: () => ({

    // 进入小程序的入参
    query: {},

    // 是否完成登录
    isLoginComplate: false,

    // 是否获取完用户信息
    isGetUserInfo: false,

    // 登录返回的信息
    loginInfo: {
      memberId: '',
      openid: '',
      token: '',
      unionid: '',
      status: ''
    },

    // 用户信息
    userInfo: {
      memberId: '',
      openId: '',
      unionId: '',
      mobile: '',
      gender: '',
      nickname: '',
      avatar: '',
      birthday: '',
      point: 0,
      regionId: '',
      status: ''
    }
  }),

  actions: {
    // 微信登录
    async getWxCode () {
      return new Promise((resolve) => {
        Taro.login({
          success (res) {
            if (res.code) {
              resolve(res.code);
            } else {
              Taro.showToast({
                title: '登录失败，请重新进入小程序',
                icon: 'none',
                duration: 3000
              });
            }
          }
        });
      });
    },

    // 登录
    async registerLogin (data: any) {
      // 进入小程序的入参
      this.$patch({
        query: {
          ...data
        }
      });

      // 处理来源
      const channel = this.handleChannel(data);

      // 获取微信code
      const wxCode = await this.getWxCode();

      const odata = {
        appId: config.appid,
        registerChannel: channel.registerChannel,
        registerSubChannel: channel.registerSubChannel,
        channel: '',
        source: '1001',
        code: wxCode
      };

      // 登录
      const res: any = await login(odata);
      this.$patch({
        isLoginComplate: true,
        loginInfo: {
          ...res.data
        }
      });

      const { token } = res.data;

      console.log(res.data, 'res');

      // 埋点设置
      // this.carlsberg('set', 'user', 'openid', openid); // 设置openid

      Log.info('登录信息：', JSON.stringify(data.data));
      // 设置token
      Taro.setStorageSync(envVersion + '-token', token);

      // 获取用户信息
      await this.getUserInfo();
    },

    // 获取用户信息
    async getUserInfo () {
      const res: any = await getUserInfo();
      this.$patch({
        isGetUserInfo: true,
        userInfo: {
          ...res.data
        }
      });

      console.log('userInfo', res.data.nickname);
    },

    handleChannel (options: any) {
      let channel = {
        ...options
      };

      // ================== 这里 ↓ ===================
      // 动态处理来源的招募状态
      if (options.from) {
        const fromChannel = this.handleFromChannel(options.from);
        channel = Object.assign({}, fromChannel);
      }
      // ================== 这里 ↑ ===================

      return channel;
    },

    /**
   * 这里处理from参数值，匹配到值后传给后台； cpid:一级来源参数;  cid:二级来源参数;
   * 匹配不到 返回空
   * @param {String} from 来源 参数
   * @returns
   */
    handleFromChannel (from: string = '') {
      // 一级来源名单,在这名单内的才可识别
      const registerChannelList = [
        'channel_Subscription',
        'channel_Capscan',
        'channel_Weixin',
        'channel_Activity',
        'channel_Materialscan',
        'channel_Share',
        'SOURCE_PG',
        'channel_others'
      ];

      const channel = {
        registerChannel: '',
        registerSubChannel: ''
      };

      // 通过按钮或三个点去分享招募
      if (from.includes(';frmopnid:')) {
        channel.registerChannel = 'channel_Share';
        channel.registerSubChannel = '';
      }
      console.log('channel:', channel);
      const regExpChannel = /cpid\:(.*)\;mpid/;
      const regExpSubChannel = /cid\:(.*)\;adfmt/;

      const registerChannel = regExpChannel.exec(from);
      const registerSubChannel = regExpSubChannel.exec(from);
      const registerSubChannelStr: any =
        registerSubChannel && registerSubChannel[1];

      if (
        registerChannel &&
        registerChannel[1] &&
        registerChannelList.includes(registerSubChannelStr)
      ) {
        channel.registerChannel = registerChannel[1];
        channel.registerSubChannel = registerSubChannelStr;
      }

      return channel;
    }
  }
});
