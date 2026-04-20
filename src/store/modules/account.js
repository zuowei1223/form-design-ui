const state = {
  refreshToken: '',
  token: '',
  tenant: '',
  expireTime: 0,
  user: null,
  username: '',
  avatar: '',
  permissions: [],
  roles: [],
  routes: [],
  currentOrg: null,
  hasAdminToken: false,
  hasAdminRole: () => {
    return false
  }
}

const mutations = {
  SET_TENANT(state, val) {
    state.accessToken = val
  },
  SET_REFRESH_TOKEN(state, val) {
    state.refreshToken = val
  },
  SET_TOKEN(state, val) {
    state.token = val
  },
  SET_EXPIRE_TIME(state, val) {
    state.expireTime = val
  },
  SET_USER(state, { data, sessionToken }) {
    state.user = data
  },
  SET_PERMISSIONS(state, val) {
    state.permissions = val
  },
  SET_USER_ROUTER(state, val) {
    state.routes = val
  },
  SET_CURRENT_ORG(state, val) {
    state.currentOrg = val
  },
  SET_ROLES: (state, roles) => {
    state.roles = roles
  }
}

const actions = {
  login({ commit }, userInfo) {
    return new Promise((resolve, reject) => {
      resolve()
    })
  },
  logout({ commit, state, dispatch }) {
    return new Promise((resolve, reject) => {
      commit('SET_TOKEN', '')
      commit('SET_ROLES', [])
      commit('SET_USER', { data: null, sessionToken: null })
      dispatch('tagsView/delAllViews', null, { root: true })
      resolve()
    })
  },
  resetToken({ commit }) {
    return new Promise(resolve => {
      commit('SET_TOKEN', '')
      commit('SET_ROLES', ['admin'])
      resolve()
    })
  },
  setRoles({ commit }, roles) {
    return new Promise(resolve => {
      commit('SET_ROLES', roles)
      resolve()
    })
  },
  getUserInfo({ commit, state }) {
    return new Promise((resolve, reject) => {
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
