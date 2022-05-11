import config from '@/setting'
const { buryingConfig } = config

const defaultConfig = {
  appKey: 'CCM84002', // 在系统中的小程序key
  appVersion: '', // 小程序版本
  appId: 'wxfbba89ebd3363834', // 小程序appId
  accountId: 'carlsberg', // 系统用户id
  getLocation: false, // 获取用户地理位置
  autoOnPullDownRefresh: false, // 监测下拉刷新事件
  autoOnReachBottom: false, // 监测上拉触底事件
  baseUrl: 'https://tracking-cdp.cbg.pub/' // 服务器地址
}

const mergeConfig = Object.assign(defaultConfig, buryingConfig)

module.exports = mergeConfig
