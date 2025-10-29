import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    'url': '/login',
    headers: {
      isToken: false
    },
    'method': 'post',
    'data': data
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}


// 退出方法
export function logout() {
  return request({
    'url': '/logout',
    'method': 'post'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    'url': '/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}

const loginAPI = {
  // 游客登录
  loginGuest(data) {
    return request({
      'url': '/auth/guest-login',
      'method': 'post',
      data
    })
  },
  // 绑定手机号
  bindPhone(data) {
    return request({
      'url': '/auth/bind-phone',
      'method': 'post',
      data
    })
  },
  // 发送验证码
  sendVerifict(data) {
    return request({
      'url': '/auth/send-verification',
      'method': 'post',
      data
    })
  }
}
export default loginAPI;
