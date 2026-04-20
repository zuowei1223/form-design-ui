<template>
  <div v-show="visible" class="lc-left-fixed-pane lc-area-visible" style="width: 275px;">
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close" @click="onClose()">
      <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
    </button>
    <div class="lc-titled-panel left-sections">
      <div class="lc-panel-title">
        <span class="lc-title">{{ typeName }}设置</span>
      </div>
      <div class="lc-panel-body lc-sections-panel-body" style="margin-bottom: 5px;">
        <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;" :stretch="true" size="mini">
          <el-tab-pane v-if="entity.type === 'Report'" label="报表字段" name="field" style="height: 100%; overflow-y: auto; overflow-x: hidden;">
            <el-scrollbar style="height: 100%; overflow-x: hidden;">
              <div class="ve-section-pane">
                <div class="ve-section-pane-search">
                  <el-input v-model="fieldSearch" suffix-icon="el-icon-search" size="mini" />
                </div>
                <div style="margin: 8px 10px; display: flex;">
                  <SectionReportSql
                    :form-conf="formConf"
                    :entity="entity"
                    style="width: 50%; padding-right: 5px;"
                  />
                  <div style="flex: 1; padding-left: 5px;">
                    <el-button size="mini" type="primary" style="width: 100%;" @click="getAllFieldList">刷新</el-button>
                  </div>
                </div>
                <div class="section-group-list">
                  <div v-for="(group) in fieldList" :key="group.id" class="section-group-item">
                    <div class="section-group-list-title">
                      <a href="javascript:void(0);" @click="clickFormDetail(group)">{{ group.name }}({{ group.tableName }})</a>
                    </div>
                    <draggable
                      tag="div"
                      class="section-group-list-body fn-clear section-group-private"
                      draggable=".section-private-item"
                      :list="group.items"
                      :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                      v-bind="{ sort: false, animation: 180 }"
                      :sort="false"
                      :set-data="setDragData"
                      :clone="cloneData"
                      @end="endDrag"
                    >
                      <div v-for="(item, index) in group.items" :key="index" class="sectionItem section-private-item" @click="onClick(item)">
                        <div class="section-private-item-title" :title="item.__config__.label">
                          <span><svg-icon :icon-class="item.__config__.tagIconSmall || 'lt-components'" class-name="ve-svgicon" /></span>
                          <span :class="isNotNull(item) ? 'is-required' : ''">{{ isNotNull(item) ? '*' : '' }}{{ item.__config__.label }}</span>
                        </div>
                        <span v-show="isSelectedItem(item, drawingList)" class="tag"><i class="el-icon-check" /></span>
                      </div>
                    </draggable>
                  </div>
                </div>
              </div>
            </el-scrollbar>
          </el-tab-pane>
          <el-tab-pane label="报表组件" name="components" style="height: 100%; overflow-y: auto; overflow-x: hidden;">
            <el-scrollbar style="height: 100%; overflow-x: hidden;">
              <div class="ve-section-pane">
                <div class="section-group-list">
                  <div v-for="(group) in ReportComponents" :key="group.id" class="section-group-item">
                    <div class="section-group-list-title">
                      <a href="javascript:void(0);">{{ group.name }}</a>
                    </div>
                    <draggable
                      tag="div"
                      class="section-group-list-body fn-clear section-group-private"
                      draggable=".section-private-item"
                      :list="group.items"
                      :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                      v-bind="{ sort: false, animation: 180 }"
                      :sort="false"
                      :set-data="setDragData"
                      :clone="cloneData"
                      @end="endDrag"
                    >
                      <div v-for="(item, index) in group.items" :key="index" class="sectionItem section-private-item" @click="onClick(item)">
                        <div class="section-private-item-title" :title="item.__config__.label">
                          <span><svg-icon :icon-class="item.__config__.tagIconSmall || 'lt-components'" class-name="ve-svgicon" /></span>
                          <span :class="isNotNull(item) ? 'is-required' : ''">{{ isNotNull(item) ? '*' : '' }}{{ item.__config__.label }}</span>
                        </div>
                        <span v-show="isSelectedItem(item, drawingList)" class="tag"><i class="el-icon-check" /></span>
                      </div>
                    </draggable>
                  </div>
                </div>
              </div>
            </el-scrollbar>
          </el-tab-pane>
          <el-tab-pane label="参数" name="params" style="height: 100%; overflow-y: auto; overflow-x: hidden;">
            <el-scrollbar style="height: 100%; overflow-x: hidden;">
              <ReportParams :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
            </el-scrollbar>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone } from "@/utils";
import { getInputField, getInputGridSelector, getInputSubForm, getInputTreeSelector } from "@/components/SFormDesign/config/Utils";
import { ReportComponents } from "@/components/SFormDesign/config/Report";
import defaultSqlParams from "@/components/SFormDesign/config/SqlParams";
import ReportCtrlUtils from "@/components/SFormDesign/config/report/ReportCtrlUtils";
import SectionReportSql from "./SectionReportSql";
import ReportParams from "./ReportParams";

