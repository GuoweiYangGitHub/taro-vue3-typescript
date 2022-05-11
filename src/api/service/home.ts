import request from '@/api/request';

// 首页品牌内容
export function brandList (data = {}) {
  return request({
    url: 'brand/list',
    method: 'POST',
    data
  });
}

// 首页品牌内容点赞
export function brandLike (data = {}) {
  return request({
    url: 'brand/like',
    method: 'POST',
    data
  });
}
