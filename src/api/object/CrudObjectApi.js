import { Message, MessageBox } from "element-ui";
import { Loading } from "element-ui";
import request from "@/utils/request";
import ObjectBase from "@/api/object/ObjectBase";

export class CrudObjectApi extends ObjectBase {
  getById(formCode, id, fetchFields) {
    return request.post(`${this.getBaseURL()}/get`, {}, {
      id: id,
      formCode: formCode,
      fetchFields: fetchFields
    });
  }

  getByProjectId(formCode, projectId, fetchFields) {
    return request.post(`${this.getBaseURL()}/getByProjectId?projectId=${projectId}`, {}, {
      formCode: formCode,
      fetchFields: fetchFields
    })
  }

  create(formCode, data, workflow, draftId = '') {
    return new Promise((resolve, reject) => {
      const entity = {}
      const detailsData = data.detailsData
      Object.assign(entity, data, { __details__: undefined, detailsData: undefined })
      request.post(`${this.getBaseURL()}/create`, { draftId: draftId }, {
        formCode: formCode,
        commitWorkflow: !!workflow,
        data: {
          model: entity,
          details: detailsData,
          workflow: workflow
        }
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
      }).catch(err => {
        reject(err)
      })
    })
  }

  createBatch(formCode, dataList) {
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL()}/createMany`, {}, {
        formCode: formCode,
        dataList
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
      }).catch(err => {
        reject(err)
      })
    })
  }

  update(formCode, data, workflow, options = { loading: false }) {
    return new Promise((resolve, reject) => {
      const loading = (options || {})
      let loadingInstance = null
      if (loading === true) {
        loadingInstance = Loading.service({
          lock: true,
          text: '加载中...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
      }
      const entity = {}
      const detailsData = data.detailsData
      Object.assign(entity, data, { __details__: undefined, detailsData: undefined })
      request.put(`${this.getBaseURL()}/update`, {}, {
        formCode: formCode,
        commitWorkflow: !!workflow,
        data: {
          model: entity,
          details: detailsData,
          workflow: workflow
        }
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
        loadingInstance && loadingInstance.close()
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
        loadingInstance && loadingInstance.close()
      }).catch(err => {
        reject(err)
        loadingInstance && loadingInstance.close()
      })
    })
  }

  updateFieldById(formCode, data, options = { loading: false }) {
    return new Promise((resolve, reject) => {
      const loading = (options || {})
      let loadingInstance = null
      if (loading === true) {
        loadingInstance = Loading.service({
          lock: true,
          text: '加载中...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
      }
      const entity = {}
      Object.assign(entity, data)
      request.put(`${this.getBaseURL()}/updateFieldById`, {}, {
        formCode: formCode,
        data: {
          model: entity
        }
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
        loadingInstance && loadingInstance.close()
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
        loadingInstance && loadingInstance.close()
      }).catch(err => {
        reject(err)
        loadingInstance && loadingInstance.close()
      })
    })
  }

  updateEnabled(formCode, idList, params) {
    return new Promise((resolve, reject) => {
      const loading = Loading.service({
        lock: true,
        text: '处理中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      request.put(`${this.getBaseURL()}/updateEnabled`, params, { formCode, idList }).then(res => {
        loading.close()
        resolve(res)
      }).catch(e => {
        loading.close()
        reject(e)
      })
    })
  }

  updateDisabled(formCode, idList, params = {}) {
    return new Promise((resolve, reject) => {
      const loading = Loading.service({
        lock: true,
        text: '处理中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      request.put(`${this.getBaseURL()}/updateDisabled`, params, { formCode, idList }).then(res => {
        loading.close()
        resolve(res)
      }).catch(e => {
        loading.close()
        reject(e)
      })
    })
  }

  startWorkflow(formCode, id, workflow) {
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL()}/startWorkflow`, {}, {
        id: id,
        formCode: formCode,
        workflow: workflow
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
      }).catch(err => {
        reject(err)
      })
    })
  }

  batchStartWorkflow(formCode, ids, workflow) {
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL()}/batchStartWorkflow`, {}, {
        ids: ids,
        formCode: formCode,
        workflow: workflow
      }).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
      }).catch(err => {
        reject(err)
      })
    })
  }

  createDraft(formCode, entity) {
    return new Promise((resolve, reject) => {
      request.post(`/object/draft/box/createDraft?formCode=${formCode}`, {}, entity).then(res => {
        if (res.data.success === true) {
          resolve(res)
        } else {
          const errorMessage = (res.data.errorCode || 9001) + ":" + (res.data.errorMessage || "服务器错误")
          Message.error(errorMessage)
          reject(res)
        }
      }, err => {
        const errorMessage = "服务器异常，请联系管理员解决"
        Message.error(errorMessage)
        reject(err)
      }).catch(err => {
        reject(err)
      })
    })
  }

  deleteById(formCode, id, isConfirm = true) {
    return new Promise((resolve, reject) => {
      if (isConfirm) {
        MessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          request.delete(`${this.getBaseURL()}/${id}`, {
            formCode: formCode,
            id: id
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
        request.delete(`${this.getBaseURL()}/${id}`, {
          formCode: formCode,
          id: id
        }).then(res => {
          if (res.data.success === true) {
            resolve(res);
          } else {
            const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决";
            Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`);
            reject(res);
          }
        }, err => {
          const errorMessage = "服务器异常，请联系管理员解决"
          Message.error(errorMessage)
          reject(err)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  deleteMany(formCode, idList, isConfirm = true) {
    return new Promise((resolve, reject) => {
      if (isConfirm) {
        MessageBox.confirm(`您将删除${idList.length}条数据，是否继续？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          request.delete(`${this.getBaseURL()}/deleteMany`, {}, {
            formCode: formCode,
            idList: idList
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
        request.delete(`${this.getBaseURL()}/deleteMany`, {}, {
          formCode: formCode,
          idList: idList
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

  auditById(formCode, id) {
    return new Promise((resolve, reject) => {
      MessageBox.confirm(`审核后单据立即生效，是否继续？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then((confirm) => {
        const loading = Loading.service({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        request.put(`${this.getBaseURL()}/auditById/${id}?formCode=${formCode}`).then(res => {
          loading.close()
          if (res.data.success === true) {
            Message.success('审核成功')
            resolve(res)
          } else {
            const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决";
            Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`);
            reject(res)
          }
        }, err => {
          loading.close()
          const errorMessage = "服务器异常，请联系管理员解决";
          Message.error(errorMessage);
          reject(err);
        })
      }).catch(err => {
        reject(err)
      })
    })
  }

  batchAudit(formCode, data) {
    return new Promise((resolve, reject) => {
      MessageBox.confirm(`审核后单据立即生效，是否继续？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then((confirm) => {
        const loading = Loading.service({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        request.put(`${this.getBaseURL()}/batchAudit?formCode=${formCode}`, {}, data).then(res => {
          loading.close()
          if (res.data.success === true) {
            Message.success('审核成功')
            resolve(res)
          } else {
            const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决"
            Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`)
            reject(res)
          }
        }, err => {
          loading.close()
          const errorMessage = "服务器异常，请联系管理员解决"
          Message.error(errorMessage)
          reject(err)
        })
      }).catch(err => {
        reject(err)
      })
    })
  }

  unAuditById(formCode, id) {
    return new Promise((resolve, reject) => {
      MessageBox.confirm(`反审核单据，是否继续？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then((confirm) => {
        const loading = Loading.service({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        request.put(`${this.getBaseURL()}/unAuditById/${id}?formCode=${formCode}`).then(res => {
          loading.close()
          if (res.data.success === true) {
            Message.success('反审核成功')
            resolve(res);
          } else {
            const errorMessage = res.data.errorMessage || "服务器异常，请联系管理员解决";
            Message.error(`${res.data.errorCode || '9001'}(${errorMessage})`);
            reject(res);
          }
        }, err => {
          loading.close()
          const errorMessage = "服务器异常，请联系管理员解决";
          Message.error(errorMessage);
          reject(err);
        })
      }).catch(err => {
        reject(err)
      })
    })
  }

  importData(formCode, { headers, results }, isImport = true, isUpdate = false) {
    return new Promise((resolve, reject) => {
      MessageBox.confirm(`导入数据操作会消耗较长时间，是否继续？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then((confirm) => {
        const loading = Loading.service({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        request.post(`${this.getBaseURL()}/impData`, {}, {
          isUpdate,
          isImport,
          formCode,
          headers,
          results
        }).then(res => {
          loading.close()
          if (res.data.success === true) {
            resolve(res);
          } else {
            let errorMessage = null
            const errorMessages = []
            res.data.rows.some((rRow, rIndex) => {
              if (rRow.errorCode !== 0 && rRow.errorMessage != null) {
                errorMessages.push(`第 ${rIndex + 1} 行数据： ` + rRow.errorMessage.join(', '))
              }
            })
            errorMessage = errorMessages.join('<br/>')
            Message.error({
              dangerouslyUseHTMLString: true,
              message: `${errorMessage || res.data.errorMessage || '服务器异常，请联系管理员解决'}`
            });
            resolve(res);
          }
        }, (err) => {
          loading.close()
          reject(err)
        })
      }).catch(err => {
        reject(err)
      })
    })
  }

  addendum(formCode, id, data, isConfirm = true) {
    return new Promise((resolve, reject) => {
      if (isConfirm) {
        MessageBox.confirm('追加附件, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          request.put(`${this.getBaseURL()}/addendum/${id}`, {
            formCode: formCode,
            id: id
          }, data).then(res => {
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
      }
    })
  }
}

export default new CrudObjectApi();
