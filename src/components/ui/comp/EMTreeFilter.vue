<template>
  <div v-if="isLoaded" class="my-filter-tree">
    <div style="display: flex; justify-content: space-between;" class="header">
      <div v-if="conf.showHeader">{{ conf.header }}</div>
      <div v-else />
      <el-button
        v-if="conf.showRefresh"
        type="text"
        circle
        size="medium"
        icon="el-icon-refresh"
        class="icon-button"
        title="重置"
        @click="handleRefresh"
      />
    </div>
    <div class="body">
      <el-tree
        ref="filterTree"
        :props="treeProps"
        :data="treeData"
        :node-key="treeProps.id"
        :highlight-current="true"
        :default-expand-all="treeProps.isExpandAll"
        :expand-on-click-node="false"
        :check-on-click-node="true"
        :check-strictly="true"
        :default-checked-keys="defaultKeys"
        icon-class="el-icon-arrow-right"
        style="height: 100%;overflow: auto;"
        :render-content="renderContent"
        @node-click="onSelectionChange"
        @check-change="onSelectionChange"
      />
    </div>
    <div class="clear" />
  </div>
</template>
<script>
import { defaultTreeProps } from "@/components/SFormDesign/config/form/Grid";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import { buildClientTree } from "@/fx/data/Tree";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import EMBaseTree from "@/components/ui/comp/js/EMBaseTree";

export default {
  name: "EMTreeFilter",
  mixins: [EMBaseTree],
  props: {
    formConf: {
      required: true,
      type: Object
    },
    conf: {
      required: true,
      type: Object
    },
    formCode: {
      required: true,
      type: String
    }
  },
  data() {
    return {
      isLoaded: false,
      defaultKeys: [],
      treeField: null,
      treeProps: null,

      page: {
        pagination: false,
        // Fetch fields
        fetchFields: [],
        // 查询条件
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
        isTree: true,
        tree: null,
        associatedFormCode: null
      },
      treeData: []
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      // 取得数据
      this.onInitPage()
    },
    onInitPage() {
      const vm = this
      vm.page.tree = vm.conf.treeProps
      vm.page.formCode = vm.formConf.formCode
      vm.treeField = null
      const treeProps = vm.conf && vm.conf.treeProps || defaultTreeProps
      const treeLabel = treeProps.treeFieldBind && treeProps.treeFieldBind.code ? vm.getTreeLabel : treeProps.treeField
      vm.treeProps = {
        id: treeProps.idField,
        label: treeLabel,
        labelJsCode: treeProps.treeFieldBind && treeProps.treeFieldBind.code || "",
        children: treeProps.childrenField,
        ...treeProps
      }
      // 字段
      if (vm.conf.associatedFieldId) {
        FormFieldApi.getFieldByName(vm.formCode, vm.conf.associatedFieldId).then(res => {
          if (res.data.success) {
            vm.treeField = res.data.model
            vm.associatedFormCode = vm.treeField && vm.treeField.associatedForm && vm.treeField.associatedForm.code || ""
            if (vm.associatedFormCode) {
              const ds = vm.conf.dataSource;
              if (ds && ds.isCustom && ds.view) {
                if (ds.view.code) {
                  vm.executeScript(ds.view.code)
                } else {
                  vm.$message.error('新建状态树过滤初始化函数没有可执行代码')
                }
              } else {
                // 加载表格数据
                vm.loadData()
              }
            } else {
              vm.$message.error('字段配置错误：' + vm.conf.associatedFieldId)
            }
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage)
          }
          vm.isLoaded = true
        })
      } else {
        vm.isLoaded = true
        vm.$message.error('请设置树结构关联字段')
      }
    },
    loadData() {
      const vm = this;
      // 加载数据前处理
      vm.onBeforeLoadData()
      QueryObjectApi.queryList(vm.associatedFormCode, vm.page).then(res => {
        if (res.data.success === true) {
          // 加载成功
          if (vm.conf.isTree && !vm.conf.treeProps.isServerTree) {
            vm.treeData = buildClientTree(vm.conf.treeProps, res.data.rows || [])
            vm.defaultKeys = vm.treeData[0] && vm.treeData[0][vm.treeProps.id]
          } else {
            vm.treeData = res.data.rows || []
          }
          vm.$nextTick(() => {
            // 加载数据后处理
            vm.onAfterLoadData()
          })
        } else {
          vm.$error(res.data.errorCode, res.data.errorMessage, '查询数据')
        }
      })
    },
    onBeforeLoadData() {
      const vm = this
      const beforeLoad = vm.conf.events && vm.conf.events.beforeLoad || null
      if (beforeLoad && beforeLoad.code) {
        return vm.executeScript(beforeLoad.code)
      }
    },
    onAfterLoadData() {
      const vm = this
      const afterLoad = vm.conf.events && vm.conf.events.afterLoad || null
      if (afterLoad && afterLoad.code) {
        return vm.executeScript(afterLoad.code)
      }
    },
    getTreeLabel(data, node) {
      const vm = this
      const code = vm.treeProps.labelJsCode
      const scope = {
        column: node,
        row: data
      }
      return vm.runScriptForRow(code, scope)
    },
    onSelectionChange(data) {
      const vm = this
      const dataId = data && data.id
      const selectedId = vm.selected && vm.selected.id
      if (dataId !== selectedId && vm.treeField) {
        vm.selected = data
        const conFields = vm.treeProps.conFields
        const values = []
        if (conFields && conFields.length > 0) {
          conFields.forEach(conField => {
            values.push({
              field: `${vm.treeField.column_name}.${conField}`,
              op: 'eq',
              value: data ? [data[conField]] : null
            })
          })
        } else {
          values.push({
            field: `${vm.treeField.column_name}.fullCode`,
            op: 'start',
            value: data ? [data.fullCode] : null
          })
        }
        vm.$emit('change', values.length > 0 ? values : null)
      }
    },
    renderContent(h, { node, data, store }) {
      return (
        <span class='custom-tree-node'>
          <span domPropsInnerHTML={ node.label }></span>
        </span>);
    },
    handleRefresh() {
      const vm = this
      // 取消选中
      vm.$refs.filterTree.setCurrentKey(null);
      this.$emit('refresh')
    }
  }
}
</script>

<style lang="scss">
  .my-filter-tree {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding: 1px 5px 0 0;
    background-color: rgb(248, 248, 250);
    font-size: 14px;

    .header {
      height: 47px;
      line-height: 47px;
      padding-left: 10px;
      border: 1px solid #eee;
    }

    .body {
      border: 1px solid #eee;
      border-top: 0;
      flex: 1;
      overflow-y: auto;

      .el-tree-node__content {
        min-height: 32px;
        height: auto;
        padding: 5px 0;
      }
    }
  }
</style>
