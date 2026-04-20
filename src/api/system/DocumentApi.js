import request from "@/utils/request";

export class DocumentApi {
  baseURL = "/doc"

  getFileById(fileId) {
    return request.get(`${this.baseURL}/file/${fileId}`)
  }

  getFileByIds(fileIds) {
    return request.post(`${this.baseURL}/file/getFileByIds`, {}, {
      fileIds
    })
  }

  getDocuments(entityId) {
    return request.post(`${this.baseURL}/document/getAttachments/${entityId}`)
  }

  downloadFile(fileId, fileName) {
    return request.download(`${this.baseURL}/file/download/${fileId}`, {}, fileName)
  }
}

export default new DocumentApi()
