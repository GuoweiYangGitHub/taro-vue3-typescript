import Taro from '@tarojs/taro';
import S from '~/packages/sha/s';
import Log from '~/packages/log/index';
import { customErrorMessage } from '@/api/errorCodeMap';
import config from '@/setting';
const { host, prefix, clientCode, shaKey, envVersion } = config;
const s = new S(shaKey); // 加密类初始化
console.log(config, 'config');
export const request = (params) => {

  const { url, data, method, header, isLoading = true, isShowError = true, timeout = 20000, ...otherData } = params;

  if (isLoading) {
    Taro.showLoading({
      title: ''
    });
  }

  return new Promise((resolve, reject) => {

    const token = Taro.getStorageSync(envVersion + '-token');

    const { sign, t } = s.s();

    const defaultHeader = {
      'Authorization': `Bearer ${token}`,
      'content-type': 'application/json', // 默认值
      clientCode,
      timeStamp: t,
      sign,
      ...otherData
    };

    Taro.request({
      method, // 请求方式
      url: `${host}${prefix}${url || ''}`,
      data, // 请求参数
      header: Object.assign(defaultHeader, header), // 相同header设置将覆盖默认
      timeout: timeout, // 设置超时
      success (res) {

        // 隐藏loading
        if (isLoading) {
          Taro.hideLoading();
        }

        const code = res.data['code'];

        // 这些错误码，需要重新登录
        // if(reloadLoginErrorCodeList.includes(code)){

        // }

        // 状态异常 并且展示错误码
        if (code !== 0 && isShowError) {
          if (Object.keys(customErrorMessage).includes(code)) {
            showErrorToast(customErrorMessage[code]);
          } else {
            showErrorToast(res.data.msg);
          }

          Log.warn('请求失败：', JSON.stringify(res));
          resolve({ success: false, ...res.data });
          return;
        }

        // 请求成功
        resolve({success: true, ...res.data});
      },
      fail (err) {
        if (isLoading) {
          Taro.hideLoading();
        }

        if (isShowError) {
          showErrorToast(err);
        }

        Log.error('请求出错：', JSON.stringify(err));

        reject(err);
      }
    });
  });
};

function showErrorToast (msg: any) {
  Taro.showToast({
    title: msg,
    icon: 'none'
  });
}

export default request;
