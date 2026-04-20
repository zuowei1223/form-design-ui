import request from "@/utils/request";
import CrudRequest from "@/api/common/CrudRequest";

const baseURL = '/term/condition'

export class TermConditionFilterApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  queryByOwner(formCode, layoutId) {
    return request.post(`${baseURL}/queryByOwner`, {}, { formCode, layoutId })
  }

  queryByDesign(formCode, layoutId) {
    return request.post(`${baseURL}/queryByDesign`, {}, { formCode, layoutId })
  }

  saveByDesign(formCode, layoutId, conList) {
    return request.post(`${baseURL}/${layoutId}/saveByDesign`, {}, {
      formCode,
      layoutId,
      conList
    })
  }

  saveByOwner(formCode, layoutId, conList) {
    return request.post(`${baseURL}/${layoutId}/saveByOwner`, {}, {
      formCode,
      layoutId,
      conList
    })
  }
}

export default new TermConditionFilterApi()
