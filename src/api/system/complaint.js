import request from '@/utils/request'


// 首页接口
const ComplAPI = {
    // 提交投诉
    createComplaints(data) {
        return request({
            url: '/complaints',
            method: 'post',
            data
        })
    },
    // 获取投诉列表
    getComplList() {
        return request({
            url: '/complaints',
            method: 'get',
        })
    },
    // 获取投诉详情
    getComplDetail(id) {
        return request({
            url: `/complaints/${id}`,
            method: 'get',
        })
    },
}
export default ComplAPI;