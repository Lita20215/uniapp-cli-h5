import request from '@/utils/request'
// 订单接口
const OrderAPI = {
    // 创建新订单
    createPayOrder(data) {
      return request({
        url: '/orders/create-order',
        method: 'post',
        data
      })
    },
    // 获取订单详情
    getPaddengDetail(orderId) {
      return request({
        url: `/orders/${orderId}`,
        method: 'get',
      })
    },
    // 创建H5支付订单
    createH5Payment(data) {
        return request({
        url: '/api/create-wap-payment',
        method: 'post',
        data
        })
  },
    // 获取订单列表
    getOrderList(params) {
      return request({
        url: `/orders`,
        method: 'get',
        params
      })
    },
    // 支付宝异步结果通知
    payNotify() {
        return request({
        url: '/api/notify',
        method: 'post',
        })
    },
  }
  
  export default OrderAPI;