// 小程序的一些默认配置
import Taro from '@tarojs/taro'
import { ConfigSetting } from '/@/types/setting'

// 根据版本切换不同域名
function checkEnvVersionHost (envVersion: string) {
  let host = '' // 域名

  /** develop: 开发版, trial: 体验版, release: 正式版 **/
  switch (envVersion) {
  case 'develop':
    host = 'https://test-tbgapplet.cbg.pub'
    break
  case 'trial':
    host = 'https://test-tbgapplet.cbg.pub'
    break
  case 'release':
    host = 'https://tbgapplet.cbg.pub'
    break
  default:
    host = 'https://tbgapplet.cbg.pub'
    break
  }

  return host
}

// ==================== 兼容h5不报错 =========================
let miniProgram
let systemInfo

if (Taro.getEnv() == 'WEAPP') {
  miniProgram = Taro.getAccountInfoSync().miniProgram
  systemInfo = Taro.getSystemInfoSync()
} else {
  miniProgram = {
    envVersion: ''
  }
  systemInfo = {
    safeArea: {
      top: 20
    }
  }
}
// ==================== 兼容h5不报错 =========================

const setting:ConfigSetting = {

  // 手机系统信息
  systemInfo: systemInfo,

  // 手机端信息
  envVersion: miniProgram.envVersion,

  // appid
  appid: miniProgram.appId,

  // sha512加密key
  shaKey: 'secretKeyForTuborgXcx',

  // 域名
  host: checkEnvVersionHost(miniProgram.envVersion),

  // url前缀
  prefix: '/tuborg/',

  // 不知道要不要废弃掉
  clientCode: '',

  // 主题字体
  fontFamilyUrl: 'https://img.cbg.pub/img/wusu/2021-11-11/0d70a2135e154462a97c5bc6cd71e6c0.ttf',

  // cdp埋点配置
  buryingConfig: {
    appKey: 'CCM84002', // 在系统中的小程序key
    appVersion: '', // 小程序版本
    appId: 'wxfbba89ebd3363834', // 小程序appId
    accountId: 'carlsberg', // 系统用户id
    getLocation: false, // 获取用户地理位置
    autoOnPullDownRefresh: false, // 监测下拉刷新事件
    autoOnReachBottom: false, // 监测上拉触底事件
    baseUrl: 'https://tracking-cdp.cbg.pub/' // 服务器地址
  },

  // sentry日志配置
  sentryConfig: {
    dsn: 'https://372e9ad4730d4709860f3cc020acc9a9@sentry.chiefclouds.com/23',
    addBreadcrumbMessage: 'My Breadcrumb'
  },

  // cep埋点
  cepTrackConfig: {
    releaseUrl: 'https://cdp.cbg.pub/!/cep4/cep-api2/tracking',
    uatUrl: 'https://cdp.cbg.pub/!/cep4/cep-api2/tracking'
  }
}

export default setting
