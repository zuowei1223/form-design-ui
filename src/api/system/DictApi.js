import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/dict';

export class DictApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  listByKey(rootKey) {
    return request.post(`${this.baseURL}/rootKey/${rootKey}`);
  }

  saveDictList(rootKey, dictList) {
    return request.post(`${this.baseURL}/${rootKey}/saveDictList`, null, dictList);
  }
}

export default new DictApi();
