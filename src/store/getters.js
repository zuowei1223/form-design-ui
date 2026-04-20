const getters = {
  sidebar: state => state.app.sidebar,
  size: state => state.app.size,
  device: state => state.app.device,
  viewSize: state => state.app.viewSize,
  globalMessage: state => state.app.globalMessage,
  globalConfig: state => state.app.globalConfig,
  visitedViews: state => state.tagsView.visitedViews,
  cachedViews: state => state.tagsView.cachedViews,
  token: state => state.account.token,
  avatar: state => state.account.avatar,
  name: state => state.account.name,
  user: state => state.account.user,
  roles: state => state.account.roles,
  hasAdminToken: state => state.account.hasAdminToken,
  hasAdminRole: state => state.account.hasAdminRole(),
  permission_routes: state => state.permission.routes,
  errorLogs: state => state.errorLog.logs
}
export default getters
