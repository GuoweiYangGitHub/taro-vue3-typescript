import request from '@/api/request';

// 登录
export function login (data = {}) {
  return request({
    url: 'login',
    method: 'POST',
    data
  });
}

// 获取用户信息
export function getUserInfo (data = {}) {
  return request({
    url: 'member/info',
    method: 'POST',
    data
  });
}

// 更新保存用户信息
export function expansionInfo (data = {}) {
  return request({
    url: 'member/update/expansionInfo',
    method: 'POST',
    data
  });
}

// 绑定手机号
export function bindPhone (data = {}) {
  return request({
    url: 'bindPhone',
    method: 'POST',
    data
  });
}

// 授权位置信息
export function authorizeLocation (data = {}) {
  return request({
    url: 'mission/authorizeLocation',
    method: 'POST',
    data
  });
}

// 扫码接口
export function scanCode (data = {}) {
  return request({
    url: 'code/scan',
    method: 'POST',
    isShowError: false,
    data
  });
}

// 保存订阅消息
export function saveSubscribe (data = {}) {
  return request({
    url: 'message/save',
    method: 'POST',
    data
  });
}

// 账户注销
export function userLogout (data = {}) {
  return request({
    url: 'member/withdraw',
    method: 'POST',
    data
  });
}

// 注销前查询用户订单
export function queryOrder (data = {}) {
  return request({
    url: 'member/withdraw/valid',
    method: 'POST',
    data
  });
}
