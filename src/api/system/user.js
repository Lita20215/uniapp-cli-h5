import upload from '@/utils/upload'
import request from '@/utils/request'

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
  const data = {
    oldPassword,
    newPassword
  }
  return request({
    url: '/system/user/profile/updatePwd',
    method: 'put',
    data: data
  })
}

// 查询用户个人信息
export function getUserProfile() {
  return request({
    url: '/system/user/profile',
    method: 'get'
  })
}

// 修改用户个人信息
export function updateUserProfile(data) {
  return request({
    url: '/system/user/profile',
    method: 'put',
    data: data
  })
}

// 用户头像上传
export function uploadAvatar(data) {
  return upload({
    url: '/system/user/profile/avatar',
    name: data.name,
    filePath: data.filePath
  })
}


// 用户地址接口
const UserAPI = {
  // 获取用户所有地址
  getAddresses() {
    return request({
      url: '/users/addresses/all',
      method: 'get',
    })
  },
  // 获取用户默认地址
  getDefaultAddr() {
    return request({
      url: `/users/addresses/default`,
      method: 'get',
    })
  },
  // 根据ID 获取地址详情
  getAddrDetailById(id) {
    return request({
      url: `/users/addresses/${id}`,
      method: 'get',
    })
  },
  // 更新地址
  updateAddr(id, data) {
    return request({
      url: `/users/addresses/${id}`,
      method: 'put',
      data
    })
  },
  // 删除地址
  delAddrById(id) {
    return request({
      url: `/users/addresses/${id}`,
      method: 'delete',
    })
  },
  // 创建新地址
  createAddresses(data) {
    return request({
      url: '/users/addresses',
      method: 'post',
      data
    })
  },
  // 设置默认地址
  setDefaultAddr(id) {
    return request({
      url: `/users/addresses/${id}/set-default`,
      method: 'put',
    })
  },

  // 获取所有省份列表
  getProvincesAll() {
    return request({
      url: `/area/provinces`,
      method: 'get',
    })
  },
  // 根据省份编号获取所有城市列表
  getCityById(provinceId) {
    return request({
      url: `/area/cities/${provinceId}`,
      method: 'get',
    })
  },
  // 根据城市编号获取所有地区列表
  getAraeById(cityId) {
    return request({
      url: `/area/countries/${cityId}`,
      method: 'get',
    })
  },
  // 获取用户积分
  getPointUser() {
    return request({
      url: `/auth/get-point`,
      method: 'get',
    })
  },

}

export default UserAPI;