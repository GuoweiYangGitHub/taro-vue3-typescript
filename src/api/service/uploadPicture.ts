import Taro from '@tarojs/taro';
import S from '~/packages/sha/s';
import config from '@/setting';
const { host, prefix, shaKey, envVersion } = config;
const s = new S(shaKey); // 加密类初始化

// 上传图片
export function uploadPicture (options) {
  const url = host + prefix + 'feedback/upload';
  const { sign, t } = s.s();
  const token = Taro.getStorageSync(envVersion + '-token');

  return new Promise((resolve, reject) => {
    Taro.uploadFile({
      url,
      ...options,
      header: {
        Authorization: `Bearer ${token}`,
        timeStamp: t,
        sign
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        }
        reject(res.data);
      },
      fail: (err) => {
        console.log('上传失败', err);
        reject(err);
      }
    });
  });
}
