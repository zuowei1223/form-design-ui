import Cookies from 'js-cookie'

const state = {
  sidebar: {
    opened: Cookies.get('sidebarStatus') ? !!+Cookies.get('sidebarStatus') : true,
    withoutAnimation: false
  },
  device: 'desktop',
  size: Cookies.get('size') || 'medium',
  viewSize: Cookies.get('viewSize') || 'x-large',
  globalMessage: {},
  globalConfig: {},
  pageSize: 20
}

const mutations = {
  TOGGLE_SIDEBAR: state => {
    state.sidebar.opened = !state.sidebar.opened
    state.sidebar.withoutAnimation = false
    if (state.sidebar.opened) {
      Cookies.set('sidebarStatus', 1)
    } else {
      Cookies.set('sidebarStatus', 0)
    }
  },
  CLOSE_SIDEBAR: (state, withoutAnimation) => {
    Cookies.set('sidebarStatus', 0)
    state.sidebar.opened = false
    state.sidebar.withoutAnimation = withoutAnimation
  },
  TOGGLE_DEVICE: (state, device) => {
    state.device = device
  },
  SET_SIZE: (state, size) => {
    state.size = size
    Cookies.set('size', size)
  },
  SET_VIEW_SIZE: (state, viewSize) => {
    state.viewSize = viewSize;
    Cookies.set('viewSize', viewSize);
  },
  SET_GLOBAL_MESSAGE: (state, globalMessage) => {
    state.globalMessage = globalMessage
  },
  SET_GLOBAL_CONFIG: (state, globalConfig) => {
    state.globalConfig = globalConfig
  },
  SET_PAGINATION_PAGE_SIZE(state, pageSize) {
    state.pageSize = pageSize
  }
}

const actions = {
  toggleSideBar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  closeSideBar({ commit }, { withoutAnimation }) {
    commit('CLOSE_SIDEBAR', withoutAnimation)
  },
  toggleDevice({ commit }, device) {
    commit('TOGGLE_DEVICE', device)
  },
  setSize({ commit }, size) {
    commit('SET_SIZE', size)
  },
  setViewSize({ commit }, viewSize) {
    commit('SET_VIEW_SIZE', viewSize);
  },
  setGlobalMessage({ commit }, globalMessage) {
    commit('SET_GLOBAL_MESSAGE', globalMessage);
  },
  setGlobalConfig({ commit }, globalConfig) {
    commit('SET_GLOBAL_CONFIG', globalConfig);
  },
  setPaginationPageSize({ commit }, val) {
    commit('SET_PAGINATION_PAGE_SIZE', val)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
