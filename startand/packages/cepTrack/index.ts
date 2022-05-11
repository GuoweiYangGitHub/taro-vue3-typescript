import Taro from '@tarojs/taro'
import config from '@/setting'
const { envVersion, cepTrackConfig } = config

const sendCepTrack = (data) => {
  const url =
    envVersion === 'release' ? cepTrackConfig.releaseUrl : cepTrackConfig.uatUrl

  Taro.request({
    url,
    method: 'GET',
    data
  })
}

export default sendCepTrack
