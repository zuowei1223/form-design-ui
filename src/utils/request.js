import axios from 'axios'

import { Message } from 'element-ui'

const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API || '/',
  timeout: 120000,
  responseType: 'json',
  validateStatus(status) {
    return status === 200
  }
})

service.interceptors.request.use(
  config => {
    return config
  },
  error => {
    // console.log(error)
    return Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use((config) => {
  return config
}, (error) => {
  if (!error.response) {
    return Promise.reject(error)
  }
  const errorMessage = error.response.data === null ? '服务器异常，请联系后台管理员' : error.response.data.message
  switch (error.response.status) {
    case 404:
      showCurrentMessage('服务器资源无法访问，稍后请重试')
      break
    case 403:
      showCurrentMessage('您暂无该操作权限')
      break
    case 401:
      showCurrentMessage('用户登录信息已失效，请重新登录')
      break
    default:
      if (errorMessage) {
        showCurrentMessage(errorMessage)
      }
      break
  }
  return Promise.reject(error)
})

const request = {
  http(opt) {
    return service.request(opt);
  },

  get(url, params = {}) {
    return service.get(url, params, {
      transformRequest: [(params) => {
        return tansParams(params)
      }],
      headers: {
        'Content-Type': 'application/json'
      }
    })
  },

  post(url, params = {}, data = {}) {
    return service.request({
      method: 'post',
      url: url,
      params: params,
      data: data,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  },

  put(url, params, data) {
    return service.request({
      method: 'put',
      url: url,
      params: params,
      data: data,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  },

  delete(url, params, data) {
    return service.request({
      method: 'delete',
      url: url,
      params: params,
      data: data,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  },

  getWithoutToken(url, params) {
    return axios.request({
      baseURL: process.env.VUE_APP_BASE_API || '/',
      url: url,
      method: 'get',
      params: params,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }
}

function tansParams(params) {
  let result = ''
  Object.keys(params).forEach((key) => {
    if (!Object.is(params[key], undefined) && !Object.is(params[key], null)) {
      result += encodeURIComponent(key) + '=' + encodeURIComponent(params[key]) + '&'
    }
  })
  return result
}

let errorMessage

function showCurrentMessage(message) {
  if (errorMessage !== message) {
    Message({
      showClose: true,
      message: message,
      type: 'error',
      duration: 5 * 1000
    })
  }
  errorMessage = message
}

export default request
