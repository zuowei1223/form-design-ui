import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = `/user`;

export class UserApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  getByIdForUpdate(id) {
    return request.get(`${baseURL}/getByIdForUpdate/${id}`)
  }

  queryByOrgan(page) {
    page.limit = page.pageSize;
    if (page.searchInfo && page.searchInfo.filters && page.searchInfo.filters.length > 0) {
      page.query = page.searchInfo.filters[0].value ? page.searchInfo.filters[0].value[0] : '';
    }
    const _page = Object.assign({ pagination: false }, page, { filterBy: 'Organ' });
    return request.post(`${this.baseURL}/queryByOrgan`, {}, _page);
  }

  queryByRole(page) {
    page.limit = page.pageSize;
    if (page.searchInfo && page.searchInfo.filters && page.searchInfo.filters.length > 0) {
      page.query = page.searchInfo.filters[0].value ? page.searchInfo.filters[0].value[0] : '';
    }
    const _page = Object.assign({ pagination: false }, page, { filterBy: 'Role' });
    return request.post(`${this.baseURL}/queryByRole`, {}, _page);
  }

  updateEnabled(userId, enabled) {
    return request.put(`${baseURL}/updateEnabled/${userId}/${enabled}`)
  }

  putRole(userId, roleList) {
    return request.put(`${this.baseURL}/${userId}/putRoles`, {}, roleList);
  }

  cloneRoles(userId, copyToUsers) {
    return request.put(`${this.baseURL}/${userId}/cloneRoles`, {}, copyToUsers);
  }

  addRoleUser(userIdList, roleList) {
    return request.put(`${this.baseURL}/addRoleUser`, {}, { userIdList: userIdList, roleList: roleList });
  }

  changePassword(id, entity) {
    return request.put(`${this.baseURL}/${id}/changePassword`, {}, entity);
  }

  resetPassword(idList) {
    return request.put(`${baseURL}/reset/password`, {}, { userIds: idList })
  }

  openAppAccount(idList) {
    return request.put(`${baseURL}/openAppAccount`, {}, { userIds: idList })
  }

  passwordSecurityCheck() {
    return request.get(`${baseURL}/passwordSecurityCheck`)
  }
}

export default new UserApi();
