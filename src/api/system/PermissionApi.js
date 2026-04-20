import request from '@/utils/request';
import CrudRequest from "@/api/common/CrudRequest";

const baseURL = '/permission'

export class PermissionApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  getButtons(pid) {
    return request.get(`${this.baseURL}/getButtons?parentId=${pid}`)
  }

  getRootModule(formIdOrCode) {
    return request.get(`${this.baseURL}/getRootModule?formCode=${formIdOrCode}`);
  }

  queryRolePermission(roleId) {
    return request.get(`${baseURL}/queryRolePermission/${roleId}`)
  }

  queryUserPermission(userId) {
    return request.get(`${baseURL}/queryUserPermission/${userId}`)
  }

  hasPermission(resourceType, resourceId) {
    return request.post(`${this.baseURL}/hasPermission/${resourceType}/${resourceId}`);
  }

  hasPermissionButton(formCode, buttonCode) {
    return request.post(`${this.baseURL}/hasPermissionButton/${formCode}/${buttonCode}`);
  }

  saveOrUpdateProjectMenu(menuGrouList) {
    return request.post(`${this.baseURL}/saveOrUpdateProjectMenu`, { }, menuGrouList)
  }

  saveOrUpdateProjectMenuMobile(menuObject) {
    return request.post(`${this.baseURL}/saveOrUpdateProjectMenuMobile`, {}, menuObject)
  }
}

export default new PermissionApi();
