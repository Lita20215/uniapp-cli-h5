import config from '@/config'
import storage from '@/utils/storage'
import constant from '@/utils/constant'
import UserAPI from '@/api/system/user.js'
import { isHttp, isEmpty } from "@/utils/validate"
import { getToken, setToken, removeToken } from '@/utils/auth'
import {
  getUserProfile,
} from '@/api/system/index.js';
import loginAPI from '@/api/login';

const user = {
  state: {
    history: storage.get(constant.history) || [],
    DeviceID: storage.get(constant.DeviceID), 
    token: getToken(),
    id: storage.get(constant.id),
    name: storage.get(constant.name),
	  phone: storage.get(constant.phone),
    avatar: storage.get(constant.avatar),
    roles: storage.get(constant.roles),
    permissions: storage.get(constant.permissions),
    userPoint: storage.get(constant.userPoint) || 0,//用户积分
  },

  mutations: {
    SET_POINT: (state,value) => {
      state.userPoint = value
      storage.set(constant.userPoint, value)
    },
    SET_DEVICE_ID: (state, ID) => {
      state.DeviceID = ID
      storage.set(constant.DeviceID, ID)
    },
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_ID: (state, id) => {
      state.id = id
      storage.set(constant.id, id)
    },
    SET_NAME: (state, name) => {
      state.name = name
      storage.set(constant.name, name)
    },
    SET_PHONE: (state, phone) => {
      state.phone = phone
      storage.set(constant.phone, phone)
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
      storage.set(constant.avatar, avatar)
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
      storage.set(constant.roles, roles)
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
      storage.set(constant.permissions, permissions)
    },
    SET_HISTORY: (state, value) => {
      state.history.unshift(value);
      console.log(state.history,'state.history',state.history.length);
      let history = [...new Set(state.history)]
      if (history && history.length > 10) {
        history.pop();
      }
      storage.set(constant.history, history);
    },
    CLEAR_HISTORY: (state) => {
      state.history = []
      storage.set(constant.history, [])
    },
  },

  actions: {
    // 登录
    Login({ commit }, data) {
      console.log('Login');
      
      const deviceId = data.DeviceID
      commit('SET_DEVICE_ID', deviceId)
      return new Promise((resolve, reject) => {
        loginAPI.loginGuest({ 'Device-ID': deviceId }).then(res => {
          let { data } = res;
          if (data && data.token) {
            setToken(data.token)
            commit('SET_TOKEN', data.token)
            commit('SET_ID', data.userId)
            commit('SET_PHONE', data.phoneNumber)
          }
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 获取用户积分
    getUserPoint({ commit }) {
      return new Promise((resolve, reject) => {
        UserAPI.getPointUser().then(res => { 
          commit('SET_POINT', res.data)
        })
      })
    },
    // 缓存搜索历史
    setHistory({ commit }, value) {
      commit('SET_HISTORY', value)
    },
    // 清空搜索历史
    clearHistory({ commit }) {
      commit('CLEAR_HISTORY')
    },
  }
}

export default user
