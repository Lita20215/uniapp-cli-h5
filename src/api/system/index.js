import upload from '@/utils/upload'
import request from '@/utils/request'


// 首页接口
const HomeAPI = {
  // 获取bannner
  getBanner() {
    return request({
      url: '/mall/banner/get-banner',
      method: 'get',
    })
  },
  // 修改商品标签
  setGoods(data) {
    return request({
      url: `/mall/goods/set-goods`,
      method: 'put',
      data
    })
  },
  // 获取商品列表
  getGoodList(params) {
    return request({
      url: '/mall/goods/get-goods-list',
      method: 'get',
      params
    })
  },
  // 获取商品详情
  getGoodDetail(goodsId) {
    return request({
      url: `/mall/goods/${goodsId}`,
      method: 'get',
    })
  },
}

export default HomeAPI;

