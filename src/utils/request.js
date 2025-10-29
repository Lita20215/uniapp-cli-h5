import store from '@/store'
import config from '@/config'
import { getToken } from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import storage from '@/utils/storage'
import { toast, showConfirm, tansParams } from '@/utils/common'
import md5 from 'md5';

let timeout = 10000
const baseUrl = config.baseUrl

// 存储刷新token的Promise
let refreshingPromise = null;
const request = config => {
  // 是否需要设置 token
  const isToken = (config.headers || {}).isToken === false
  config.header = config.header || {}
  let timestamp = new Date().getTime();
  config.header['X-TIMESTAMP'] = timestamp;
  config.header['Device-ID'] = storage.get('Device_ID');
  let sign = `timestamp=${timestamp}&secret=csB20250625!@#`; // 签名格式
  config.header['X-SIGNATURE'] = md5(sign).toLowerCase();
  if (getToken() && !isToken) {
    config.header['Authorization'] = 'Bearer ' + getToken();
  }
  // get请求映射params参数
  if (config.params) {
    let url = config.url + '?' + tansParams(config.params)
    url = url.slice(0, -1)
    config.url = url
  }
  return makeRequest(config)
}
// 请求处理 
async function makeRequest(config) {
  try {
    const res = await uniRequest(config)
    console.log(res,'res');
    
    const code = Number(res.data.code) || 0
    const msg = errorCode[code] || res.data.message || errorCode['default']
    if (res.statusCode === 401) {
      // 等待token刷新
      await refreshToken()
      // 用新token重新请求
      config.header['Authorization'] = 'Bearer ' + getToken()
      return makeRequest(config)
    }
    if (code === 500) {
      toast(msg)
      throw new Error('500')
    }
    return res.data;
  } catch (error) {
    console.log(error,'error');
    let { message } = error
        if (message === 'Network Error') {
          message = '后端接口连接异常'
        } else if (message.includes('timeout')) {
          message = '系统接口请求超时'
        } else if (message.includes('Request failed with status code')) {
          message = '系统接口' + message.substr(message.length - 3) + '异常'
        }
        toast(message)
        throw error
  }
}

// 发送请求
function uniRequest(config) {
  return new Promise((resolve, reject) => {
    uni.request({
      method: config.method || 'get' || 'put',
      timeout: config.timeout || timeout,
      url: config.baseUrl || baseUrl + config.url,
      data: config.data,
      header: config.header,
      dataType: 'json'
    }).then(res => {
      resolve(res)
    }).catch(error => {
      resolve(error)
    })
  })
}

// 刷新token
async function refreshToken() {
  // 如果已经有正在刷新的Promise，直接等待它完成
  if (refreshingPromise) {
    return refreshingPromise
  }
  // 创建刷新token的Promise
  refreshingPromise = store.dispatch('Login', { 'DeviceID': storage.get('Device_ID') })
    .catch(error => {
      // 刷新失败时清除Promise
      refreshingPromise = null
      throw error
    })
    .then(res => {
      // 刷新成功时清除Promise
      refreshingPromise = null
      return res
    })

  return refreshingPromise
}

export default request