export default {
  name: 'SectionReport',
  components: {
    draggable,
    SectionReportSql,
    ReportParams
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      fieldSearch: "",
      activeTab: null,
      isShowDetailList: false,
      associateList: [],
      allFieldList: [],
      allDetailList: [],
      ReportComponents,
      activeForm: null,
      referenceModalVisible: false,
      formModalVisible: false,
      isShowForm: false
    }
  },
  computed: {
    fieldList() {
      const allTags = deepClone(this.allFieldList);
      const value = this.fieldSearch || "";
      if (value) {
        allTags.forEach(group => {
          const items = [];
          group.items.forEach(item => {
            if (item.__config__.label.indexOf(value) > -1) {
              items.push(item);
            }
          });
          group.items = items;
        });
      }
      return allTags;
    },
    detailList() {
      const allTags = deepClone(this.allDetailList);
      const value = this.fieldSearch || "";
      if (value) {
        allTags.forEach(group => {
          const items = [];
          group.items.forEach(item => {
            if (item.__config__.label.indexOf(value) > -1) {
              items.push(item);
            }
          });
          group.items = items;
        });
      }
      return allTags;
    },
    typeName() {
      switch (this.entity.type) {
        case 'Report':
          return '报表'
        case 'BI':
          return 'BI'
        case 'Dashboard':
          return '首页'
      }
      return '报表'
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.activeTab = vm.entity.type === 'Report' ? 'field' : 'components'
      // 加载表单字段
      if (!Array.isArray(vm.formConf.sqlParams)) {
        this.$set(vm.formConf, "sqlParams", deepClone(defaultSqlParams))
      }
      vm.allFieldList = [];
      if (vm.entity.type === 'Report') {
        vm.getAllFieldList();
      }
    },
    getAllFieldList() {
      const vm = this
      vm.allFieldList = []
      if (vm.entity.sqlData && vm.entity.sqlData.code) {
        const { code, params, funcList, name } = vm.entity.sqlData
        vm.$request.post(`/xpm/report/getReportAnalyze`, {}, {
          reportId: vm.entity.id,
          name,
          params,
          funcList,
          code: encodeURIComponent(code)
        }).then(res => {
          vm.allFieldList = []
          if (res.data.success) {
            // 生成控件
            const list = res.data.metaList || []
            if (Array.isArray(list) && list.length > 0) {
              vm.$set(vm.entity, 'allFieldList', list)
              const group = vm.entity
              group.items = []
              vm.allFieldList.push(group)
              // 表单
              const form = getInputSubForm(group)
              group.items.push(form)
              // 选择器
              const selector = getInputGridSelector(group)
              group.items.push(selector)
              // 选择器
              const tree = getInputTreeSelector(group)
              group.items.push(tree)
              // 创建控件
              group.items.push(ReportCtrlUtils.getReportForm(vm.entity))
              list.forEach(item => {
                if (item.refField && item.refField.form) {
                  const { id, code, name } = item.refField.form
                  item.refField.form = {
                    id,
                    code,
                    name
                  }
                }
                const field = item.refField ? item.refField : item
                const input = getInputField(field)
                if (input) {
                  Object.assign(input.__field__, {
                    name: item.__path_name__,
                    column_name: item.__path_name__,
                    __path_name__: item.__path_name__,
                    __path_label__: item.__path_label__
                  })
                  group.items.push(input)
                }
              })
            } else {
              vm.$set(vm.entity, 'allFieldList', [])
              vm.$message.error("没有查询字段")
            }
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage)
          }
        }).catch(e => {
          vm.$message.error('系统错误')
        })
      } else {
        vm.$alert('请设置报表SQL', '设置SQL', {
          confirmButtonText: '确定'
        })
      }
    },
    getAllDetailList() {
      this.allDetailList = []
      this.$request.post(`/form/null/field/queryDesignList/${this.entity.form.id}?isDetail=true`, {}, {}).then(res => {
        const list = res.data.rows || [];
        list.forEach((group, index) => {
          group.items = [];
          group.children.forEach(item => {
            const input = getInputField(item);
            if (input) {
              group.items.push(input);
            }
          });
          group.children = [];
          this.allDetailList.push(group);
        });
      });
    },
    isSelectedItem(item, drawingList) {
      const itemId = item.__field__ && item.__field__.id || undefined
      if (itemId) {
        const index = drawingList.findIndex(e => {
          return e && e.__field__ && e.__field__.id && itemId === e.__field__.id || false
        });
        return index > -1
      }
      let isSelected = false
      drawingList.forEach(e => {
        if (e && e.__config__ && Array.isArray(e.__config__.children)) {
          isSelected = this.isSelectedItem(item, e.__config__.children)
        }
      })
      return isSelected;
    },
    clickFormDetail(form) {
      // 显示表单详情页面
      this.activeForm = form;
      this.formModalVisible = true;
    },
    isNotNull(item) {
      return item.__field__ && item.__field__.notnull || false
    },
    setDragData(dataTransfer) {
      dataTransfer.setData('Text', '');
    },
    cloneData(item) {
      if (item) {
        this.$emit('clone', item);
      }
    },
    endDrag(origin) {
      if (origin.from !== origin.to) {
        this.$emit('end', origin);
      }
    },
    onClick(element) {
      if (element && !this.isSelectedItem(element, this.drawingList)) {
        this.$emit('add', element);
      }
    },
    onClose() {
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    }
  }
}
</script>
<style lang="scss" scoped>
  @import "../../design/leftarea/scss/datapool.scss";
  @import "../../design/leftarea/section.scss";

  ::v-deep {
    .is-horizontal {
      display: none;
    }

    .el-tabs__content {
      height: calc(100% - 55px);
    }
  }
</style>
