import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/report/{PARENT_ID}/button';

export class ReportButtonApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  genStandardButtons(parent) {
    return request.post(`${this.getBaseURL(parent)}/genStandardButtons`, {}, {});
  }

  saveCustom(entity, parent) {
    return request.post(`${this.getBaseURL(null)}/parent`, {}, entity);
  }
}

export default new ReportButtonApi();
