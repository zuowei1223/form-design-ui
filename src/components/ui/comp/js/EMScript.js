import { isObject, isString, isNumberStr, isFunction, nanoid, deepClone } from "@/utils";
import EMScriptEngine from "./EMScriptEngine";
import FX from "@/fx/FX";
import db from '@/utils/localstorage'
import Constants from "@/Constants";
import { getToken } from "@/utils/auth";
import { getPreviewUrl } from "@/utils/FileUtil";
import { MessageBox } from "element-ui";
import RoleApi from "@/api/system/RoleApi";
import DocumentApi from "@/api/system/DocumentApi";
import GlobalApi from "@/api/common/GlobalApi";
import AppConfigApi from "@/api/system/AppConfigApi";
import CrudObjectApi from "@/api/object/CrudObjectApi";
import ReportAuthorityApi from "@/api/report/ReportAuthorityApi";

/**
 * 前端Grid & JS接口类
 *
 * @version 1.0.0.20220623
 * @supported             新增接口 #clearTableData #setQueryParamsLazy
 * @version 1.0.1.20220708
 * @supported             新增接口 #setComponentValue #forceTrigChangeEvent
 * @version 1.0.2.20220719
 * @supported             新增接口 #getDsByName
 * @version 1.0.2.20220728
 * @supported             新增接口 #getProjectId #getNanoId #isContainTreeRecord #getTreeRecordByKey
 */
