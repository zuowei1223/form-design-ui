import request from "@/utils/request";
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/role';

export class RoleApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  saveAuthority(data) {
    return request.post(`/role/authority/saveAuthority`, undefined, data);
  }

  saveSourceAuthority(data) {
    return request.post(`/role/authority/saveSourceAuthority`, undefined, data);
  }

  putUsers(roleId, userIds) {
    return request.put(`${baseURL}/${roleId}/putUsers`, {}, { userIds })
  }

  queryListAsGroup() {
    return request.post(`${baseURL}/queryListAsGroup`)
  }

  queryAuthorityListAsGroup(userId) {
    return request.post(`${baseURL}/queryAuthorityListAsGroup/${userId}`)
  }

  queryRoleAuthority(formId, roleId) {
    return request.post(`/role/authority/queryRoleAuthority?formId=${formId}&roleId=${roleId}`);
  }

  hasButtonAuthority(formCode, buttonCode) {
    return request.post(`/role/authority/hasButtonAuthority?formCode=${formCode}&buttonCode=${buttonCode}`);
  }

  queryFormBtnAuthority(formId, buttonCode) {
    return request.post(`/role/authority/queryFormBtnAuthority?formId=${formId}&buttonCode=${buttonCode}`);
  }

  getFormAuthority(formIdOrCodeList) {
    return request.post(`/role/authority/getFormAuthority`, {}, formIdOrCodeList);
  }

  queryUserByRole(roleId) {
    return request.post(`/user/queryByRole`, {}, {
      roleId: roleId,
      filterBy: 'Role',
      enabled: true
    })
  }

  getRolesByUserId(userId) {
    return request.get(`/role/getRolesByUserId/${userId}`)
  }
}

export default new RoleApi();
