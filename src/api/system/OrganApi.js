import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/organ';

export class OrganApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  getList() {
    return request.post(`${baseURL}/ext/tree/root?_expandAll=true`, {}, { pagination: false });
  }

  getTree() {
    return request.post(`${baseURL}/ext/tree/root?_expandAll=true`, {}, { pagination: false, enabled: true });
  }

  updateEnabled(organId, enabled) {
    return request.put(`${baseURL}/updateEnabled/${organId}/${enabled}`)
  }
}

export default new OrganApi();

