import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';

const baseURL = '/form/{PARENT_ID}/field';

export class FormFieldApi extends CrudRequest {
  constructor(parentId = null) {
    if (parentId) {
      super(`/form/${parentId}/field`);
    } else {
      super(baseURL);
    }
  }

  createGroupField(formId, fieldList) {
    return request.post(`/form/${formId}/field/createGroupField`, {}, fieldList);
  }

  cloneField(formId, fieldList) {
    return request.post(`/form/${formId}/field/cloneField`, {}, fieldList);
  }

  getFieldTree(formCode, maxLevel) {
    return request.post(`/form/null/field/getFieldTree?formCode=${formCode}&maxLevel=${maxLevel}`, {}, {});
  }

  listFieldByCode(formCode) {
    return request.post(`/form/null/field/list/field/${formCode}`)
  }

  getWorkflowFormField(defId) {
    return request.post(`/form/null/field/getWorkflowFormField/${defId}`)
  }

  getWorkflowConditionField(defId) {
    return request.post(`/form/null/field/getWorkflowConditionField/${defId}`)
  }

  getWorkflowUserField(defId) {
    return request.post(`/form/null/field/getWorkflowUserField/${defId}`)
  }

  getAuthorityConditionField(formId) {
    return request.post(`/form/null/field/getAuthorityConditionField/${formId}`)
  }

  getFieldList(formId, searchFields) {
    return request.post(`/form/null/field/getFieldList/${formId}`, {}, {
      fields: searchFields
    })
  }

  getFieldByName(formId, fieldName) {
    return request.post(`/form/null/field/getFieldByName/${formId}?name=${fieldName}`)
  }

  getFieldListByIds(ids) {
    return request.post(`/form/null/field/list/fields`, {}, ids);
  }

  batchUpdateLabel(fields) {
    return request.put(`/form/null/field/batchUpdateLabel`, {}, fields);
  }
}

export default new FormFieldApi();
