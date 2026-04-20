const state = {
  activeIndex: 0,
  tabs: []
}

const mutations = {
  SET_ACTIVE_INDEX(state, activeIndex) {
    state.activeIndex = activeIndex
  },
  ADD_TAB(state, tab) {
    if (!state.tabs.find(x => x.name === tab.name)) {
      state.tabs.push(tab)
    }
  },
  DEL_TAB(state, name) {
    const index = state.tabs.findIndex(x => x.name === name)
    if (index > -1) {
      state.tabs.splice(index, 1)
    }
  },
  SET_TABS(state, tabs) {
    state.tabs = tabs
  }
}

const actions = {
  setActiveIndex({ commit }, index) {
    commit('SET_ACTIVE_INDEX', index)
  },
  addTab({ commit }, tab) {
    commit('ADD_TAB', tab)
  },
  delTab({ commit }, name) {
    commit('DEL_TAB', name)
  },
  setTabs({ commit }, tabs) {
    commit('SET_TABS', tabs)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
