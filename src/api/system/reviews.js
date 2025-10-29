
import request from '@/utils/request'
// 评价接口
const ReviewsAPI = {
    // 获取评价
    getGoodReview(params) {
        return request({
            url: '/goods/reviews',
            method: 'get',
            params
        })
    },

    // 提交评价
    createReview(data) {
        return request({
            url: '/goods/reviews',
            method: 'post',
            data
        })
    },
    // 获取用户对某商品的评价
    getUserReview(params) {
        return request({
            url: '/goods/reviews/user-review',
            method: 'get',
            params
        })
    },
    // 商家回复评价
    getReviewReply(data) {
        return request({
            url: '/goods/reviews/reply',
            method: 'post',
            data
        })
    },
}

export default ReviewsAPI;