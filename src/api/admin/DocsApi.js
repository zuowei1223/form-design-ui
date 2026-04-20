import request from "@/utils/request";
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/docs';

class DocsApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  getByFormId(formId) {
    return request.get(`${baseURL}/getByFormId/${formId}`)
  }

  hasDocs(formCode) {
    return request.get(`${baseURL}/hasDocs/${formCode}`)
  }
}

export default new DocsApi();
