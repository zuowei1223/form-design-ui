<template>
  <div v-if="isLoaded" v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <span>高级搜索（属性：searchForm)</span>
    </div>
    <div class="lc-field-body">
      <div id="@design-showSearchForm" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示高级搜索</div>
        <div class="lc-field-body">
          <div class="ve-bool-control ve-on">
            <el-switch v-model="activeData.toolbar.searchForm.visible" />
          </div>
        </div>
      </div>
      <div id="@design-showSearchButton" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示查询按钮</div>
        <div class="lc-field-body">
          <div class="ve-bool-control ve-on">
            <el-switch v-model="activeData.toolbar.searchForm.showSearchButton" />
          </div>
        </div>
      </div>
      <template v-if="activeData.toolbar.searchForm.visible">
        <div id="@design-searchFormRows" class="lc-field lc-inline-field">
          <div class="lc-field-head">显示列数</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.toolbar.searchForm.showCols" @change="onChangeCols">
              <el-option :value="1" />
              <el-option :value="2" />
              <el-option :value="3" />
              <el-option :value="4" />
            </el-select>
          </div>
        </div>
        <div class="vs-list">
          <el-button
            type="text"
            size="mini"
            style="margin-right: 10px;"
            @click="onSelectFields($event)"
          > 设置查询字段 </el-button>
          <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.toolbar.searchForm.items">
            <div v-for="column in activeData.toolbar.searchForm.items" :key="column.__path_name__" class="ve-sortable-card">
              <div class="vs-listitem">
                <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div class="vs-listitem-body" style="margin-right: 25px;">
                  <ul class="vs-list-title" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center;">
                    <li class="vs-text-control" style="width: 100%;">
                      <div class="engine-field-body">
                        <el-checkbox v-model="column.__field__.topLineShow" size="mini" placeholder="请输入">外露显示</el-checkbox>
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                    <li class="vs-text-control" style="flex: 1;">
                      <div class="engine-field-body">
                        <el-input v-model="column.__config__.label" size="mini" placeholder="请输入" :readonly="false" />
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                    <li class="vs-text-control" style="flex: 1;">
                      <div class="engine-field-body">
                        <el-input v-model="column.__field__.__path_name__" size="mini" placeholder="请输入" :readonly="true" />
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                  </ul>
                </div>
                <div class="vs-listitem-actions">
                  <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeColumn(column)">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                  </div>
                </div>
              </div>
            </div>
          </draggable>
        </div>
      </template>
    </div>
    <template v-if="formConf.isReport">
      <EMReportFieldModal
        v-if="fieldVisible===true"
        :visible.sync="fieldVisible"
        :entity="entity"
        :form-list="linkFormList"
        :all-field-list="entity.allFieldList"
        @select="handleSelectReportField"
      />
    </template>
    <template v-else>
      <EmFormField
        v-if="fieldVisible===true"
        :visible.sync="fieldVisible"
        :max-level="3"
        :multiple="true"
        :is-leaf="false"
        :form-code="formCode"
        :columns="activeData.toolbar.searchForm.items"
        @change="handleChangeField"
      />
    </template>
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone, isObject, toggleClass } from "@/utils";
import { defaultSearchFormConf } from "@/components/SFormDesign/config/form/Grid";
import EmFormField from "@/views/components/EmFormField";
import { getInputField } from "@/components/SFormDesign/config/Utils";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: 'GridSearchForm',
  components: {
    draggable,
    EmFormField
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    formCode: {
      required: true,
      type: String
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      linkFormList: [],
      fieldVisible: false
    }
  },
  watch: {
    'formConf.sqlParams': {
      handler(sqlParams) {
        if (Array.isArray(sqlParams)) {
          sqlParams.forEach(x => {
            if (x.field && x.isFilter) {
              const field = deepClone(x.field)
              field.name = x.name
              field.__path_name__ = x.name
              this.handleChangeField([field])
            }
          })
        }
      },
      deep: true
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      if (!isObject(this.activeData.toolbar.searchForm)) {
        this.$set(this.activeData.toolbar, "searchForm", { ...defaultSearchFormConf })
      }
      FormDefinitionApi.queryList({}, { enabled: true }).then(res => {
        that.linkFormList = res.data.rows || []
        that.isLoaded = true
      })
    },
    handleChangeField(fields) {
      this.activeData.toolbar.searchForm.visible = true
      const items = this.activeData.toolbar.searchForm.items
      const retFields = []
      fields.forEach(item => {
        const index = items.findIndex(e => e.__field__.__path_name__ === item.__path_name__)
        if (index === -1) {
          const field = item.refField ? item.refField : item
          const input = getInputField(field)
          if (input) {
            Object.assign(input.__field__, {
              name: item.__path_name__,
              column_name: item.__path_name__,
              __path_name__: item.__path_name__,
              __path_label__: item.__path_label__
            })
            this.createIdAndKey(input)
            input.isSearchForm = true
            items.push(input)
            retFields.push(input)
          }
        }
      })
      return retFields
    },
    handleSelectReportField(selection) {
      const fields = []
      selection.forEach(x => {
        if (x.refField) {
          fields.push({
            ...x.refField,
            __path_label__: x.__path_label__,
            __path_name__: x.__path_name__
          })
        }
      })
      this.handleChangeField(fields)
    },
    removeColumn(item) {
      const items = this.activeData.toolbar.searchForm.items
      const index = items.findIndex(e => e.__field__.__path_name__ === item.__field__.__path_name__)
      if (index > -1) {
        items.splice(index, 1)
      }
    },
    onSelectFields($event) {
      $event.stopPropagation()
      this.fieldVisible = true
    },
    createIdAndKey(item) {
      const config = item.__config__;
      const formId = this.newIdGlobal()
      config.formId = formId;
      config.componentId = `${config.tagKey}-${formId}`;
      config.renderKey = config.componentId;
      config.flex = false
      config.span = 24 / (this.activeData.toolbar.searchForm.showCols || 2)
      if (config.layout === 'formItemLayout' || config.layout === 'colFormItem') {
        item.__vModel__ = item.__field__ && item.__field__.column_name || `field${formId}`;
        item.name = item.__vModel__;
      }
      return item
    },
    newIdGlobal() {
      !this.formConf.sequenceId && (this.formConf.sequenceId = 100)
      return ++this.formConf.sequenceId
    },
    onChangeCols() {
      const conf = this.activeData.toolbar.searchForm
      const showCols = conf.showCols || 3
      conf.items.forEach(e => {
        e.__config__.flex = false
        e.__config__.span = 24 / showCols
      })
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