export default {
  name: "EMScript",
  extends: EMScriptEngine,
  methods: {
    /**
     * 根据控件ID获取Vue Component对象
     * @param componentId {String} 控件Id
     * @return {*|Vue|Element|(Vue | Element)[]|undefined}
     */
    getComponentById(componentId) {
      if (!componentId) {
        throw new Error('componentId=' + componentId + "，控件不存在")
      }
      let refs = this.$refs[componentId]
      if (!refs) {
        if (this.isRootComponent) {
          refs = this.findComponentById(this.$children, componentId)
        } else {
          refs = this.formConf.$rootScope.$refs[componentId]
          if (!refs) {
            refs = this.findComponentById(this.formConf.$rootScope.$children, componentId)
          }
        }
      }
      const result = refs && refs[0] || refs
      if (!result) {
        throw new Error('componentId=' + componentId + "，控件不存在")
      }
      return result
    },
    /**
     * 获取 RootComponent
     *
     * @return RootVueComponent
     */
    getRootComponent() {
      let thatComponent = this;
      let isRootComponent = false;
      while (!isRootComponent && thatComponent) {
        if (thatComponent.isRootComponent) {
          isRootComponent = true;
        } else {
          thatComponent = thatComponent.$parent;
        }
      }
      return thatComponent;
    },
    /**
     * 取得随机ID
     * @param size 长度
     * @return {String} ID
     */
    getNanoId(size = 21) {
      return nanoid(21);
    },
    /**
     * 获取登录用户
     * @return User
     */
    getCurrentUser() {
      return this.getLoginUser()
    },
    /**
     * 获取登录用户
     * @return User
     */
    getLoginUser() {
      return db.get(Constants.USER_KEY, null)
    },
    /**
     * 查询报表按钮权限
     *
     * @param reportId
     * @param roleId
     * @returns {Promise<AxiosResponse<any>>}
     */
    queryReportAuthority(reportId, roleId) {
      return ReportAuthorityApi.queryReportAuthority(reportId, roleId)
    },
    /**
     * 查询表单按钮权限
     *
     * @param formId
     * @param roleId
     * @returns {Promise<AxiosResponse<any>>}
     */
    queryFormAuthority(formId, roleId) {
      return RoleApi.queryRoleAuthority(formId, roleId)
    },
    /**
     * 打开自定义对话框
     * @param componentId {String}   对话框ID
     * @param callback    {Function} 点击确认按钮的回调函数，可以由代码片段中申明的函数
     * eg.
     *
     const dialogId = 'dialog-145'
     const dialogInstance = this.openDialog(dialogId, (data, dialog) => {
     console.log(data);
     let detailList = [];
     if (Array.isArray(data)) {
     data.forEach(e => {
     detailList.push({
     MATERIAL_ID: e.id,
     code: null,
     name: e.name,
     model: e.model,
     brand: e.brand,
     measUnit: e.unit,
     tecParams: e.tecParams,
     valUnit: 0,
     comments: e.comment
     })
     })
     }
     // 将data 赋值到明细表格中
     this.addTableDataList('grid-detail-115', detailList, [['name', 'brand', 'model']]);
     const sumData = this.sumTableData('grid-detail-115', 'valAmount')
     console.log(sumData)
     this.entity.buildAmount = sumData.valAmount || 0
     // 关闭对话框
     dialog.onClose();
     }, (dialog) => {
     // success
     });
     dialogInstance.setQueryParams({field: 'enabled', op: 'eq', value: [true]})
     */
    openDialog(componentId, callback, success) {
      if (isObject(componentId)) {
        const { dialogId, success, callback } = componentId
        const refs = this.getComponentById(dialogId)
        if (refs) {
          refs.onCallback = callback
          refs.onSuccessHandle = success
          this.formConf.$rootScope.dialogVisible[dialogId] = true
          return refs
        }
      } else {
        const refs = this.getComponentById(componentId)
        if (refs) {
          refs.onCallback = callback
          refs.onSuccessHandle = success
          this.formConf.$rootScope.dialogVisible[componentId] = true
          return refs
        }
      }
      return null
    },
    /**
     * 异步打开对话框
     * @param componentId
     * @param callback
     * @return {null|*|Vue|Element|(Vue|Element)[]}
     */
    openDialogSync(componentId, callback) {
      const that = this
      return new Promise(resolve => {
        this.formConf.$rootScope.dialogVisible[componentId] = true
        that.$nextTick(() => {
          const refs = that.getComponentById(componentId)
          if (refs) {
            refs.onCallback = callback
          }
          resolve(refs)
        })
      })
    },
    /**
     * 打开业务单据新增、编辑窗口
     * @param targetFormCode 窗口表单编码
     * @param onOpen 打开窗口 回调
     * @param onClose 关闭窗口 回调
     */
    openFormDialog(targetFormCode, onOpen, onClose) {
      const that = this
      Object.assign(that.targetForm, {
        refName: nanoid(21),
        visible: true,
        code: targetFormCode,
        onClose: () => {
          if (isFunction(onClose)) {
            onClose.call(that, that.targetForm, ...arguments)
          }
        }
      })
      this.$nextTick(() => {
        if (isFunction(onOpen)) {
          onOpen.call(that, that.targetForm)
        }
      })
    },
    /**
     * 获取列表数据数组
     * @return [any] 表格数据数组
     */
    getTableData() {
      return this.tableData;
    },
    /**
     * 提交数据
     * @return {default.methods.tableData}
     */
    getSubmitTableData() {
      return this.getTableData()
    },
    /**
     * 取得选中的一行数据
     * @return {*|} Row
     */
    getSelected() {
      return this.selection && this.selection[0] || null
    },
    /**
     * 取得选中的行
     * @return {*} Row List
     */
    getSelection() {
      return this.selection;
    },
    /**
     * 获取列表数据数组
     * @param componentId {String} 控件Id
     * @return [any] 表格数据数组
     */
    getTableDataById(componentId) {
      return this.getComponentById(componentId).getTableData()
    },
    /**
     * 插入数据到表格数据数组中
     * @param componentId     {String} 控件Id
     * @param dataList        {[Object]} 新增数据数组
     * @param duplicateProps  {[[String]]} 查重属性，二维数组结构
     * eg
     * this.addTableDataList('grid-detail-115', detailList, ['code', 'MATERIAL_ID', ['name', 'brand', 'model']]);
     */
    addTableDataList(componentId, dataList, duplicateProps) {
      const myTable = this.getComponentById(componentId)
      const tableData = myTable.getTableData(componentId)
      if (dataList) {
        if (isObject(dataList)) {
          if (!this.isDuplicateList(componentId, dataList, duplicateProps)) {
            tableData.push(tableData)
          }
        } else if (Array.isArray(dataList)) {
          dataList.forEach(e => {
            if (!this.isDuplicateList(componentId, e, duplicateProps)) {
              tableData.push(e)
            }
          })
        }
        myTable.doLayoutTable()
      }
    },
    /**
     * 数组数据查重
     * @param componentId     {String} 控件Id
     * @param data            {Object}查重数据
     * @param duplicateProps  {[[String]]} 查重属性，二维数组结构
     * @return {boolean} true:重复，false:不重复
     */
    isDuplicateList(componentId, data, duplicateProps) {
      let isDuplicated = false
      if (!duplicateProps) {
        return isDuplicated
      }
      const tableData = this.getTableDataById(componentId)
      if (isObject(duplicateProps)) {
        duplicateProps = [duplicateProps]
      }
      if (Array.isArray(duplicateProps)) {
        for (let x = 0; x < duplicateProps.length; x++) {
          const prop = duplicateProps[x]
          if (prop) {
            const index = tableData.findIndex(e => {
              if (Array.isArray(prop)) {
                let result = true
                for (let i = 0; i < prop.length; i++) {
                  result = result && (data[prop[i]] === e[prop[i]])
                }
                return result
              } else {
                return e[prop] === data[prop]
              }
            })
            if (index > -1) {
              isDuplicated = true
              break
            }
          }
        }
      }
      return isDuplicated
    },

    /**
     * 合计数据
     * @param componentId {String} 控件Id
     * @param props       {String[]|String} 查重属性，数组结构
     * @return {{}} 合计数据结构
     */
    sumTableData(componentId, props) {
      const summaryData = {}
      if (isString(props)) {
        props = [props]
      }
      if (!Array.isArray(props)) {
        return summaryData
      }
      props = props.filter(e => e && !!e.toString().trim())
      if (props.length > 0) {
        props.forEach(e => {
          summaryData[e] = 0
        })
        const tableData = this.getTableDataById(componentId)
        tableData.forEach(e => {
          props.forEach(prop => {
            const value = e[prop]
            if (e && isNumberStr(value)) {
              summaryData[prop] += Number(value)
            }
          })
        })
        props.forEach(prop => {
          const value = summaryData[prop]
          if (value) {
            summaryData[prop] = value || 0
          }
        })
      }
      return summaryData
    },

    /**
     * 清除所有数据
     * @param componentId {String} 控件Id
     */
    clearTableData(componentId) {
      const tableData = this.getTableDataById(componentId)
      tableData.splice(0, tableData.length);
    },

    /**
     * 设置查询参数
     * @param componentId {String} 控件Id
     * @param queryParams {Object} 查询参数
     * eg.
     const compId = 'select-136'
     // 清除现有的选项数据：合同
     this.setComponentValue(compId, null);
     //this.entity.contract_id = null;
     // 刷新合同下拉框候选数据
     this.setQueryParamsLazy(compId, {
     field: 'project_id',
     op: 'eq',
     value: [this.entity.project_id]
     });
     */
    setQueryParamsLazy(componentId, queryParams) {
      const ref = this.getComponentById(componentId)
      if (ref && ref.setQueryParams) {
        ref.setQueryParams(queryParams)
      }
    },
    /**
     * 设置组件的值，并触发onchange事件
     * @param componentId 组件Id
     * @param value 组件值
     * eg.
     const compId = 'select-136'
     this.setComponentValue(compId, null);
     */
    setComponentValue(componentId, value) {
      debugger;
      const el = componentId ? this.getComponentById(componentId) : this
      el && isFunction(el.setValue) && el.setValue(value)
    },
    /**
     * 手动触发onchange事件
     * @param componentId 组件Id
     * eg.
     const compId = 'select-136'
     this.forceTrigChangeEvent(compId);
     */
    forceTrigChangeEvent(componentId) {
      const el = componentId ? this.getComponentById(componentId) : this
      el && isFunction(el.triggerChangeEvent) && el.triggerChangeEvent()
    },
    /**
     * 查询远程数据源的值
     *
     * @param dsName 数据源名称
     * @param data   查询传递后台数据
     * @param args   参数
     * @return {Promise<AxiosResponse<any>>}
     * eg.
     this.getDsByName('dp2', {
     project_id: this.entity.project_id
     }, {...}).then(res => {
     this.entity.contractAmount = Math.roundNumber(res.data.model.contractAmount || 0, 2);
     });

     // 后台数据源定义
     // 取得项目所有合同的数据
     def reqData = context.request.data;
     if (!!reqData) {
     def project_id = reqData.project_id;
     def params = [project_id: project_id];
     def sql = "select sum(contractAmount) as contractAmount from t_contract t where t.auditorId is not null and t.closed!=true and t.enabled=true and t.deleted=false and t.project_id=:project_id group by t.project_id";
     def map = Fx.sql.get(sql, params);
     if (map != null) {
     return map.contractAmount;
     }
     }
     return 0;
     */
    getDsByName(dsName, data = {}, args = {}) {
      return this.getEMDataSourceByName(...arguments)
    },
    /**
     * 查找DS
     * @param dsName DSname
     * @param data  查询条件
     * @param param 参数
     */
    loadDSByName(dsName, data, params) {
      return new Promise((resolve, reject) => {
        this.$request.post(`/xpm/datasource/getDsByName`, {}, {
          id: dsName,
          data: data
        }, params).then(res => {
          resolve(res)
        }, () => {
          reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
        })
      })
    },
    /**
     * 执行远程数据源
     *
     * @param dsName {String} 数据源名称
     * @param data   {Object} 查询传递后台数据
     * @param args   {Object} 参数
     * @return {Promise<AxiosResponse<any>>}
     * eg.
     const employeeRow = this.getRootComponent().getSelected();
     this.executeDsByName('dp2', {
     employee_id: employeeRow.id
     }, null).then(res => {
     if (res.data.success === true) {
     this.$message.success('开通成功！');
     }
     else {
     this.$message.error(res.data.errorMessage);
     }
     });

     // 后台数据源定义： 根据员工生成用户
     def reqData = context.request.data;
     if (!!reqData) {
     def eId = reqData.employee_id;
     def e = Fx.object.get('Employee', eId);
     def user = [: ];
     user['username'] = e.code;
     Fx.object.insert('User', user);
     }
     return true;
     */
    executeDsByName(dsName, data = {}, args = {}) {
      return this.executeEMDataSourceByName(...arguments)
    },
    /**
     * 执行 DS
     *
     * @param dsName function
     * @param data 请求体
     * @param params 参数
     */
    processDsByName(dsName, data, params) {
      return new Promise((resolve, reject) => {
        this.$request.post(`/xpm/datasource/executeDsByName`, {}, {
          id: dsName,
          data: data
        }).then(res => {
          resolve(res)
        }, () => {
          reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
        }).catch(() => {
          reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
        })
      });
    },
    /**
     * 取得项目首页项目Id
     * @return {String} 项目ID
     */
    getProjectId() {
      return this.entity && this.entity.project_id || (this.$route.meta.isProjectHome ? this.$route.params.projectId : null)
    },
    /**
     * 取得项目对象
     * @return {Promise} 项目
     */
    getProject() {
      return this.$store.dispatch('project/getProject', this.getProjectId())
    },
    /**
     * 判断属性在树结构数据中是否存在
     * @param list 树结构数据
     * @param propName 属性名称
     * @param value 属性值
     * @return {boolean} true：存在，false：不存在
     */
    isContainTreeRecord(list, propName, value) {
      let result = false
      if (Array.isArray(list) && list.length > 0 && propName && value !== undefined) {
        for (let i = 0; i < list.length; i++) {
          const e = list[i];
          if (e[propName] === value) {
            result = true
            break
          }
          if (e.children && e.children.length > 0) {
            result = this.isContainTreeRecord(e.children, propName, value)
            if (result) {
              break
            }
          }
        }
      }
      return !!result
    },
    /**
     * 在树结构数据中查找记录
     * @param list 树结构数据
     * @param propName 属性名称
     * @param value 属性值
     * @return {object} 查找到的记录
     */
    getTreeRecordByKey(list, propName, value) {
      let result = false
      if (Array.isArray(list) && list.length > 0 && propName && value !== undefined) {
        for (let i = 0; i < list.length; i++) {
          const e = list[i];
          if (e[propName] === value) {
            result = e
            break
          }
          if (e.children && e.children.length > 0) {
            result = this.getTreeRecordByKey(e.children, propName, value)
            if (result) {
              break
            }
          }
        }
      }
      return result
    },
    /**
     * 计算价税字段
     * @param row 行记录
     * @param modifiedProp 修改的  字段
     * @param numProp 数量        字段
     * @param priceProp 含税单价   字段
     * @param amountProp 含税金额  字段
     * @param nonTaxPriceProp （不含税）单价   字段
     * @param nonTaxAmountProp （不含税）金额  字段
     * @param taxRateProp 税率               字段
     * @param taxProp 税额                   字段
     * @param columns 表格列配置
     */
    calcVAT(row, modifiedProp,
            numProp = "num", priceProp = "price", amountProp = "amount",
            nonTaxPriceProp = "nonTaxPrice", nonTaxAmountProp = "nonTaxAmount",
            taxRateProp = "taxRate", taxProp = "tax",
            columns) {
      const props = {
        numProp,
        priceProp,
        amountProp,
        nonTaxPriceProp,
        nonTaxAmountProp,
        taxRateProp,
        taxProp
      }
      if (!columns) {
        columns = this.getAllDataColumns();
      }
      if (row && props && modifiedProp) {
        FX.$vat(row, props, modifiedProp, columns)
      }
    },
    /**
     * 获取 Grid 字段列的小数位数
     * @param compId 表格ID
     * @param dataKey 字段名称
     * @returns {number}
     */
    getTableColumnDecimal(compId, dataKey) {
      const that = this;
      const columns = that.getComponentById(compId).getAllDataColumns();
      let decimals = 2;
      if (columns) {
        columns.forEach(e => {
          if (e.dataKey === dataKey) {
            decimals = e.__field__.decimals;
          }
        })
      }
      return decimals
    },
    geTableColumnsDecimal(compId, dataKeys) {
      const that = this;
      const decimals = {};
      dataKeys.forEach(dataKey => {
        decimals[dataKey] = that.getTableColumnDecimal(compId, dataKey);
      })
      return decimals;
    },
    /**
     * 复制对象
     * @param srcObject 源
     * @return {*} 目标
     */
    cloneObject(source) {
      if (!source && typeof source !== 'object') {
        return null
      }
      const obj = deepClone(source)
      if (source.id) {
        obj.id = this.getNanoId()
      }
      return obj
    },
    /**
     * Tree 数据不刷新的问题
     * @param list
     * @param props
     */
    refreshTreeProps(list, props) {
      const that = this
      for (let i = 0; i < list.length; i++) {
        that.$set(list, i, list[i]);
        if (list[i].children && list[i].children.length > 0) {
          that.refreshTreeProps(list[i].children, props);
        }
      }
    },
    /**
     * 新增对象
     * @param {String} formCode 表单编号
     * @param {Object} entity 对象
     * @param {Object} workflow 流程对象
     * @return {Promise<AxiosResponse<*>>}
     */
    submitSaveObject(formCode, entity, workflow) {
      return new Promise((resolve, reject) => {
        CrudObjectApi.create(formCode, entity, workflow).then(res => {
          if (res.data.success === true) {
            this.$message.success('保存成功')
          }
          resolve(res)
        }).catch(err => {
          this.$message.error(`保存失败`)
          reject(err)
        })
      })
    },
    /**
     * 批量保存
     * @param {String} formCode 表单编号
     * @param {[Object]} entityList 对象
     * @return {Promise<unknown>}
     */
    submitSaveObjectBatch(formCode, entityList) {
      return new Promise((resolve, reject) => {
        CrudObjectApi.createBatch(formCode, entityList).then(res => {
          if (res.data.success === true) {
            this.$message.success('保存成功')
          }
          resolve(res)
        }).catch(err => {
          this.$message.error(`保存失败`)
          reject(err)
        })
      })
    },
    /**
     * 更新对象
     * @param {String} formCode 表单编号
     * @param {Object} entity 对象
     * @param {Object} workflow 流程对象
     * @return {Promise<AxiosResponse<*>>}
     */
    submitUpdateObject(formCode, entity, workflow) {
      return new Promise((resolve, reject) => {
        CrudObjectApi.update(formCode, entity, workflow).then(res => {
          if (res.data.success === true) {
            this.$message.success('保存成功')
          }
          resolve(res)
        }).catch(err => {
          this.$message.error(`保存失败`)
          reject(err)
        })
      })
    },
    /**
     * 删除对象
     * @param formCode 表单编号
     * @param objectId 对象ID
     * @return {Promise<AxiosResponse<*>>}
     */
    submitDeleteById(formCode, objectId) {
      return CrudObjectApi.deleteById(formCode, objectId)
    },
    /**
     * 删除对象
     * @param formCode 表单编号
     * @param objectIdList 对象ID
     * @return {Promise<AxiosResponse<*>>}
     */
    submitDeleteBatch(formCode, objectIdList) {
      return CrudObjectApi.deleteMany(formCode, objectIdList)
    },
    /**
     * 下载文档
     * @param fileId 文档ID
     * @param fileName 文档名称
     */
    downloadFile(fileId, fileName) {
      window.open(`/server_cgi/api/doc/file/download/${fileId}?Authorization=Bearer ${getToken()}`);
      // DocumentApi.downloadFile(fileId, fileName);
    },
    /**
     * 预览文档
     * @param fileId   文档ID
     * @param fileName 文档名称
     */
    previewFile(fileId, fileName) {
      const that = this;
      DocumentApi.getFileById(fileId).then(res => {
        const file = res.data.model;
        if (that.isImageContent(file.contentType)) {
          // 图片预览
          const url = that.getDocUrl(file)
          that.previewSrcList = [url]
          that.showImageIndex = 0
          if (that.showImageIndex > -1) {
            document.body.style.overflow = 'hidden'
            that.showImageViewer = true
          }
        } else {
          const url = getPreviewUrl(file)
          if (url) {
            window.open(url)
          } else {
            that.downloadFile(fileId, fileName)
          }
        }
      })
    },
    getDocUrl(file) {
      return process.env.VUE_APP_BASE_API + `/doc/file/download/${file.id}?Authorization=Bearer ${getToken()}`
    },
    isImageContent(contentType) {
      return ['image/jpeg', 'image/gif', 'image/png'].indexOf(contentType) > -1
    },
    isPdf(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".pdf")
    },
    isMsExcel(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".xls") || fileName.endsWith(".xlsx")
    },
    isMsOffice(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".doc") || fileName.endsWith(".docx") || fileName.endsWith(".xls") || fileName.endsWith(".xlsx") || fileName.endsWith(".ppt") || fileName.endsWith(".pptx")
    },
    isPlainText(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".txt")
    },
    closeViewer() {
      document.body.style.overflow = '';
      this.showImageViewer = false;
    },
    /**
     * 查找元素定义
     * @param list 元素列表
     * @param vModel 字段名称
     * @return {Object} 元素
     */
    findComponentByName(list, vModel) {
      let findField = null
      if (Array.isArray(list)) {
        findField = list.find(e => e.__vModel__ === vModel)
        if (!findField) {
          for (let i = 0; i < list.length; i++) {
            const item = list[i]
            if (item.__config__ && Array.isArray(item.__config__.children)) {
              findField = this.findComponentByName(item.__config__.children, vModel)
              if (findField) {
                return findField
              }
            }
          }
        }
      }
      return findField
    },
    /**
     * 查找元素定义
     * @param list 元素列表
     * @param vModel 字段名称
     * @return {Object} 元素
     */
    findComponentByRefName(list, vModelRef) {
      let findField = null
      if (Array.isArray(list)) {
        findField = list.find(e => e.__vModelRef__ === vModelRef)
        if (!findField) {
          for (let i = 0; i < list.length; i++) {
            const item = list[i]
            if (item.__config__ && Array.isArray(item.__config__.children)) {
              findField = this.findComponentByName(item.__config__.children, vModelRef)
              if (findField) {
                return findField
              }
            }
          }
        }
      }
      return findField
    },
    /**
     * 允许、禁止输入
     * @param enabled
     */
    setEnableInput(enabled) {
    },
    /**
     * 允许、禁止输入
     * @param disabled
     */
    setDisableInput(disabled) {
    },
    /**
     * 打开超链接目标窗口
     * @param formCode 表单编号
     * @param dataId   数据ID
     * @param isLinkTarget 超链接模式
     */
    openLinkPage(formCode, dataId, isLinkTarget = true) {
      this.viewFormCode = formCode
      this.viewDataId = dataId
      this.isLinkTarget = isLinkTarget
      this.viewVisible = true
    },
    /**
     * 打开自定义对话框
     * @param componentId {String}   对话框ID
     * @param callback    {Function} 点击确认按钮的回调函数，可以由代码片段中申明的函数
     * eg.
     *
     const dialogId = 'dialog-145'
     const dialogInstance = this.openDialog({
     dialogId,
     success: (dialog) => {
     // set params
     dialog.setQueryParams({field: 'enabled', op: 'eq', value: [true]})
     ...
     // or entity
     dialog.setEntity({
     id: 1,
     name: 'xxx',
     ...
     })
     }
     callback: (data, dialog) => {
     console.log(data);
     let detailList = [];
     if (Array.isArray(data)) {
     data.forEach(e => {
     detailList.push({
     MATERIAL_ID: e.id,
     code: null,
     name: e.name,
     model: e.model,
     brand: e.brand,
     measUnit: e.unit,
     tecParams: e.tecParams,
     valUnit: 0,
     comments: e.comment
     })
     })
     }
     // 将data 赋值到明细表格中
     this.addTableDataList('grid-detail-115', detailList, [['name', 'brand', 'model']]);
     const sumData = this.sumTableData('grid-detail-115', 'valAmount')
     console.log(sumData)
     this.entity.buildAmount = sumData.valAmount || 0
     // 关闭对话框
     dialog.onClose();
     }
     });
     */
    openDialogV2(options) {
      const { dialogId, success, callback } = options
      const refs = this.getComponentById(dialogId)
      if (refs) {
        refs.onCallback = callback
        refs.onSuccessHandle = success
        this.formConf.$rootScope.dialogVisible[dialogId] = true
        return refs
      }
      return null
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
    },
    getAppConfig(name) {
      return new Promise(resolve => {
        AppConfigApi.getConfig(name).then(res => {
          if (res.data.status === 'success') {
            resolve(res.data.model && res.data.model[name])
          } else {
            MessageBox.alert(`参数=${name}，不存在`)
            resolve(null)
          }
        }).catch(e => {
          MessageBox.alert(e.message || '网络错误')
          resolve(null)
        })
      })
    },
    showConfirm(title, message) {
      return new Promise((resolve, reject) => {
        MessageBox.confirm(message, title, {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          resolve(confirm)
        }).catch(() => {
          reject()
        })
      })
    },
    /**
     * 手动刷新Grid Layout
     *
     * <br/>
     * eg：
     *
     // code <br/>
     const vm = this <br/>
     // 取得主表列表（ObjectList）、明细表（EMGridDetail） <br/>
     const rootGrid = vm.getRootComponent(); <br/>
     rootGrid.drawingGrid.items.forEach( column => { <br/>
     // 设置特定的列可隐藏 <br/>
     if (column.dataKey === 'name') { <br/>
     column.hidden = true <br/>
     } <br/>
     }); <br/>
     // 手动强制刷新列表 <br/>
     rootGrid.forceRefreshGridLayout(); <br/>
     */
    forceRefreshGridLayout() {
      const vm = this
      // 必须设置如下属性
      vm.randomKey = vm.elMyTableKey = new Date().getTime();
      // 强制刷新table
      vm.$nextTick(() => {
        vm.$refs[vm.elMyTable].doLayout()
      })
    },
    /**
     * 获取URL参数
     * @return {*}
     */
    getRouteParams() {
      return Object.assign({}, this.$route.params, this.$route.query)
    },
    /**
     * 获取URL参数
     * @param paramName 参数名称
     * @return {*}
     */
    getRouteParamByName(paramName) {
      return this.getRouteParams()[paramName]
    },
    getVariableValue(vm, item) {
      const defaultValue = item.__config__.defaultValue
      if (defaultValue && typeof defaultValue === 'string') {
        const props = defaultValue.split(".")
        let value = props.reduce((newObj, item) => newObj && newObj[item] || null, vm)
        if (item.__field__.multiple === true) {
          if (value !== null && value !== '' && value !== undefined) {
            value = Array.isArray(value) ? value : [value]
          } else {
            value = []
          }
        }
        if (value && item.__field__.type === 'DATETIME') {
          // 日期类型
          const type = item.type || 'date'
          switch (type) {
            case "year":
              value = window.moment(value).startOf('years').toDate()
              break
            case "month":
              value = window.moment(value).startOf('months').toDate()
              break
            case "date":
              // 日期类型
              value = window.moment(value).startOf('dates').toDate()
              break
            case "datetime":
            default:
              break
          }
        }
        return value
      }
      return null
    },
    getFormulaValue(vm, item) {
      const formula = item.__config__.valueFormula
      const func = new Function(`${formula}`)
      return func.apply(vm)
    }
  }
}
