const basePageUrl = '/sosen/design/form/html'

const Buttons = [
  {
    name: 'Create',
    label: '新增',
    icon: 'add',
    classType: 'primary',
    actionName: 'intoAdd',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B10'
      const str =
        `function() {
          const token = SSUtil.get('SPageToken', '${permCode}');
          Utils.openTab({
            __permCode__: '${permCode}',
            __token__: token,
            crud_action: 'add',
            title : '新增${formConf.title}',
            contentUrl : '${basePageUrl}/add/${entity.id}/${entity.menu.id}?token=' + token
          }, $scope.tabs, null, TAB_MOLD.ADD, $scope);
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Retrieve',
    label: '查看',
    icon: 'view',
    classType: 'primary',
    actionName: 'intoView',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B11'
      const str =
        `function(selected) {
          const token = SSUtil.get('SPageToken', '${permCode}');
          const row = selected ? selected : getSelectedRow(compId);
          const contentUrl = '${basePageUrl}/view/${entity.id}/${entity.menu.id}?token=' + token;
          Utils.openTab({
            __permCode__: '${permCode}',
            __token__: token,
            crud_action: 'view',
            title : '查看${formConf.title}',
            contentUrl : contentUrl
          }, $scope.tabs, row, TAB_MOLD.VIEW, $scope);
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Update',
    label: '编辑',
    icon: 'edit',
    classType: 'primary',
    actionName: 'intoEdit',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B12'
      const str =
        `function(row) {
          const token = SSUtil.get('SPageToken', '${permCode}')
          const rows = row ? [row] : getSelectedRow(compId);
          const contentUrl = '${basePageUrl}/edit/${entity.id}/${entity.menu.id}?token=' + token;
          if (Utils.checkBasePrivilege(rows, 'Edit', '编辑')) {
            Utils.openTab({
              __permCode__: '${permCode}',
              __token__: token,
              crud_action: 'edit',
              title : '编辑${formConf.title}',
              contentUrl : contentUrl
            }, $scope.tabs, rows, TAB_MOLD.EDIT, $scope);
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Delete',
    label: '删除',
    icon: 'delete',
    classType: 'primary',
    actionName: 'onDelete',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B13'
      const baseUrl = formConf.apis.baseUrl
      const str =
        `function(row) {
          const rows = row ? [row] : getSelection(compId);
          if (Utils.checkBasePrivilege(rows, 'Delete', '删除')) {
            Utils.submitDelete({}, rows, '${baseUrl}').then(function() {
              extGrid.store.reload();
            });
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: true,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Sendflow',
    label: '发送',
    icon: 'send',
    classType: 'primary',
    actionName: 'intoSend',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B30'
      const str =
        `function(row) {
          const token = SSUtil.get('SPageToken', 'PS01S100B12');
          row = row ? row : getSelectedRow(compId);
          const baseUrl = '${formConf.apis.baseUrl}';
          const contentUrl = '${basePageUrl}/view/${entity.id}/${entity.menu.id}?token=' + token;
          if (Utils.checkBasePrivilege(row, 'Send', '发送')) {
            Utils.intoSend(
              {
                permissionCode: '${entity.menu.code}', // permissionCode
                auditPageUrl: contentUrl,
                commitWorkflow: false
              },
              row,
              '${formConf.title}',
              baseUrl
            ).then(function (data) {
              extGrid.store.reload();
            }, function () {
            });
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: true,
      submit: true,
      beforeSubmit: undefined,
      afterSubmit: true,
      sendDialog: true
    }
  },
  {
    name: 'Approve',
    label: '审核',
    icon: 'audit',
    classType: 'primary',
    actionName: 'submitAudit',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B31'
      const str =
        `function(row) {
          const rows = row ? [row] : getSelectedRow(compId);
          const auditUrl = '${formConf.apis.baseUrl}/batch/audit/workflow';
          if (Utils.checkBasePrivilege(rows, 'Audit', '审核')) {
            Utils.submitAudit({}, rows, auditUrl, '${formConf.formCode}').then(function () {
              extGrid.store.reload();
            });
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Unapprove',
    label: '反审核',
    icon: 'audit',
    classType: 'primary',
    actionName: 'submitUnAudit',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B32'
      const str =
        `function(row) {
          const rows = row ? [row] : getSelectedRow(compId);
          const unAuditUrl = '${formConf.apis.baseUrl}/batch/unaudit/workflow';
          if (Utils.checkBasePrivilege(rows, 'UnAudit', '反审核')) {
            Utils.submitUnAudit({}, rows, unAuditUrl, '${formConf.formCode}').then(function () {
              extGrid.store.reload();
            });
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Import',
    label: '导入',
    icon: 'import',
    classType: 'primary',
    actionName: 'onImport',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B20'
      const str =
        `function() {
          const importUrl = '${formConf.apis.baseUrl}/importData';
          SSUtil.importExcel(importUrl, '${formConf.formCode}').then(function(res){
            Notify.alert('数据导入成功！', {
              status: 'success',
              timeout: 1000
            });
          });
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Export',
    label: '导出',
    icon: 'export',
    classType: 'primary',
    actionName: 'onExport',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B21'
      const str =
        `function() {
          // const formCode = '${formConf.formCode}';
          // const exportUrl = '${formConf.apis.baseUrl}/exportData';
          // 前台导出
          SSUtil.exportExcel(extGrid).then(function(res){
            Notify.alert('数据导出成功！', {
              status: 'success',
              timeout: 1000
            });
          });
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Download',
    label: '下载模板',
    icon: 'download',
    classType: 'primary',
    actionName: 'onDownload',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B24'
      const str =
        `function() {
            alert('未实现');
          }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: true,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Print',
    label: '打印',
    icon: 'print',
    classType: 'primary',
    actionName: 'onPrint',
    actionTemplate: function(formConf, entity, permCode) {
      permCode = permCode || entity.menu.code + 'B40'
      const str =
        `function(row) {
            alert('未实现');
          }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Save',
    label: '保存',
    icons: 'save',
    classType: 'primary',
    actionName: 'onSave',
    actionTemplate: function(formConf, entity, permCode) {
      const createUrl = buildRequestUrl(formConf.apis.create, formConf.formCode)
      const updateUrl = buildRequestUrl(formConf.apis.update, formConf.formCode)
      const str =
        `function($event, tab) {
          $scope.submittedFlag = true;
          const entity = $scope.${formConf.formModel};
          if ($scope.extGrid) {
            Object.keys($scope.extGrid).forEach(extId => {
              const extObject = $scope.extGrid[extId];
              // 默认：获取修改后的数据
              const value = SSUtil.extGrid.getChangeList(extObject.store);
              // 获取所有数据
              // const value = SSUtil.extGrid.getAllList(extObject.store);
              entity[extObject.submitValueField] = value
            })
          }
          if ($scope.${formConf.formRef}.$valid) {
            if ($scope.crud_action === 'add') {
              const createUrl = '${createUrl}';
              BaseHttp.post(createUrl, entity).then(function (res) {
                Notify.alert('数据保存成功！', {
                  status: 'success',
                  timeout: 1000
                });
                $scope.submittedFlag = false;
                $scope.closeTab($scope.tab, $event || window.event);
              });
            } else if ($scope.crud_action === 'edit') {
              const updateUrl = '${updateUrl}'.replace('{id}', entity.id);
              BaseHttp.put(updateUrl, entity).then(function (res) {
                Notify.alert('数据保存成功！', {
                  status: 'success',
                  timeout: 1000
                });
                $scope.submittedFlag = false;
              });
            } else {
              // 无处理
              Notify.alert('不支持的操作！', {
                status: 'success',
                timeout: 1000
              });
            }
          } else {
            console.error('表单验证失败！', $scope.${formConf.formRef}.$error);
            Notify.alert('表单验证失败！', {
              status: 'danger',
              timeout: 1000
            });
          }
        };`
      return str
    },
    __config__: {
      request: {
        url: 'POST',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: true,
      submit: true,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Cancel',
    label: '关闭',
    icon: 'cancel',
    classType: 'default',
    actionName: 'onCancel',
    actionTemplate: function(formConf, entity, permCode) {
      const str =
        `function($event, tab) {
          $scope.closeTab(tab||$scope.tab, $event);
        };`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: false,
      submit: false
    }
  },
  {
    name: 'AddRow',
    label: '新增行',
    icon: 'add',
    classType: 'primary',
    actionName: 'addRow',
    actionTemplate: function(formConf, entity, permCode) {
      const str =
        `function() {
          extGrid.store.add({})
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'DeleteRow',
    label: '新增行',
    icon: 'add',
    classType: 'primary',
    actionName: 'deleteRow',
    actionTemplate: function(formConf, entity, permCode) {
      const str =
        `function() {
          const rows = extGrid.getSelectionModel().getSelection();
          if (rows.length > 0) {
            extGrid.store.remove(rows);
          } else {
            Notify.alert("请选择一条数据！", {
              status: "info",
              timeout: 1000
            });
            return false;
          }
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'SelectMaterial',
    label: '选择材料',
    icon: 'add',
    classType: 'primary',
    actionName: 'selectMaterial',
    actionTemplate: function(formConf, entity, permCode) {
      const str =
        `function() {
          // 自定义代码
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  },
  {
    name: 'Custom',
    label: '自定义',
    icon: 'custom',
    classType: 'primary',
    actionName: 'onCustom',
    actionTemplate: function(formConf, entity, permCode) {
      const str =
        `function() {
          // 自定义代码
        }`
      return str
    },
    __config__: {
      request: {
        url: '',
        method: '',
        params: null,
        data: null
      },
      permission: true,
      validate: false,
      submit: false,
      beforeSubmit: undefined,
      afterSubmit: true
    }
  }
]

export function buildRequestUrl(url, formCode) {
  let resultUrl = url
  if (url) {
    if (url.indexOf('formCode') > -1) {
      resultUrl = url.replace('{formCode}', formCode)
    } else {
      if (url.indexOf('?') > 0) {
        resultUrl = `${url}&formCode=${formCode}`
      } else {
        resultUrl = `${url}?formCode=${formCode}`
      }
    }
  }
  return resultUrl
}

export function getButton(name) {
  let button = null
  if (name) {
    Buttons.forEach(el => {
      if (el.name.toUpperCase() === name.toUpperCase()) {
        button = el
        return false
      }
    })
  }
  return button
}

export function getMenus() {

}

export default Buttons
