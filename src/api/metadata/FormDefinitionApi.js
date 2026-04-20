import request from '@/utils/request';
import CrudRequest from '@/api/common/CrudRequest';
import { Loading, Message, MessageBox } from "element-ui";

const baseURL = '/form';

export class FormDefinitionApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  createForm(entity) {
    return request.post(`${baseURL}/createForm`, {}, entity);
  }

  updateForm(entity) {
    return request.put(`${baseURL}/updateForm`, {}, entity);
  }

  deleteForm(id) {
    return request.delete(`${baseURL}/deleteForm/${id}`);
  }

  copyForm(sourceId, entity) {
    return request.post(`${baseURL}/copyForm/${sourceId}`, {}, entity);
  }

  getByCode(idOrCode) {
    return request.get(`${this.baseURL}/getByCode/${idOrCode}`);
  }

  getFormAndAuthority(idOrCode) {
    return request.get(`${baseURL}/getFormLayoutByCode?formCode=${idOrCode}`)
  }

  getNextEmId() {
    return request.get(`${baseURL}/getNextEmId`)
  }

  setPropertyField(entity) {
    return request.put(`${baseURL}/setPropertyField`, {}, entity);
  }

  alterTable(id) {
    return new Promise((resolve, reject) => {
      MessageBox.confirm('立即同步数据库, 是否继续? 同步数据库不会删除字段，但是会锁定现在的字段为"不可修改"状态。', '同步数据库', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then((confirm) => {
        if (confirm) {
          const loading = Loading.service({
            lock: true,
            text: '加载中...',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
          })
          request.post(`/form/alterTable/${id}`).then(res => {
            loading.close()
            resolve(res)
          }, err => {
            loading.close()
            reject(err)
          })
        }
      }).catch(() => {
        reject()
      })
    })
  }

  isRequireWorkflow(formCode) {
    return new Promise((resolve, reject) => {
      formCode = formCode || null
      if (formCode) {
        request.post(`/form/isRequireWorkflow?formCode=${formCode}`).then(res => {
          resolve(res)
        })
      } else {
        Message.error('未指定表单编码')
        reject(null)
      }
    })
  }

  getAssociateForm(formId) {
    return request.post(`/form/associate/query?parent.id=${formId}`, {}, { pagination: false })
  }

  getExportForm(formId) {
    return request.post(`/form/getAssociateList/${formId}`)
  }

  getImportForm(formId) {
    return new Promise((resolve) => {
      request.post(`/form/null/field/list/field/${formId}`).then(res => {
        const fields = res.data.rows || []
        const importList = []
        fields.forEach(e => {
          switch (e.type) {
            case "PROJECT":
            case "CUSTOMER":
            case "CONTRACT":
            case "ACCOUNT":
            case "ASSOCIATION":
              if (!e.isDict && e.associatedForm && e.associatedForm.id !== formId && e.associatedForm.code !== 'District') {
                importList.push(e.associatedForm)
              }
              break
          }
        })
        resolve(importList)
      }, () => {
        resolve([])
      })
    })
  }

  getFormAuthorityFields(formId) {
    return new Promise((resolve) => {
      request.post(`/form/null/field/list/field/${formId}`).then(res => {
        const fields = res.data.rows || []
        const importList = []
        fields.forEach(e => {
          switch (e.type) {
            case "PROJECT":
            case "CUSTOMER":
              importList.push(e.associatedForm)
              break
          }
        })
        resolve(importList)
      }, () => {
        resolve([])
      })
    })
  }

  exportAsJson(idList) {
    return request.post(`/form/exportAsJson`, {}, { idList })
  }

  importJSON(dataList) {
    return request.post(`/form/importJSON`, {}, dataList)
  }
}

export default new FormDefinitionApi();
