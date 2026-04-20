import CrudRequest from '@/api/common/CrudRequest';
import request from "@/utils/request";

const baseURL = '/sys/config';

class AppConfigApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  getConfig(key) {
    return request.get(`${baseURL}/get/${key}`)
  }

  getConfigs(keys) {
    return request.post(`${baseURL}/getConfigs`, {}, keys)
  }

  IsPrintByPDF() {
    return new Promise(resolve => {
      this.getConfig("IS_PRINT_BY_PDF").then(res => {
        // 批量打印
        const IS_PRINT_BY_PDF = res.data.model && res.data.model.IS_PRINT_BY_PDF || 'false'
        resolve(IS_PRINT_BY_PDF && IS_PRINT_BY_PDF.toLowerCase() === 'true' && true)
      }).catch(() => {
        resolve(false)
      })
    })
  }
}

export default new AppConfigApi();
