import request from '@/api/request';

// 获取用户总乐感值
export function getTotalPoint (data = {}) {
  return request({
    url: 'point/total',
    method: 'POST',
    data
  });
}
