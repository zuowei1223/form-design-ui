import { MessageBox, Loading } from "element-ui";
import { getToken } from "@/utils/auth";
import { DefaultPageSize } from "@/utils/Pagination";
import { WorkflowStatus } from "@/fx/data/Workflow";
import { isFormEditable, isFormAuditble, isFormBatchEditable } from "@/utils/validate"
import { export_json_to_excel, export_table_to_excel } from "@/components/Excel/Export2Excel";
import { debounce, nanoid } from "@/utils";
import FG_MATERIAL from "@/components/SFormDesign/config/group/Material";
import EMScript from './EMScript'
import Format from "@/utils/Format"
import FormFieldApi from "@/api/metadata/FormFieldApi";
import CrudObjectApi from "@/api/object/CrudObjectApi"
import AppConfigApi from "@/api/system/AppConfigApi";
import PrintConfApi from "@/api/metadata/FormAplApi";
import FormAplApi from "@/api/metadata/FormAplApi";
import FormLayoutApi from "@/api/metadata/FormLayoutApi";

export default {
  name: 'EMBaseGrid',
  mixins: [EMScript],
  props: {
    queryParams: {
      type: [Object, Array]
    }
  },
  data() {
    return {
      mainHeight: '100px',
      elMyTable: 'MainTable',
      elMyTableKey: null,
      impVisible: false,
      impProductionBom: false,
      selectRadio: null,
      selection: [],
      selected: null,
      isTree: false,
      tree: null,

      tableLoading: true,

      page: {
        pagination: false,
        start: 0,
        pageSize: 20,
        currentPage: 0,
        totalRows: 0,
        fetchFields: [],
        searchInfo: {
          // 排序
          orders: [],
          defaultOrders: [],
          // 过滤条件
          defaultFilters: [],
          filters: [],
          orFilters: [],
          havingFilters: []
        },
        termFilter: {
          orFilters: [],
          filters: []
        }
      },

      showShareModal: false,
      shareIdList: [],

      showAddendumModal: false,
      addendumId: null,

      showSelectArchivesModal: false,
      selectArchivesProjectId: null,

      biModalVisible: false,
      configurable: false,

      ctpl: {
        visible: false,
        data: null
      },

      bMapModal: {
        visible: false,
        data: null,
        onConfirm: null
      },

      aMapModal: {
        visible: false,
        data: null,
        onConfirm: null
      },

      filterInstance: {},

      infinite: {
        disabled: false,
        pageSize: 50,
        totalPages: 0,
        currentPage: 0,
        data: []
      }
    }
  },
  watch: {
    queryParams: {
      handler(queryParams) {
        this.setQueryParams(queryParams)
      },
      immediate: true,
      deep: true
    }
  },
  computed: {
    dataKey() {
      return this.drawingGrid.primaryKey || 'id'
    },
    treeProps() {
      return this.drawingGrid.tree.isTree && this.drawingGrid.tree.treeProps || {}
    },
    isTreeExpand() {
      return this.drawingGrid.tree.isTree && this.drawingGrid.tree.treeProps.isExpandAll && true
    },
    isMultipleSelect() {
      return this.drawingGrid.selection.mode === 'multiple' && !this.drawingGrid.tree.isTree
    },
    pageSize() {
      const pageSize = this.$store.state.app.pageSize
      if (DefaultPageSize.indexOf(pageSize) > -1) {
        return pageSize
      }
      return DefaultPageSize[0]
    }
  },
  methods: {
    getRecordById(id) {
      return this.findRecordById(this.getTableData(), id, this.drawingGrid.tree.isTree)
    },
    findRecordById(list, id, isTree = false) {
      if (!Array.isArray(list)) {
        return null
      }
      let resData
      for (let i = 0; i < list.length; i++) {
        const rec = list[i];
        if (rec.id === id) {
          return rec
        }
        if (isTree && Array.isArray(rec.children)) {
          resData = this.findRecordById(rec.children, id, isTree);
          if (resData) {
            return resData
          }
        }
      }
      return resData
    },
    resize() {
      debounce(this.$nextTick(() => {
        if (this.$refs && this.$refs.PageHeader && this.$refs.PageFrame) {
          // 获取子组件根元素的 DOM
          const filterDialog = this.$refs.EmTermBatch.$refs.filterDialog;
          const marginTop = filterDialog.clientHeight;
          // console.log('this.$refs.PageFrame.clientHeight', this.$refs.PageFrame.clientHeight, this.$refs.PageHeader.clientHeight)

          const mainHeight = this.$refs.PageFrame.clientHeight - this.$refs.PageHeader.clientHeight - 5
          this.mainHeight = `${mainHeight}px`
          this.tableHeight = mainHeight
          this.tableHeight = this.tableHeight < 200 ? 200 : this.tableHeight
          this.tableMarginTop = marginTop
          // console.log('this.tableHeight', this.tableHeight)
        } else if (this.$refs && this.$refs.PageFrame) {
          const mainHeight = this.$refs.PageFrame.clientHeight - 46 - 5
          this.mainHeight = `${mainHeight}px`
          this.tableHeight = mainHeight
          this.tableHeight = this.tableHeight < 200 ? 200 : this.tableHeight
        }
      }), 500, true)
    },
    doLayoutTable() {
      const vm = this
      vm.randomKey = Math.random()
      vm.$nextTick(() => {
        const $table = vm.$refs[vm.elMyTable]
        if ($table) {
          $table.doLayout()
        }
      })
    },
    getActionColumnRender(scope, item) {
      return item.title || item.name;
    },
    handleActionClick(scope, btn) {
      const vm = this
      vm.selection = [scope.row]
      const codeId = btn && btn.events && btn.events.execute && btn.events.execute.id || undefined
      if (codeId) {
        FormAplApi.getById(codeId).then(res => {
          if (res.data.success) {
            const code = res.data.model.aplCode || undefined;
            if (code) {
              vm.runScriptForRow2(btn, code, scope)
            } else {
              vm.$message.error('你没有正确定义按钮执行代码')
            }
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      } else {
        if (btn.code) {
          vm.handleTbClick(btn.code, btn)
        } else {
          vm.$message.error('操作列按钮配置错误')
        }
      }
    },
    handleTbClick(command, item) {
      const vm = this
      let selected
      // global loading
      if (item && item.hasLoading === true) {
        item.loading = true
      }
      switch (command) {
        case 'add':
        case "btn_add_default":
          // 打开新增页面
          selected = vm.selection && vm.selection[0] || null
          vm.handleAdd(selected, command, item)
          break
        case 'view':
        case 'btn_view_default':
          vm.$message.error('详情按钮配置错误')
          break
        case 'edit':
        case 'btn_edit_default':
          // 打开编辑页面
          selected = vm.selection && vm.selection[0] || null
          vm.handleEdit(selected, command, item)
          break
        case "start":
        case "btn_start_default":
          // 发送流程
          selected = vm.selection && vm.selection[0] || null
          vm.handleStartWorkflow(selected, command, item)
          break
        case "batchstart":
        case "btn_batchstart_default":
          vm.handleBatchStartWorkflow(vm.selection || [], command, item)
          break
        case 'delete':
        case 'btn_delete_default':
          // 批量删除
          vm.handleDeleteMany(vm.selection, command, item)
          break
        case 'btn_enabled_default':
          // 启用
          vm.handleEnabledMany(vm.selection, command, item)
          break
        case 'btn_disabled_default':
          // 禁用
          vm.handleDisabledMany(vm.selection, command, item)
          break
        case 'btn_import_default':
          vm.handleImport(vm.selection, command, item)
          break
        case 'btn_import_bom_default':
          vm.handleImportBom(vm.selection, command, item)
          break
        case 'btn_export_default':
          vm.handleExport()
          break
        case 'btn_print_default':
          selected = vm.selection && vm.selection[0] || null
          vm.handlePrint(selected, command, item)
          break
        case 'btn_audit_default':
          // 审核
          vm.handleAuditMany(vm.selection || [], command, item)
          break
        case 'btn_unaudit_default':
          // 反审核
          selected = vm.selection && vm.selection[0] || null
          vm.handleUnAudit(selected, command, item)
          break
        case 'btn_share_default':
          vm.handleShareObject(vm.selection, command, item)
          break
        case 'btn_addendum_default':
          if (vm.formConf.isView && vm.config.tag === 'attachment-list') {
            vm.handleAddendumObject([vm.entity], command, item)
          } else {
            vm.handleAddendumObject(vm.selection, command, item)
          }
          break
        case 'btn_select_archives_default':
          vm.handleSelectArchivesObject([vm.entity], command, item)
          break
        case 'btn_ocr_default':
          // 发票识别
          vm.handleOpenOCRDialog({
            command,
            item
          })
          break
        case 'refresh':
          vm.loadData()
          break
        case 'btn_configurable_default':
          vm.configurable = true
          break
        case 'btn_bimodal_default':
          vm.biModalVisible = true
          break
        case 'btn_contracttemplate_default':
          // 套打合同模板
          selected = vm.selection && vm.selection[0] || null
          vm.handleCtplOutput(selected, command, item)
          break
        case 'btn_paste_default':
          vm.doPaste(null)
          break
        default:
          if (typeof command === 'string' || item) {
            vm.handleCustomAction({
              selection: vm.selection,
              command,
              item,
              type: 'all'
            })
          }
          break
      }
      // global loading
      if (item && item.hasLoading === true && item.loading === true) {
        item.loading = false
      }
    },
    handleTermFilter(command, data) {
      const vm = this
      if (command === 'all') {
        vm.page.termFilter.orFilters = []
        vm.page.termFilter.filters = []
      } else {
        const params = vm.buildDefaultFilters(data.conData)
        vm.page.termFilter.orFilters = params.orFilters
        vm.page.termFilter.filters = params.andFilter
        vm.page.fetchFields.push(...params.fetchFields)
      }
      vm.loadData()
    },
    handleTbChange(command, data) {
      switch (command) {
        case 'search':
          if (data.field === "*") {
            data.fuzzyMatch = true
            const fieldList = []
            this.drawingGrid.columns.forEach(e => {
              if (e.__field__ && e.__field__.__path_name__) {
                switch (e.__field__.type) {
                  case 'TEXT':
                  case "TEXTAREA":
                  case "CODE":
                    fieldList.push(e.__field__.__path_name__)
                    break
                }
              }
            })
            data.field = fieldList.join(",")
          }
          this.page.start = 0
          this.page.currentPage = 1
          this.page.searchInfo.filters = data.op === 'isnull' || data.op === 'notnull' || data.value ? [data] : []
          this.loadData()
          break
        case 'audit-status':
          this.page.searchInfo.auditStatus = data.value
          this.loadData()
          break
        case 'workflow-status':
          this.page.searchInfo.workflowStatus = data.value
          this.loadData()
          break
        case 'adv-search':
          this.page.start = 0
          this.page.currentPage = 1
          this.page.searchInfo.advSearch = data
          this.loadData()
          break
        default:
          break
      }
    },
    /* 流程定义 开始 */
    handleStartWorkflow(row, command, item) {
      if (!row) {
        this.$message.error("请选择一条数据")
        return
      }
      if (!isFormEditable(row)) {
        return
      }
      this.workflowVisible = true;
      this.activeSelectedRow = row;
    },
    doActiveStartWorkflow() {
      if (this.$refs.EmStartWorkflow) {
        this.$refs.EmStartWorkflow.loading = false
      }
    },
    doSendWorkflow(workflow) {
      CrudObjectApi.startWorkflow(this.formCode, this.activeSelectedRow.id, workflow).then(res => {
        if (res.data.success === true) {
          this.workflowVisible = false
          this.$message.success('发送成功')
          this.loadData();
          this.isDialog && this.onClose && this.onClose();
        } else {
          this.doActiveStartWorkflow();
        }
      }, () => {
        this.doActiveStartWorkflow();
      })
    },
    handleBatchStartWorkflow(rows, command, item) {
      if (!rows || rows.length === 0) {
        this.$message.error("请至少选择一条数据")
        return
      }
      if (!isFormBatchEditable(rows)) {
        return
      }
      let existBackProcess = false
      rows.forEach(e => {
        if (e.workflow_id || e.WORKFLOW_ID) {
          existBackProcess = true
        }
      })
      if (existBackProcess) {
        this.$message.error("被驳回的流程未撤回不允许批量发起")
        return
      }
      this.workflowBatchStartVisible = true;
      this.activeSelectionRows = rows;
    },
    doActiveBatchStartWorkflow() {
      if (this.$refs.EmBatchStartWorkflow) {
        this.$refs.EmBatchStartWorkflow.loading = false
      }
    },
    doBatchSendWorkflow(workflow) {
      const ids = [];
      this.activeSelectionRows.forEach(e => {
        ids.push(e.id);
      })
      CrudObjectApi.batchStartWorkflow(this.formCode, ids, workflow).then(res => {
        if (res.data.success === true) {
          this.workflowBatchStartVisible = false
          this.$message.success('发送成功')
          this.loadData();
          this.isDialog && this.onClose && this.onClose();
        } else {
          this.doActiveBatchStartWorkflow();
        }
      }, () => {
        this.doActiveBatchStartWorkflow();
      })
    },
    /* 流程定义 结束 */

    /* 列表事件 开始 */
    async handleAdd(selected, command, item) {
      // 新增模式打开页面
      this.addVisible = true
      //
      console.log('this.formCode', this.formConf)
      // const layout = await FormLayoutApi.getLayoutById('null', this.formCode, "Edit")
      // console.log('layout.dialogMode', layout)
      // setTimeout(() => {
      //   if (layout.formConf.dialogMode === "newWindow") {
      //     const props = {
      //       targetFormCode: this.formCode,
      //       dataId: this.editDataId,
      //       isAdd: true
      //     }
      //     console.log('encodeURIComponent(JSON.stringify(props))', JSON.parse(decodeURIComponent(encodeURIComponent(JSON.stringify(props)))))
      //     // 生成唯一窗口名称防止重复打开
      //     const windowName = `add_${Date.now()}`
      //     // 打开新窗口并传递props
      //     const newWindow = window.open(
      //       `${window.location.origin}/#/addPage?data=${encodeURIComponent(JSON.stringify(props))}`,
      //       windowName
      //     )

      //     // 监听窗口关闭
      //     this.setupWindowListener(newWindow, this.formCode)
      //   } else {
      //     this.addVisible = true
      //   }
      // }, 100);
    },
    setupWindowListener(win, id) {
      const timer = setInterval(() => {
        if (win.closed) {
          clearInterval(timer)
          this.handleWindowClosed(id)
        }
      }, 500)
    },
    handleWindowClosed(id) {
      console.log(`ID为 ${id} 的详情窗口已关闭`)
    },
    handleChildMessage(event) {
      if (event.data.type === 'addClosed') {
        this.loadData()
      }
    },
    async handleEdit(row, command, item) {
      if (!row) {
        this.$message.error("请选择一条数据")
        return
      }
      if (!isFormEditable(row)) {
        return
      }
      // 验证是否可以删除
      this.editDataId = row.id
      // 编辑模式打开页面
      this.editVisible = true

      // const layout = await FormLayoutApi.getLayoutById('null', this.formCode, "Edit")
      // if (layout.formConf.dialogMode === "newWindow") {
      //   const props = {
      //     targetFormCode: this.formCode,
      //     dataId: this.editDataId,
      //     isEdit: true
      //   }
      //   console.log('encodeURIComponent(JSON.stringify(props))', JSON.parse(decodeURIComponent(encodeURIComponent(JSON.stringify(props)))))
      //   // 生成唯一窗口名称防止重复打开
      //   const windowName = `add_${Date.now()}`
      //   // 打开新窗口并传递props
      //   const newWindow = window.open(
      //     `${window.location.origin}/#/addPage?data=${encodeURIComponent(JSON.stringify(props))}`,
      //     windowName
      //   )

      //   // 监听窗口关闭
      //   this.setupWindowListener(newWindow, this.formCode)
      // } else {
      //   this.editVisible = true
      // }
    },
    handleView(row, command, item) {
      this.viewDataId = row.id
      this.viewVisible = true
    },
    handleDelete(row, command, item) {
      if (!isFormEditable(row)) {
        return
      }
      // TODO: 行操作，删除功能调用此函数，一次调用仅能删除一条数据
      if (row && row.id) {
        CrudObjectApi.deleteById(this.formCode, row.id).then(res => {
          if (res.data.success === true) {
            this.loadData()
          }
        })
      } else {
        this.$message.error("请选择要删除的单据")
      }
    },
    handleDeleteMany(rows, command, item) {
      if (!isFormEditable(rows)) {
        return
      }
      // TODO: 列表表头中删除按钮，调用此函数，批量删除数据
      if (rows && rows.length > 0) {
        const idList = rows.map(e => e.id)
        CrudObjectApi.deleteMany(this.formCode, idList).then(res => {
          if (res.data.success === true) {
            this.$message.success('删除成功')
            this.loadData()
          }
        }).catch(() => {
          // Empty
        })
      } else {
        this.$message.error("请选择要删除的单据")
      }
    },
    handleEnabledMany(rows, command, item) {
      // 启用
      const vm = this
      const idList = []
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        if (row.enabled) {
          // 无效数据
          const rowIndex = vm.tableData.findIndex(e => e.id === row.id)
          if (rowIndex !== undefined && rowIndex > -1) {
            vm.$message.error(`第${rowIndex + 1}行数据为启用状态，操作无效`)
          }
          return
        }
        idList.push(row.id)
      }
      if (idList.length > 0) {
        MessageBox.confirm(`您确定要"${item.name}"吗？`, '提醒', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          if (confirm) {
            // 提交后台
            CrudObjectApi.updateEnabled(vm.formCode, idList).then(res => {
              if (res.data.success) {
                vm.$message.success('操作成功')
                vm.loadData()
              } else {
                vm.$error(res.data.errorCode, res.data.errorMessage)
              }
            }).catch(e => {
              vm.$message.error(e.message || '网络错误')
            })
          }
        }).catch(() => {
          // Empty
        })
      } else {
        vm.$message.error("请选择禁用状态的数据")
      }
    },
    handleDisabledMany(rows, command, item) {
      // 禁用
      const vm = this
      const idList = []
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        if (!row.enabled) {
          // 无效数据
          const rowIndex = vm.tableData.findIndex(e => e.id === row.id)
          if (rowIndex !== undefined && rowIndex > -1) {
            vm.$message.error(`第${rowIndex + 1}行数据为禁用状态，操作无效`)
          }
          return
        }
        if (!isFormEditable(row)) {
          const rowIndex = vm.tableData.findIndex(e => e.id === row.id)
          if (rowIndex !== undefined && rowIndex > -1) {
            vm.$message.error(`第${rowIndex + 1}行数据为不可编辑状态，操作无效`)
          }
          return
        }
        idList.push(row.id)
      }
      if (idList.length > 0) {
        MessageBox.confirm(`您确定要"${item.name}"吗？`, '提醒', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          if (confirm) {
            // 提交后台
            CrudObjectApi.updateDisabled(vm.formCode, idList).then(res => {
              if (res.data.success) {
                vm.$message.success('操作成功')
                vm.loadData()
              } else {
                vm.$error(res.data.errorCode, res.data.errorMessage)
              }
            }).catch(e => {
              vm.$message.error(e.message || '网络错误')
            })
          }
        }).catch(() => {
          // Empty
        })
      } else {
        vm.$message.error("请选择有效状态的数据")
      }
    },
    handleCtplOutput(row, command, item) {
      if (!row) {
        this.$message.error("请选择一条数据")
        return
      }
      this.ctpl.data = row
      this.ctpl.visible = true
    },
    handleImport(selection, command, item) {
      const vm = this
      // console.log(vm.$refs[vm.elMyTable])
      vm.impVisible = true
      vm.$nextTick(() => {
        vm.$refs['EMImportModal'] && (vm.$refs['EMImportModal'].callbackArguments = { selection, command, item })
      })
    },
    handleImportBom(selection, command, item) {
      const vm = this
      // console.log(vm.$refs[vm.elMyTable])
      vm.impProductionBom = true
      vm.impVisible = true
      vm.$nextTick(() => {
        vm.$refs['EMImportModal'] && (vm.$refs['EMImportModal'].callbackArguments = { selection, command, item })
      })
    },
    handleImportExcel(file) {
      this.loadData()
    },
    handleImportDetail(data) {
      this.loadData()
    },
    handleExport() {
      this.exportTableExcel()
    },
    exportJSONExcel(rows, fileName) {
      const vm = this
      // header
      const headerObject = {}
      const header = []
      const multiHeader = vm.hasColumnGroup ? [[]] : []
      const merges = []
      const typeList = []
      let columnIndex = 0
      // 判断是否存在双重表头
      vm.drawingGrid.items.filter(column => {
        if (column.dataKey && column.hidden !== true && column.conf_column_hidden !== true) {
          columnIndex++
          if (column.isGrouper) {
            let groupIndex = 0
            let fromIndex = 0
            multiHeader[0].push(column.columnLabel)
            column.items.forEach((subcolumn) => {
              if (subcolumn.dataKey && subcolumn.hidden !== true && subcolumn.conf_column_hidden !== true) {
                fromIndex = fromIndex === 0 ? columnIndex : fromIndex
                groupIndex++
                headerObject[subcolumn.columnFullLabel] = subcolumn
                header.push(subcolumn.columnLabel)
                typeList.push(subcolumn.__field__.type)
                if (groupIndex > 1) {
                  columnIndex++
                  multiHeader[0].push('')
                }
              }
            })
            if (groupIndex > 1) {
              merges.push(`${vm.getExcelColumnName(fromIndex)}1:${vm.getExcelColumnName(columnIndex)}1`)
            } else {
              // merges.push(`${vm.getExcelColumnName(columnIndex)}1:${vm.getExcelColumnName(columnIndex)}2`)
            }
          } else {
            if (column.dataKey && column.hidden !== true && column.conf_column_hidden !== true) {
              headerObject[column.columnFullLabel] = column
              typeList.push(column.__field__.type)
            }
            if (vm.hasColumnGroup) {
              multiHeader[0].push(column.columnLabel)
              header.push('')
              merges.push(`${vm.getExcelColumnName(columnIndex)}1:${vm.getExcelColumnName(columnIndex)}2`)
            } else {
              header.push(column.columnLabel)
            }
          }
        }
      })
      const excelData = vm.formatJSONExcel(rows, headerObject, merges) // 返回的data就是 要导出的结构
      // console.log(header, multiHeader, excelData)
      // 添加序号列
      typeList.splice(0, 0, 'INTEGER')
      if (multiHeader.length > 0) {
        multiHeader[0].splice(0, 0, "序号")
        header.splice(0, 0, '')
        merges.push(`A1:A2`)
      } else {
        header.splice(0, 0, '序号')
      }
      excelData.map((row, rowIndex) => {
        row.splice(0, 0, rowIndex + 1)
      })
      export_json_to_excel({
        data: excelData,
        filename: fileName,
        multiHeader,
        header,
        typeList,
        merges,
        headerRows: vm.hasColumnGroup ? 2 : 1
      })
    },
    getExcelColumnName(index) {
      let result = String.fromCharCode(65 + parseInt(index % 26))
      let value = Number(index / 26)
      while (value >= 1) {
        value = value - 1
        result = String.fromCharCode(65 + parseInt(value % 26)) + result
        value = parseInt(value / 26)
      }
      return result
    },
    formatJSONExcel(rows, headers, merges) {
      const vm = this
      return rows.map(row => {
        return Object.keys(headers).map(key => {
          // 需要判断 字段
          const column = headers[key]
          const field = column.__field__
          const value = row[column.dataKey]
          const type = field && field.type || ''
          switch (type) {
            // case "DATETIME":
            //   return value ? window.moment(value).format('YYYY-MM-DD') : null
            case "DECIMAL":
            case "NUMBER":
            case "PRICE":
            case "CURRENCY":
            case "CURRENCYW":
            case "INTEGER":
              return value || 0
            case "PERCENTAGE":
              return (value || 0) / 100
            case "DATETIME":
              if (value) {
                return window.moment(value).format(column.formatter || 'YYYY-MM-DD')
              }
              return null
            case "CODE":
            case "WBSCODE":
            case "TEXTAREA":
            case "CLOB":
              return (value || '')
            default:
              if (vm.isWorkflowStatusColumn(column)) {
                const status = WorkflowStatus.find(e => e.value === value)
                return status && status.label || '草稿'
              } else if (vm.isAuditStatusColumn(column)) {
                return value ? '已审核' : '未审核'
              } else {
                const scope = {
                  row
                }
                const rawValue = vm.getColumnValue(scope, column)
                if (rawValue && rawValue.toString() && (rawValue.toString().indexOf('/>') > 1 || rawValue.toString().indexOf('</') > 1)) {
                  return window.jQuery(rawValue).html()
                }
                return (rawValue || '')
              }
          }
        })
      })
    },
    exportTableExcel() {
      const vm = this
      const elTable = vm.$refs[vm.elMyTable].$el
      if (elTable) {
        const tHeader = elTable.querySelector('table.el-table__header')
        const tBody = elTable.querySelector('table.el-table__body')
        const title = vm.drawingGrid && vm.drawingGrid.__associate_form__.form.name || "导出数据"
        export_table_to_excel(title, tBody, tHeader)
      }
    },
    handlePrint(row) {
      // 批量打印
      const vm = this
      const idList = vm.selection.map(e => e.id)
      if (idList && idList.length > 0) {
        AppConfigApi.IsPrintByPDF().then(IS_PRINT_BY_PDF => {
          // 批量打印
          if (IS_PRINT_BY_PDF) {
            // 支持批量打印
            const loading = Loading.service({
              lock: true,
              text: '正在打印，请稍后...',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            })
            PrintConfApi.batchPrintById(vm.formCode, idList).then(res => {
              if (res.data.success && res.data.model) {
                window.open(process.env.VUE_APP_BASE_API + `/doc/file/getPdfFileContent/${res.data.model.id}?Authorization=Bearer ${getToken()}`)
              } else {
                vm.$error(res.data.errorCode, res.data.errorMessage)
              }
              loading.close()
            }).catch(e => {
              vm.$message.error(e.message || '网络错误')
              loading.close()
            }).catch(e => {
              vm.$message.error(e.message || '网络错误')
              loading.close()
            })
          } else {
            const path = `#/print/form/${vm.formCode}/${idList[0]}`
            window.open(path)
          }
        })
      } else {
        vm.$message.error("请选择需要打印的数据")
      }
    },
    handleAuditMany(rows) {
      if (rows && rows.length > 0) {
        const objectIdList = []
        for (let i = 0; i < rows.length; i++) {
          const row = rows[i]
          if (isFormAuditble(row)) {
            objectIdList.push(row.id)
          } else {
            return
          }
        }
        if (objectIdList.length > 0) {
          CrudObjectApi.batchAudit(this.formCode, { idList: objectIdList }).then(res => {
            if (res.data.success === true) {
              this.loadData()
            }
          })
        } else {
          this.$message.error("没有未审核数据")
        }
      } else {
        this.$message.error("请选择一行数据")
      }
    },
    handleUnAudit(selected, command, item) {
      if (selected && selected.id) {
        if (!selected.auditorId) {
          this.$message.error('单据未审核，不允许反审核操作')
          return
        }
        CrudObjectApi.unAuditById(this.formCode, selected.id).then(res => {
          if (res.data.success === true) {
            this.loadData()
          }
        })
      } else {
        this.$message.error("请选择一行数据")
      }
    },
    handleShareObject(selection, command, item) {
      if (Array.isArray(selection) && selection.length > 0) {
        // 共享
        this.showShareModal = true
        this.shareIdList = []
        this.selection.forEach(x => {
          this.shareIdList.push(x.id)
        })
      } else {
        this.$message.error("请选择一行数据")
      }
    },
    handleShareObjectCallback() {
      this.loadData()
    },
    handleAddendumObject(selection, command, item) {
      if (Array.isArray(selection) && selection.length === 1) {
        // 追加附件
        if (!selection[0].auditorId) {
          this.$message.error('单据未审核，不允许追加附件操作')
          return false
        } else {
          this.showAddendumModal = true
          this.addendumId = selection[0].id
        }
      } else {
        this.$message.error("请选择一行数据")
      }
    },
    handleAddendumObjectCallback() {
      this.loadData()
    },
    handleSelectArchivesObject(selection, command, item) {
      if (Array.isArray(selection) && selection.length === 1) {
        this.showSelectArchivesModal = true
        this.selectArchivesProjectId = selection[0].project_id
      } else {
        this.$message.error("请选择一行数据")
      }
    },
    checkBtnAuthority(buttonItem, row) {
      const vm = this
      let hasAuth = false;
      if (vm.drawingGrid.authorities && vm.drawingGrid.authorities[0] && vm.drawingGrid.authorities[0].children) {
        vm.drawingGrid.authorities[0].children.forEach(item => {
          if (buttonItem.code === item.buttonCode) {
            hasAuth = item.authorized;
          }
        })
      } else {
        // 若无 authorities 默认有权限
        hasAuth = true;
      }
      // 对于增、删、修改、审核、反审核、发送功能，需要检查单据状态
      if (hasAuth) {
        switch (buttonItem.code) {
          case 'btn_edit_default': // 编辑
          case 'btn_delete_default': // 删除
            return row ? isFormEditable(row, false) : hasAuth
          case 'btn_start_default': // 发起流程
            return row ? isFormEditable(row, false) : hasAuth
          case 'btn_audit_default': // 审核
            return row ? isFormAuditble(row, false) : hasAuth
          case 'btn_unaudit_default': // 反审核
            return row ? row.auditorId && true : hasAuth
          default:
            break
        }
      }
      return hasAuth;
    },
    /* 列表事件 结束 */

    onChange() {
      this.loadData()
    },

    // TODO：Table事件操作相关
    handleSelected(row) {
      this.selection = [this.selected = row]
    },
    handleSelectionChange(selection) {
      if (selection) {
        this.selection = Array.isArray(selection) ? selection : [selection]
      } else {
        this.selection = []
      }
    },
    handleRowClick(row, column, event) {
      if (this.drawingGrid.selection.selectOnClickRow === true) {
        if (this.isMultipleSelect) {
          // 多选的情况
          this.$refs[this.elMyTable].toggleRowSelection(row)
        } else {
          // 单选的情况
          this.selectRadio = row.id
          this.handleSelected(row)
        }
      }
    },
    async handleShowDetail(scope, column) {
      debugger
      const vm = this
      const type = column.link && column.link.type || ''
      const mode = column.link && column.link.mode || ''
      switch (type) {
        case "edit": {
          vm.editDataId = scope.row[vm.dataKey]
          vm.editVisible = true
          // const layout = await FormLayoutApi.getLayoutById('null', this.formCode, "Edit")
          // if (layout.formConf.dialogMode === "newWindow") {
          //   const props = {
          //     targetFormCode: this.formCode,
          //     dataId: this.editDataId,
          //     isEdit: true
          //   }
          //   console.log('encodeURIComponent(JSON.stringify(props))', JSON.parse(decodeURIComponent(encodeURIComponent(JSON.stringify(props)))))
          //   // 生成唯一窗口名称防止重复打开
          //   const windowName = `add_${Date.now()}`
          //   // 打开新窗口并传递props
          //   const newWindow = window.open(
          //     `${window.location.origin}/#/addPage?data=${encodeURIComponent(JSON.stringify(props))}`,
          //     windowName
          //   )

          //   // 监听窗口关闭
          //   this.setupWindowListener(newWindow, this.formCode)
          // } else {
          //   this.editVisible = true
          // }
          return
        }
        case "view":
          vm.isLinkTarget = false
          switch (mode) {
            case "dialog": {
              if (vm.isReportPage) {
                // 报表穿透
                if (column.link.targetForm && column.link.targetField) {
                  vm.viewFormCode = column.link.targetForm
                  vm.viewDataId = scope.row[column.link.targetField]
                  if (vm.viewFormCode && vm.viewDataId) {
                    vm.viewVisible = true
                    vm.isLinkTarget = true
                  }
                } else {
                  vm.$message.error('报表配置不正确')
                }
              } else {
                if (column.dataKey.indexOf('.') > 0) {
                  const lastIndex = column.dataKey.lastIndexOf(".")
                  const prop = column.dataKey.substr(0, lastIndex)
                  vm.viewFormCode = column.__field__.formCode
                  vm.viewDataId = scope.row[prop]
                  if (vm.viewDataId) {
                    vm.isLinkTarget = true
                    vm.viewVisible = true
                  }
                } else {
                  vm.viewFormCode = vm.formCode
                  vm.viewDataId = scope.row[vm.dataKey]
                  vm.viewVisible = true
                  if (vm.isDetailGrid || vm.targetCode) {
                    vm.isLinkTarget = true
                  }
                }
              }
              return
            }
            case "window": {
              try {
                const urls = window.location.href.split("#")
                const endsWith = `/List/${vm.formCode}`
                if (urls[1].endsWith(endsWith)) {
                  const uri = urls[1].substr(0, urls[1].length - endsWith.length)
                  if (uri) {
                    // const target = `${urls[0]}#${uri}/View/${vm.formCode}/${scope.row.id}`
                    // const route = vm.$router.matcher.match({ path: target })
                    // 修改window嵌入小力
                    // 找到第二个斜杠的位置
                    const secondSlashIndex = uri.indexOf("/", uri.indexOf("/") + 1);
                    // 使用 substring 方法提取第二个斜杠之后的部分
                    const resultString = uri.substring(secondSlashIndex);
                    const target = `${urls[0]}#${resultString}/View/${vm.formCode}/${scope.row.id}`
                    const route = vm.$router.matcher.match({ path: target })
                    if (route) {
                      window.open(target)
                      return
                    }
                  }
                } else if (urls[1].includes(endsWith)) {
                  // menu形态下的
                  // console.log('触发了window吗5555', location.protocol + "//" + location.host + location.pathname + "#" + "/xpm/object/view/" + vm.formCode + '/' + scope.row.id)
                  // window.open('http://localhost:8000/#/xpm/object/view/Project/04b28d52-b9e5-49ab-b609-162cca2d88a2')
                  window.open(location.protocol + "//" + location.host + location.pathname + "#" + "/xpm/object/view/" + vm.formCode + '/' + scope.row.id)
                  return
                }
              } catch (e) {
                // Empty
              }
              vm.viewDataId = scope.row[vm.dataKey]
              vm.viewVisible = true
              return
            }
            case "ProjectHome": {
              const portal = window.location.href.substr(0, window.location.href.indexOf('#') + 1)
              const path = portal + `/project/Home/${scope.row.id}/object/View/Project/${scope.row.id}`
              // const path = portal + `/project/Home/${scope.row.id}/index`
              window.open(path)
              return
            }
          }
          break
        case "func":
          if (column.link && column.link.eventFunc) {
            const func = column.link.eventFunc
            const code = func && func.code
            if (code) {
              this.runScriptForRow(code, scope)
            } else {
              this.$message.error('您没有设置超链接代码，请设置')
            }
          }
          break
      }
    },

    // 排序
    handleSortChange(column) {
      // 默认远程排序
      this.page.searchInfo.orders = []
      switch (column.order) {
        case "ascending":
          this.page.searchInfo.orders = [{ prop: column.prop, order: "asc" }]
          break
        case "descending":
          this.page.searchInfo.orders = [{ prop: column.prop, order: "desc" }]
          break
        default:
          break
      }
      this.loadData()
    },

    // TODO: Table列设置相关
    isTreeColumn(column, $index) {
      if (this.drawingGrid.tree.isTree) {
        const treeField = this.drawingGrid.tree.treeProps.treeField
        return !column.isGrouper && (treeField === column.dataKey || $index === 0);
      }
      return false
    },
    getTreeIcon(scope, column) {
      const isLeaf = scope.row.children && scope.row.children.length > 0
      return isLeaf ? 'el-icon-folder' : 'el-icon-document'
    },
    tableRowStyle({ row, rowIndex }) {
      if (row.current_is_summary_row) {
        // 小计行
        return { 'background': '#efe8ea', 'font-weight': 700 }
      }
      const rowStyle = this.drawingGrid && this.drawingGrid.rowStyle
      const rowStyleCode = rowStyle && rowStyle.isCustom && rowStyle.styleFn && rowStyle.styleFn.code
      if (rowStyleCode) {
        const code = rowStyleCode
        const scope = {
          row: row,
          rowIndex: rowIndex
        }
        return this.runScriptForRow(code, scope)
      }
    },
    tableRowClassName({ row, rowIndex }) {
      return row.children && row.children.length > 0 ? 'el-table-tree-parent-row' : '';
    },
    isColumnOrGroupVisible(column) {
      if (column.isGrouper) {
        return column.items.findIndex(subColumn => this.isColumnVisible(subColumn)) > -1
      }
      return this.isColumnVisible(column)
    },
    isColumnVisible(column) {
      let visibility = column.hidden !== true
      const bind = column.behaviorBind
      if (bind !== undefined) {
        const { visible, hidden } = column.behaviorBind
        if (visible && visible.enabled && visible.fxcon) {
          // 解析表达式，是否显示
          const retValue = this.runClientScript(visible.fxcon)
          if (retValue === true) {
            visibility = true
          }
        }
        if (hidden && hidden.enabled && hidden.fxcon) {
          // 解析表达式，是否显示
          const retValue = this.runClientScript(hidden.fxcon)
          if (retValue === true) {
            visibility = false
          }
        }
      }
      return visibility
    },
    getColumnKey(column) {
      return column.__field__ && column.__field__.__path_name__ || column.__field__.column_name || undefined
    },
    getColumnOptions(cols) {
      const ids = [];
      cols.forEach(c => {
        ids.push(c.__field__.id);
      });
      return new Promise((resolve) => FormFieldApi.getFieldListByIds(ids).then(res => {
        res.data.rows.forEach(e => {
          const findIndex = cols.findIndex(c => c.__field__.id === e.id);
          if (findIndex > -1) {
            cols[findIndex].__field__.options = e && e.options || '[]'
            cols[findIndex].__field__.__slot__ = {
              options: JSON.parse(e.options) || []
            }
          }
        })
        resolve(cols)
      }, () => {
        resolve([])
      }))
    },
    getColumnValue(scope, column) {
      if (scope.row.current_is_summary_row === true) {
        return scope.row[column.dataKey]
      }
      const vm = this
      const field = column.__field__
      let value
      const onRenderCode = column.events && column.events.onRender && column.events.onRender.code
      if (onRenderCode) {
        value = this.runScriptForRow(onRenderCode, scope)
        return value
      }

      let options
      let propLabel
      let propValue
      if (field && column.dataKey) {
        let rawValue = ''
        value = scope.row[column.dataKey]
        switch (field.type) {
          case "DATETIME":
            rawValue = value ? Format.date(value, column.formatter || column.format) : value
            break
          case "BOOLEAN": {
            value = (value === true || value === 'true' || value === 1) && true
            let options = null
            if (column.canEdit === true) {
              options = vm.getStoreData(column.dataKey)
            } else {
              if (field.__slot__ && field.__slot__.options) {
                options = field.__slot__.options
              }
            }
            options = options || [{ value: true, label: "是" }, { value: false, label: "否" }]
            const item = options.find(e => e.value === value)
            rawValue = item && item.label || (value === true ? "是" : "否")
            if (item && item.color !== undefined) {
              rawValue = `<span style="color: ${item.color}">${rawValue}</span>`
            }
          }
            break
          case "SELECT":
          case "RADIO":
          case "CHECKBOX":
            if (column.canEdit || !field.isDict) {
              propLabel = field['labelField'] || 'label'
              propValue = field['valueField'] || 'value'
              options = column.canEdit ? vm.getStoreData(column.dataKey) : (field.__slot__ && field.__slot__.options || [])
              if (field.multiple) {
                if (value) {
                  value = Array.isArray(value) ? value : value.split(',')
                  const displayValues = []
                  value.forEach(v => {
                    const item = options.find(e => e[propValue] === v)
                    if (item && item[propLabel]) {
                      displayValues.push(item[propLabel])
                    }
                  })
                  rawValue = displayValues.join("、")
                }
              } else {
                const item = options.find(e => e[propValue] === value)
                rawValue = (item && item[propLabel] || rawValue) || ""
                if (item && item.color !== undefined) {
                  rawValue = `<span style="color: ${item.color}">${rawValue}</span>`
                }
              }
            } else {
              rawValue = scope.row[field.column_name + ".label"] || "--"
            }
            break
          case "PROJECT":
          case "CUSTOMER":
          case "USER":
          case "ROLE":
          case "ORGAN":
          case "DICT":
          case "COMPANY":
          case "CONTRACT":
          case "ACCOUNT":
          case "POSITION":
          case "CONTRACTSUB":
          case "ASSOCIATION":
            propLabel = field['labelField'] || 'name'
            rawValue = vm.getColumnValueData(scope, column, field, propLabel, value)
            break
          case "WORKFLOW":
            rawValue = scope.row["workflow.status"]
            break
          case "INTEGER":
            rawValue = Format.number(value, 0)
            break
          case "DECIMAL":
            rawValue = Format.number(value, (typeof field.decimals === 'undefined' || field.decimals === null) ? 2 : field.decimals)
            break
          case "NUMBER":
          case "PRICE":
          case "CURRENCY": {
            const decimals = Format.getGlobalAccuracy(field.type + '_ACCURACY') || ((typeof field.decimals === 'undefined' || field.decimals === null) ? 2 : field.decimals)
            rawValue = Format.number(value, decimals)
            break
          }
          case "PERCENTAGE":
            rawValue = Format.number(value, field.decimals || 0) + '%'
            break
          case "CODE":
          case "WBSCODE":
          case "TEXTAREA":
          case "CLOB":
            rawValue = value
            break
          case "TEXT":
          default:
            rawValue = value
            if (column.dataKey && column.dataKey.endsWith('auditorId')) {
              rawValue = rawValue ? '已审核' : '未审核'
            }
            break
        }
        return Array.isArray(rawValue) ? rawValue.join("、") : rawValue
      }
      const property = scope.column && scope.column.property
      return scope.row && scope.row[property] || "--"
    },
    getColumnValueData(scope, column, field, propLabel, value) {
      let rawValue
      if (value) {
        if (field.multiple) {
          const values = Array.isArray(value) ? value : value.split(",")
          rawValue = []
          values.forEach(e => {
            const record = this.getOptionRecord(column, field, e.trim())
            if (record) {
              const text = record && record[propLabel] || ''
              rawValue.push(text)
            }
          })
        } else {
          const record = this.getOptionRecord(column, field, value)
          rawValue = record && record[propLabel] || ''
          rawValue = rawValue || (column.displayField && scope.row[column.displayField]) || ''
        }
      }
      return rawValue
    },
    getOptionRecord(column, field, value) {
      const propValue = field['valueField'] || 'value'
      const options = this.getStoreData ? this.getStoreData(column.dataKey) : []
      return options && options.find(e => e[propValue] === value)
    },
    getStoreData(dataKey) {
      const storeObject = this.storeData && this.storeData[dataKey] || undefined
      return storeObject && storeObject.isLoaded ? storeObject.data : []
    },
    hasActionColumn(actionColumn) {
      return actionColumn && actionColumn.visible === true && actionColumn.items && actionColumn.items.length > 0
    },
    isColumnFixed(fixed) {
      switch (fixed) {
        case 'left':
        case 'right':
          return fixed
        default:
          return false
      }
    },
    isWorkflowStatusColumn(column) {
      return column.__field__.type === 'WORKFLOW' || column.__field__.__path_name__ === 'workflow.status' || column.__field__.__path_name__ === 'workflow_id.status'
    },
    isAuditStatusColumn(column) {
      return column.dataKey && column.dataKey.endsWith('auditorId')
    },
    isBooleanColumn(column) {
      return column.__field__.type === 'BOOLEAN'
    },
    isPercentageColumn(column) {
      return column.__field__.type === 'PERCENTAGE'
    },
    isImageColumn(column) {
      return column.__field__.type === 'PICTURE'
    },
    isFileColumn(column) {
      return column.__field__.type === 'FILE'
    },
    getColumnHeaderAlign(column) {
      return column.__field__ && column.__field__.type === 'BOOLEAN' || this.isWorkflowStatusColumn(column) || this.isAuditStatusColumn(column) ? 'center' : (column.titleAlign || 'left')
    },
    getColumnContentAlign(column) {
      return column.__field__ && column.__field__.type === 'BOOLEAN' || this.isWorkflowStatusColumn(column) || this.isAuditStatusColumn(column) ? 'center' : (column.align || 'left')
    },
    getColumnWidth(column, defaultWidth) {
      return column.flex === true ? null : (column.width ? column.width : defaultWidth);
    },
    getColumnLabel(column, pColumn) {
      let columnLabel = column.title;
      if (column.isGrouper) {
        if (column.groupTitleRender && column.groupTitleRender.code) {
          columnLabel = new Function(column.groupTitleRender.code).apply(this, column)
        }
      } else {
        const MATLField = JSON.parse(this.$store.state.app.globalConfig['MATLField'] || null);
        if (MATLField) {
          for (const field in FG_MATERIAL.fields) {
            if (column.dataKey.endsWith(field.toLowerCase()) && MATLField[field.toLowerCase()]) {
              columnLabel = MATLField[field.toLowerCase()];
            }
          }
        }
        if (column.titleRender && column.titleRender.code) {
          columnLabel = new Function(column.titleRender.code).apply(this, column)
        }
      }
      column.columnLabel = (columnLabel || "").replaceAll(/(\r|\n|\t| )/g, '')
      column.columnFullLabel = column.columnLabel
      if (pColumn) {
        column.parentColumnLabel = pColumn.columnLabel
        column.columnFullLabel = pColumn.columnLabel + "." + column.columnLabel
        column.parentColumn = pColumn
      }
      return column.required ? '*' + column.columnLabel : column.columnLabel;
    },

    // TODO：Table格式化相关
    dateFormatter(row, column, cellValue, index) {
      const value = cellValue || row[column.property]
      return value ? window.moment(value).format("YYYY-MM-DD HH:mm") : ''
    },

    dateYmdFormatter(row, column, cellValue, index) {
      const value = cellValue || row[column.property]
      return value ? window.moment(value).format("YYYY-MM-DD") : ''
    },

    /**
     * 合计行
     * @param param 合计字段配置
     * @return {[]}
     */
    summaryGrid(param) {
      const vm = this
      const { columns } = param
      const sums = []
      const data = vm.getTableData().filter(e => e.current_is_summary_row !== true)
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        sums[index] = ""
        if (column.columnKey && column.property) {
          const colDef = this.drawingGrid.__config__.children.find(e => e.dataKey === column.property)
          if (colDef && colDef.hasSummary === true && colDef.summaryType) {
            const decimals = colDef.__field__.decimals
            switch (colDef.summaryType) {
              case 'sum':
                sums[index] = 0
                data.forEach(item => {
                  sums[index] += Number(item[column.property] || 0)
                })
                sums[index] = Format.number(sums[index], decimals)
                break
              case 'avg':
                sums[index] = 0
                data.forEach(item => {
                  sums[index] += Number(item[column.property] || 0)
                })
                sums[index] = sums[index] / (data.length || 1)
                sums[index] = Format.number(sums[index], decimals)
                break
              case 'count':
                sums[index] = 0
                data.forEach(item => {
                  sums[index] += item[column.property] ? 1 : 0
                })
                sums[index] = Format.number(sums[index], 0)
                break
            }
          }
        }
      })
      // 执行onSummaryData脚本
      if (this.drawingGrid.events && this.drawingGrid.events.onSummaryData) {
        // console.log(this.drawingGrid.events.onSummaryData)
      }
      return sums
    },
    getSubSummaryGrid(dataList) {
      const vm = this
      if (!(dataList && dataList.length > 1)) {
        return dataList
      }
      // 小计只能用在详情页面
      if (vm.drawingGrid.editable) {
        return dataList
      }
      // 是否开启小计功能
      const summaries = vm.drawingGrid.subSummaries
      if (!(vm.drawingGrid.hasSubSummary && summaries && summaries.length > 0)) {
        return dataList
      }
      // 小计必须配合列合计功能使用
      const sumColumns = vm.drawingGrid.columns.filter(column => column.hasSummary && column.summaryType)
      if (!(sumColumns && sumColumns.length > 0)) {
        return dataList
      }
      const sumKey = 'cur_sub_summary_keys'
      dataList.forEach((row) => {
        const sumVars = summaries.map(e => row[e.__path_name__])
        row[sumKey] = sumVars.join("::") + "::End"
      })
      // 循环数据行
      const defaultSumRow = {
        id: null,
        currentRowIndex: dataList.length,
        current_is_summary_row: true
      }
      let showSumColumn
      vm.drawingGrid.items.some(e => {
        if (e.isGrouper) {
          showSumColumn = e.items.find(subColumn => this.isColumnVisible(subColumn))
          if (showSumColumn) {
            return true
          }
        } else {
          if (vm.isColumnVisible(e)) {
            showSumColumn = e
            return true
          }
        }
      })
      if (showSumColumn) {
        defaultSumRow[showSumColumn.dataKey] = '小计'
      }
      sumColumns.forEach(sumColumn => {
        defaultSumRow[sumColumn.dataKey] = 0
      })
      let oldSumKey = dataList[0][sumKey]
      let sumRow = Object.assign({ ...defaultSumRow }, { id: nanoid() })
      let sumRowCount = 0
      const sumList = [sumRow]
      dataList.forEach((row, rowIndex) => {
        // 循环小计列
        if (oldSumKey !== row[sumKey]) {
          // new key
          sumRow.currentRowIndex = rowIndex
          oldSumKey = row[sumKey]
          sumRow = Object.assign({ ...defaultSumRow }, { id: nanoid() })
          sumList.push(sumRow)
          if (vm.drawingGrid.hideSubSummaryOnSingle && sumRowCount === 1) {
            // 单行不显示小计
            // sumList.splice(sumList.length - 1, 1)
          }
          sumRowCount = 0
        }
        sumColumns.forEach(colDef => {
          switch (colDef.summaryType) {
            case 'sum':
              sumRow[colDef.dataKey] += parseFloat(row[colDef.dataKey]) || 0
              break
            case 'avg':
              // 不支持求平均数
              break
            case 'count':
              sumRow[colDef.dataKey] += (row[colDef.dataKey] ? 1 : 0)
              break
          }
        })
        sumRowCount++
      })
      if (vm.drawingGrid.hideSubSummaryOnSingle && sumRowCount === 1) {
        // 单行不显示小计
        // sumList.splice(sumList.length - 1, 1)
      }
      // 添加小计到dataList
      sumList.forEach((sumRow, rowIndex) => {
        sumColumns.forEach(colDef => {
          const decimals = colDef.__field__.decimals
          sumRow[colDef.dataKey] = Format.number(sumRow[colDef.dataKey], decimals)
        })
        dataList.splice(sumRow.currentRowIndex + rowIndex, 0, sumRow)
      })
      return dataList
    },
    getGroupColumnItems() {
      const vm = this
      let preGroup = null
      const items = []
      vm.drawingGrid.columns.forEach(e => {
        const groupName = (e.groupName || "").trim()
        if (groupName) {
          if (preGroup) {
            if (preGroup.title !== groupName) {
              items.push(preGroup)
              preGroup = {
                dataKey: nanoid(),
                isGrouper: true,
                title: groupName,
                titleAlign: 'center',
                groupTitleRender: e.groupTitleRender || null,
                items: [e]
              }
            } else {
              preGroup.items.push(e)
            }
          } else {
            vm.hasColumnGroup = true
            preGroup = {
              dataKey: nanoid(),
              isGrouper: true,
              title: groupName,
              titleAlign: 'center',
              groupTitleRender: e.groupTitleRender || null,
              items: [e]
            }
          }
        } else {
          if (preGroup) {
            items.push(preGroup)
            preGroup = null
          }
          items.push(e)
        }
      })
      if (preGroup) {
        items.push(preGroup)
        preGroup = null
      }
      return items
    },
    onFetchData(tableData) {
      const vm = this
      const fetchData = vm.drawingGrid.events.onFetchData
      if (fetchData && fetchData.enabled && fetchData.items && fetchData.items[0]) {
        const code = fetchData.items[0].code
        if (code) {
          return vm.executeScript(code)
        }
      }
    },
    onPageInit() {
      const vm = this
      const onPageInit = vm.drawingGrid.events.onPageInit
      if (onPageInit && onPageInit.enabled && onPageInit.items && onPageInit.items[0]) {
        const code = onPageInit.items[0].code
        if (code) {
          return vm.executeScript(code)
        }
      }
    },
    /* onBeforeLoadData() {
      const vm = this
      const beforeLoad = vm.formConf.events && vm.formConf.events.beforeLoad || null
      if (beforeLoad && beforeLoad.code) {
        return vm.executeScript(beforeLoad.code)
      }
    },
    onAfterLoadData() {
      const vm = this
      const afterLoad = vm.formConf.events && vm.formConf.events.afterLoad || null
      if (afterLoad && afterLoad.code) {
        return vm.executeScript(afterLoad.code)
      }
    },*/
    getAllDataColumns() {
      const vm = this
      const columns = []
      vm.drawingGrid.items.forEach(column => {
        if (column.isGrouper) {
          column.items.forEach(subColumn => {
            columns.push(subColumn)
          })
        } else {
          columns.push(column)
        }
      })
      return columns
    },
    /**
     * @Deprecated
     */
    setMapTableData(rows) {
      const vm = this
      Object.values(vm.filterInstance).forEach(comp => {
        comp && comp.doReset && comp.doReset(true)
      })
      const columns = vm.getAllDataColumns()
      Object.keys(vm.mapTableData).forEach(key => {
        vm.mapTableData[key] = []
        if (rows && rows.length > 0) {
          const column = columns.find(col => col.dataKey === key)
          const cacheMap = {}
          rows.forEach(row => {
            let value = row[key]
            if (vm.isAuditStatusColumn(column)) {
              // 审核字段
              value = value ? '已审核' : '未审核'
              column.__field__.isAuditStatusColumn = true
            } else if (vm.isWorkflowStatusColumn(column)) {
              // 流程状态
              value = row['workflow.status'] || 'DRAFT'
              column.__field__.isWorkflowStatusColumn = true
            } else {
              switch (column.__field__.type) {
                case "INTEGER":
                case "DECIMAL":
                case "NUMBER":
                case "PRICE":
                case "CURRENCY":
                case "PERCENTAGE":
                  value = value ? parseFloat(value) : 0;
                  break
                case 'DATE':
                case 'DATETIME':
                  value = value ? window.moment(value).format('YYYY-MM-DD') : ''
                  break
                default:
                  break
              }
            }
            cacheMap[value] = cacheMap[value] || 0
            cacheMap[value]++
          })

          let cacheKeys = Object.keys(cacheMap)
          switch (column.__field__.type) {
            case "INTEGER":
            case "DECIMAL":
            case "NUMBER":
            case "PRICE":
            case "CURRENCY":
            case "PERCENTAGE":
              cacheKeys = cacheKeys.sort((a, b) => {
                const n1 = parseFloat(a)
                const n2 = parseFloat(b)
                return n1 - n2
              })
              break
            default:
              cacheKeys = cacheKeys.sort()
              break
          }
          cacheKeys.forEach(valueKey => {
            vm.mapTableData[key].push({ valueKey: valueKey, count: cacheMap[valueKey] })
          })
        }
      })
    },
    /**
     * @Deprecated
     */
    onColumnSelectChange(column, selectAll, selection) {
      const vm = this
      let allTableData = vm.tableData
      Object.values(vm.filterInstance).forEach(comp => {
        if (comp && comp.column && (!comp.selectAll || comp.selectAll && comp.value) && comp.selection && comp.selection.length > 0) {
          allTableData = allTableData.filter(row => {
            let findIndex = -1
            if (vm.isAuditStatusColumn(comp.column)) {
              findIndex = comp.selection.findIndex(sel => {
                return sel.valueKey === '未审核' ? !row[comp.column.dataKey] : row[comp.column.dataKey]
              })
            } else if (vm.isWorkflowStatusColumn(column)) {
              findIndex = comp.selection.findIndex(sel => {
                const value = row['workflow.status']
                if (!value) {
                  return sel.valueKey === 'DRAFT'
                }
                return sel.valueKey === value
              })
            } else {
              findIndex = comp.selection.findIndex(sel => {
                if (sel.valueKey === 'null' || sel.valueKey === 'undefined') {
                  return row[comp.column.dataKey] === null || row[comp.column.dataKey] === undefined
                }
                if (comp.column && comp.column.dataType === 'DATETIME') {
                  return sel.valueKey === window.moment(row[comp.column.dataKey]).format(comp.column.formatter || 'YYYY-MM-DD')
                }
                return sel.valueKey === row[comp.column.dataKey];
              })
            }
            return findIndex > -1
          })
        }
      })
      vm.inlineTableData = allTableData
    },
    onColumnFilterChange() {
      this.loadData()
    },
    onInfiniteLoad() {
      const vm = this
      vm.infinite.totalPages = Math.ceil(vm.tableData.length / vm.infinite.pageSize)
      // 没有数据
      if (vm.tableData.length === 0) {
        vm.initInfiniteData()
      }
      if (!vm.infinite.disabled && !vm.tableLoading) {
        if (vm.infinite.currentPage <= vm.infinite.totalPages) {
          const start = Math.min(vm.infinite.pageSize * vm.infinite.currentPage)
          const maxSize = vm.tableData.length
          for (let index = 0; index < vm.infinite.pageSize; index++) {
            if (start + index >= maxSize) {
              break
            }
            vm.infinite.data.push(vm.tableData[start + index])
          }
        }
        vm.infinite.currentPage++
        if (vm.infinite.currentPage >= vm.infinite.totalPages) {
          vm.infinite.disabled = true
        }
      }
    },
    initInfiniteData() {
      this.infinite = {
        disabled: false,
        pageSize: 50,
        totalPages: 0,
        currentPage: 0,
        data: []
      }
    },
    getRowSpanKey(row) {
      const vm = this
      if (vm.drawingGrid.mergeRow === true && vm.drawingGrid.mergeRowFields && vm.drawingGrid.mergeRowFields.length > 0) {
        // 设置了合并列
        const mFields = vm.drawingGrid.mergeRowFields
        const columns = vm.drawingGrid.items
        // columns.forEach(item => {
        //   if (mFields.includes(item.__config__.componentId)) {
        //     return item.dataKey
        //   }
        // })
      }
    },
    mergeRowCells({ row, column, rowIndex, columnIndex }) {
      const vm = this
      if (vm.drawingGrid.mergeRow === true && vm.drawingGrid.mergeRowFields && vm.drawingGrid.mergeRowFields.length > 0) {
        // 设置了合并列
        // console.log("已进入合并列")
        // console.log(column)
        const mFields = vm.drawingGrid.mergeRowFields
        const columns = vm.drawingGrid.items
        const mergeColumns = [];
        columns.forEach(item => {
          if (mFields.includes(item.__config__.componentId)) {
            mergeColumns.push(item.dataKey)
          }
        })
        const spanMap = vm.generateSpanMap(mergeColumns)
        if (mergeColumns.includes(column.property)) {
          const rowspan = spanMap[column.property][rowIndex];
          return {
            rowspan: rowspan,
            colspan: rowspan > 0 ? 1 : 0
          };
        } else {
          // 非合并列默认显示
          return { rowspan: 1, colspan: 1 };
        }
      }
    },
    // 生成合并规则数组
    generateSpanMap(columnsToMerge) {
      const spanMap = {};
      columnsToMerge.forEach(col => {
        spanMap[col] = [];
        let count = 1;
        for (let i = 0; i < this.tableData.length; i++) {
          if (i === 0) {
            spanMap[col].push(1);
          } else {
            // 判断当前行与上一行的单号相同且值相同
            if (this.tableData[i][col] === this.tableData[i - 1][col] && this.tableData[i]["code"] === this.tableData[i - 1]["code"]) {
              spanMap[col][i - count] += 1;
              spanMap[col].push(0);
              count++;
            } else {
              spanMap[col].push(1);
              count = 1;
            }
          }
        }
      });
      return spanMap;
    },
    getGridColumnByIndex(index) {
      return this.drawingGrid.columns[index]
    },
    validateColumnIsHidden(column) {
      const behavior = column.behaviorBind
      if (behavior && behavior.enabled && behavior.coder && behavior.coder.enabled && behavior.coder.code) {
        // run script
        const func = new Function(behavior.coder.code)
        const result = func.apply(this);
        if (result && typeof result === 'object') {
          Object.keys(result).forEach(key => {
            column[key] = result[key]
          })
        }
      }
    }
  },
  // 父组件添加
  created() {
    window.addEventListener('message', this.handleChildMessage)
  },
  beforeDestroy() {
    window.removeEventListener('message', this.handleChildMessage)
  }
}
