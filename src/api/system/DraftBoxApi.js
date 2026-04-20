import CrudRequest from "@/api/common/CrudRequest";
import { Message, MessageBox } from "element-ui";
import request from "@/utils/request";

const baseURL = '/object/draft/box'

export class DraftBoxApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  deleteMany(formCode, idList, isConfirm = true) {
    return new Promise((resolve, reject) => {
      if (isConfirm) {
        MessageBox.confirm(`您将删除${idList.length}条数据，是否继续？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          request.delete(`${this.getBaseURL()}/delete/many`, {}, {
            formCode: formCode,
            id: idList
          }).then(res => {
            if (res.data.success === true) {
              resolve(res);
            } else {
              const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决";
              Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`);
              reject(res);
            }
          }, err => {
            const errorMessage = "服务器异常，请联系管理员解决";
            Message.error(errorMessage);
            reject(err);
          }).catch(e => {
            reject(e)
          })
        }).catch(err => {
          reject(err)
        })
      } else {
        request.delete(`${this.getBaseURL()}/delete/many`, {}, {
          formCode: formCode,
          id: idList
        }).then(res => {
          if (res.data.success === true) {
            resolve(res);
          } else {
            const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决";
            Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`);
            reject(res);
          }
        }, err => {
          const errorMessage = "服务器异常，请联系管理员解决";
          Message.error(errorMessage);
          reject(err);
        }).catch(err => {
          reject(err)
        })
      }
    })
  }
}

export default new DraftBoxApi();
