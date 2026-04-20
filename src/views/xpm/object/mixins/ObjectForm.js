import CrudObjectApi from "@/api/object/CrudObjectApi";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { WorkflowStatus } from "@/fx/data/Workflow";
import { isObject } from "@/utils";
import EMScript from "@/components/ui/comp/js/EMScript";
import GlobalApi from "@/api/common/GlobalApi";
import FormAplApi from "@/api/metadata/FormAplApi";

export default {
  mixins: [EMScript],
  data() {
    return {
      // 发起流程对话框
      workflowVisible: false,

      ocr: {
        visible: false,
        type: null,
        title: '发票识别'
      },

      share: {
        visible: false,
        formCode: null,
        dataId: null
      },

      ctpl: {
        visible: false,
        data: null
      }
    }
  },
  computed: {
    formTitle() {
      return this.layoutModel && this.layoutModel.form && this.layoutModel.form.name || "";
    },
    headerTitle() {
      const tag = this.isEdit === true ? '编辑' : '新增';
      return `${tag}${this.formTitle}`
    }
  },
  methods: {
    getById(objectId) {
      return CrudObjectApi.getById(this.formCode, objectId, this.formConf.fetchFields);
    },
    getByProjectId(projectId) {
      return CrudObjectApi.getByProjectId(this.formCode, projectId, this.formConf.fetchFields);
    },
    setEntity(entity) {
      if (isObject(this.entity)) {
        Object.assign(this.entity, entity)
      } else {
        this.entity = entity
      }
    },
    getEntity() {
      return this.entity;
    },
    getSubmitEntity() {
      const vm = this
      const entity = vm.getEntity()
      return new Promise((resolve, reject) => {
        vm.$refs[vm.elFormName].validate((valid) => {
          if (valid) {
            resolve(entity)
          } else {
            reject(null)
          }
        })
      })
    },
    onBeforeSave() {
      // TODO: 提交数据
      const vm = this
      return new Promise((resolve, reject) => {
        const detailsData = {}
        if (vm.entity.__details__) {
          const details = Object.values(vm.entity.__details__)
          for (let index = 0; index < details.length; index++) {
            const detail = details[index]
            const $ref = detail.$ref
            if ($ref && $ref.isDetailGrid === true) {
              // 取得子组件的数据
              const result = $ref.getSubmitTableData()
              if (result instanceof Error) {
                return reject(result)
              }
              if ($ref.config.tag === 'attachment-list' && $ref.item.required && $ref.item.min) {
                if (!result || result.length === 0 || (result.length < $ref.item.min)) {
                  vm.$message.error(`附件列表：必填，最少需上传 ${$ref.item.min} 个！`)
                  return reject(`附件列表：必填，最少需上传 ${$ref.item.min} 个！`)
                }
              }
              // gantt 有特殊的数据结构
              detailsData[detail.form.code] = result
              if (!$ref.isGantt) {
                detailsData[detail.form.code] = result
                if ($ref.noAutoOrder !== true) {
                  result.forEach((e, index) => {
                    e.orderNo = index + 1
                  })
                }
              }
            }
          }
        }
        vm.entity.detailsData = detailsData
        vm.$refs[vm.elFormName].validate((valid) => {
          if (valid) {
            // 表单提交前验证
            const code = vm.formConf.events.beforeSubmit && vm.formConf.events.beforeSubmit.code || undefined
            if (code) {
              try {
                vm.scope = this
                const func = new Function(code)
                const result = func.apply(this)
                if (result instanceof Promise) {
                  result.then(res => {
                    resolve(res)
                  }, err => {
                    reject(err)
                  })
                } else if (result instanceof Error) {
                  if (result.message) {
                    vm.$message.error(result.message)
                  }
                  resolve(false)
                } else {
                  resolve(true)
                }
              } catch (e) {
                reject(e)
              }
            } else {
              resolve(true)
            }
          }
        })
      })
    },
    onSave() {
      this.onBeforeSave().then(result => {
        if (result) {
          this.doSaveOrUpdate(null);
        }
      }).catch((e) => {
        // Error
        console.log(e)
      })
    },
    onSaveAndStartWorkflow() {
      this.onBeforeSave().then(result => {
        if (result) {
          this.onStartWorkflow()
        }
      }).catch((e) => {
        // Error
        console.log(e)
      })
    },
    onStartWorkflow() {
      FormDefinitionApi.isRequireWorkflow(this.formCode).then(res => {
        const req = res.data.model
        if (req.required === true) {
          // 是否适合快速流程
          if (req.isFastWorkflow === true && req.deploy) {
            const deploy = req.deploy
            // 静默方式，不打开流程对话框，直接发起流程
            // 解析名称标题;
            const workflow = {
              name: '流程名称',
              comments: '流程说明',
              content: '',
              deploy: deploy
            }
            this.doSaveOrUpdate(workflow)
          } else {
            // 复杂业务，打开流程对话框，填写流程发起信息，设定特定审批人等
            this.workflowVisible = true
          }
        } else {
          this.$message.error('请开启表单审批功能，并正确设置审批流程')
          this.doSaveOrUpdate(null)
        }
      })
    },
    doSendWorkflow(workflow) {
      this.doSaveOrUpdate(workflow);
    },
    doActiveStartWorkflow() {
      if (this.$refs.EmStartWorkflow) {
        this.$refs.EmStartWorkflow.loading = false
      }
    },
    doSaveOrUpdate(workflow) {
      const vm = this
      const message = workflow ? '发送成功' : '保存成功';
      if (vm.isView) {
        vm.loading = true
        CrudObjectApi.startWorkflow(vm.formCode, vm.entity.id, workflow).then(res => {
          if (res.data.success === true) {
            // if (this.formConf.dialogMode === "newWindow") {
            //   window.opener.postMessage({
            //     type: 'addClosed',
            //     formCode: this.formCode
            //   }, '*')
            //   window.close()
            // } else {
            vm.workflowVisible = false
            vm.$message.success(message)
            vm.$emit('change', res.data.model)
            vm.onClose()
            // }
          } else {
            vm.doActiveStartWorkflow()
          }
          vm.loading = false
        }).catch(() => {
          vm.doActiveStartWorkflow()
          vm.loading = false
        })
      } else if (vm.isEdit && !vm.isDraft) {
        vm.loading = true
        CrudObjectApi.update(vm.formCode, vm.entity, workflow).then(res => {
          if (res.data.success === true) {
            // if (this.formConf.dialogMode === "newWindow") {
            //   window.opener.postMessage({
            //     type: 'addClosed',
            //     formCode: this.formCode
            //   }, '*')
            //   window.close()
            // } else {
            vm.workflowVisible = false
            vm.$message.success(message)
            vm.$emit('change', res.data.model)
            vm.onClose()
            // }
          } else {
            vm.doActiveStartWorkflow()
          }
          vm.loading = false
        }).catch(() => {
          vm.doActiveStartWorkflow()
          vm.loading = false
        })
      } else {
        vm.loading = true
        const draftId = vm.isDraft ? vm.draft.id : ''
        CrudObjectApi.create(vm.formCode, vm.entity, workflow, draftId).then(res => {
          if (res.data.success === true) {
            // if (this.formConf.dialogMode === "newWindow") {
            //   window.opener.postMessage({
            //     type: 'addClosed',
            //     formCode: this.formCode
            //   }, '*')
            //   window.close()
            // } else {
            vm.workflowVisible = false
            vm.$message.success(message)
            vm.$emit('change', res.data.model)
            vm.onClose()
            // }
          } else {
            vm.doActiveStartWorkflow()
            vm.loading = false
          }
        }).catch(() => {
          vm.doActiveStartWorkflow()
          vm.loading = false
        })
      }
    },
    handleAudit() {
      const vm = this;
      CrudObjectApi.batchAudit(vm.formCode, { idList: [vm.entity.id] }).then(res => {
        if (res.data.success === true) {
          vm.onLoad()
        }
      })
    },
    handleUnAudit() {
      const vm = this;
      CrudObjectApi.unAuditById(this.formCode, vm.entity.id).then(res => {
        if (res.data.success === true) {
          this.onLoad()
        }
      })
    },

    // -- 自定义按钮 start
    onCustomFormButton(item) {
      const vm = this
      switch (item.code) {
        case 'btn_ocr_default':
          // 发票识别
          if (item.events.before && item.events.before.id) {
            FormAplApi.getById(item.events.before.id).then(res => {
              const apl = res.data.model
              if (apl && apl.aplCode) {
                try {
                  vm.scope = vm
                  const func = new Function(apl.aplCode)
                  let result = null;
                  if (!this.entity.systemSetting) {
                    this.$message.error('请选择系统！');
                    result = false;
                  }
                  const that = this;
                  const dialogId = 'dialog-155';
                  const dialogInstance = this.openDialog(dialogId, (data, dialog) => {
                    console.log(data);
                    const detailList = [];
                    data.forEach(e => {
                      const d = onCopy_func.call(that, e);
                      detailList.push(d)
                    });
                    this.addTableDataList('grid-detail-120', detailList);
                    /* const sumAmount = Math.roundNumber(this.sumTableData('grid-detail-120', ['field_HAcHesIRsd'])
                      .field_HAcHesIRsd, 2);
                    this.entity.field_EsgNEouu3Z = sumAmount;*/
                    // 关闭对话框
                    dialog.onClose();
                  });
                  dialogInstance.setQueryParams([{
                    field: 'BUILD_ID.project_id',
                    op: 'eq',
                    value: [this.getProjectId()]
                  }, {
                    field: 'systemSettingName',
                    op: 'eq',
                    value: [this.entity['systemSetting.name']]
                  }])
                  // Function
                  function onCopy_func(source) {
                    /*拷贝对象*/
                    let target = Object.create(null);
                    target.id = "$Phantom-" + that.getNanoId();
                    target.RN = source['RN'] /*预算行号=行号*/ ;
                    target.code = source['code'] /*清单编号=清单编号*/ ;
                    target.name = source['name'] /*材料名称=名称*/ ;
                    target.model = source['model'] /*规格型号=规格型号*/ ;
                    target.brand = source['brand'] /*品牌=品牌*/ ;
                    target.field_E7aHSPQ4QI = source['field_E7aHSPQ4QI'] /*单体名称=单体名称*/ ;
                    target.systemSettingName = source['systemSettingName'] /*系统=系统*/ ;
                    target.measUnit = source['measUnit'] /*计量单位=计量单位*/ ;
                    target.requiredDate = source['requiredDate'] /*需求日期=需求日期*/ ;
                    target.valUnit = source['valUnit'] /*预算单价=单价*/ ;
                    target.applyNum = source['unApplyNum'] /*本次申请数量=未申请采购数量*/ ;
                    target.appliedNum = source['appliedNum'] /*已采购数量=已申请采购数量*/ ;
                    target.purchasedNum = source['applyNum'] /*已采购数量=已申请采购数量*/ ;
                    target.appliableNum = source['unApplyNum'] /*可申请数量*/ ;
                    target.comments = source['comments'] /* 备注=备注*/ ;
                    target['MATERIAL_ID'] = source['MATERIAL_ID'] /* 材料=材料*/ ;
                    target['MATERIAL_ID.code'] = source['MATERIAL_ID.code'];
                    target.field_E7aHSPQ4QI = source['field_E7aHSPQ4QI'];
                    return target;
                  }
                  func.call(vm, {})
                  if (result === true) {
                    vm.handleOpenOCRDialog({
                      command: item.code,
                      item
                    })
                  }
                } catch (e) {
                  console.error(apl.aplCode, e)
                }
              }
            })
          } else {
            vm.handleOpenOCRDialog({
              command: item.code,
              item
            })
          }
          break
        default:
          vm.handleCustomAction({
            command: item.code,
            item,
            type: 'all'
          })
          break
      }
    },
    handleOpenOCRDialog({ command, item }) {
      const vm = this
      vm.ocr.visible = true
      vm.ocr.type = item.ocrType
      vm.ocr.title = item.name || '发票识别'
      vm.$nextTick(() => {
        vm.$refs['OCRImport'] && (vm.$refs['OCRImport'].callbackArguments = { command, item })
      })
    },
    handleOCRCallback(data, params) {
      const vm = this
      if (data && params) {
        const { item } = params
        // 添加documents
        vm.addOCRFiles(data.fiels)
        if (item.events.after && item.events.after.id) {
          vm.$nextTick(() => {
            FormAplApi.getById(item.events.after.id).then(res => {
              const apl = res.data.model
              if (apl && apl.aplCode && data) {
                try {
                  vm.scope = vm
                  const func = new Function(apl.aplCode)
                  return func.call(vm, data)
                } catch (e) {
                  console.error(apl.aplCode, e)
                }
              }
            })
          })
        }
      }
    },
    addOCRFiles(fiels) {
      const vm = this
      // 获得document对象
      const details = vm.entity.__details__
      const $document = details && details.find(el => el.$ref && el.$ref.__config__ && el.$ref.__config__.layout === 'attachmentListLayout') || null
      if ($document) {
        $document.$ref.addDocumentFiles(fiels)
      }
    },
    // -- 自定义按钮 end

    getDraftTitle() {
      let title = ''
      const form_items = window.jQuery(this.$refs.elForm.$el).find('.el-form-item')
      for (let i = 0; i < form_items.length; i++) {
        const item = form_items[i]
        const value = window.jQuery(item).find('input').val()
        const label = window.jQuery(item).find('.el-form-item__label').text()
        if (value && label) {
          title = `${label}: ${value}`
          break
        }
      }
      return title || `更新日期：${window.moment().format('YYYY-MM-DD')}`
    },
    onSaveDraft() {
      const vm = this
      const detailsData = {}
      if (vm.entity.__details__) {
        const details = Object.values(vm.entity.__details__)
        details.forEach(detail => {
          const $ref = detail.$ref
          if ($ref && $ref.isDetailGrid === true) {
            // 取得子组件的数据
            detailsData[$ref.config.componentId] = $ref.tableData
          }
        })
      }
      const model = {}
      Object.assign(model, vm.entity, { __details__: undefined, detailsData: undefined })
      const entity = {
        id: vm.draft && vm.draft.id,
        title: vm.getDraftTitle(),
        layout_id: vm.layoutModel && vm.layoutModel.id || null,
        data: JSON.stringify({
          model: model,
          details: detailsData
        })
      }
      CrudObjectApi.createDraft(vm.formCode, entity).then(res => {
        if (res.data.success) {
          // if (this.formConf.dialogMode === "newWindow") {
          //   vm.$message.success('保存成功，请在草稿箱中查看')
          //   setTimeout(() => {
          //     window.opener.postMessage({
          //       type: 'addClosed',
          //       formCode: this.formCode
          //     }, '*')
          //     window.close()
          //   }, 1000);
          // } else {
          vm.$message.success('保存成功，请在草稿箱中查看')
          vm.$emit('change', res.data.model)
          vm.onClose()
          // }
        } else {
          vm.$error(res.data.errorCode, res.data.errorMessage)
        }
      })
    },
    getStatusText() {
      const myStatus = this.entity && this.entity['workflow.status']
      const status = WorkflowStatus.find(e => e.value === myStatus)
      return status && status.label || '--'
    },
    getMyStatusClass() {
      const status = this.entity && this.entity['workflow.status']
      if (!status) {
        return 'default'
      }
      switch (status) {
        case "WAITSIGN":
        case "PENDING":
          return 'primary'
        case "COMPLETED":
          return 'success'
        case "DRAFT":
          return 'default'
        case "BACK":
        case "CALLBACK":
        case "TERMINATED":
          return 'danger'
      }
    },
    isFormProcessable() {
      return this.layoutModel.form.processable
    },
    checkFormEditable() {
      if (this.layoutModel.form.processable) {
        const WAIT_STATUS = ["WAITSIGN", "PENDING", "COMPLETED"]
        const status = this.entity && this.entity['workflow.status']
        const auditDate = this.entity && this.entity['auditorDate']
        return !auditDate && WAIT_STATUS.indexOf(status) === -1
      }
      return false
    },
    checkFormStartWorkflow() {
      return this.checkFormEditable()
    },
    checkFormAudit() {
      return this.checkFormEditable()
    },
    checkFormUnAudit() {
      const vm = this;
      return vm.entity.auditorId !== null;
    },
    handlePrint() {
      if (this.formCode && this.entity && this.entity.id) {
        const path = `#/print/form/${this.formCode}/${this.entity.id}`
        window.open(path)
      }
    },
    onCtplOutput() {
      if (this.formCode && this.entity && this.entity.id) {
        this.ctpl.data = this.entity
        this.ctpl.visible = true
      }
    },
    onShare() {
      this.share.visible = true
      this.share.formCode = this.formCode
      if (this.entity && this.entity.id) {
        this.share.dataId = this.entity.id
      }
    },
    onClose() {
      console.log('vm.formConf.dialogMode', this.formConf)
      // if (this.formConf.dialogMode === "newWindow") {
      //   window.close()
      // } else {
      this.$emit('update:visible', false);
      this.refreshLongPolling();
      // }
    },
    refreshLongPolling() {
      GlobalApi.getLongPolling().then(res => {
        if (res.data && res.data.success) {
          this.errorRetry = 0
          this.$store.dispatch('app/setGlobalMessage', res.data.model)
        }
      }, () => {
        // Empty
      })
    }
  }
}
