export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/loading/index',
    'pages/badgeHall/index',
    'pages/center/index'
  ],

  subpackages: [
    {
      root: 'pages/mall',
      pages: ['shop/index']
    }
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black',
    navigationStyle: 'custom'
  },
  tabBar: {
    custom: true,
    color: '#999',
    selectedColor: '#B90220',
    backgroundColor: '#000',
    list: [{
      pagePath: 'pages/index/index',
      iconPath: './assets/images/tabbar/icon-home-default.png',
      selectedIconPath: './assets/images/tabbar/icon-home-active.png',
      text: '首页'
    }, {
      pagePath: 'pages/badgeHall/index',
      iconPath: './assets/images/tabbar/icon-badge-hall-default.png',
      selectedIconPath: './assets/images/tabbar/icon-badge-hall-active.png',
      text: '京A徽章馆'
    },
    {
      pagePath: 'pages/center/index',
      iconPath: './assets/images/tabbar/icon-center-default.png',
      selectedIconPath: './assets/images/tabbar/icon-center-active.png',
      text: '我的'
    }]
  }
});
