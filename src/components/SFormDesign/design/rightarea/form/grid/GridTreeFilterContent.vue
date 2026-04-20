<template>
  <div
    v-if="!!activeData && isLoaded"
    class="skeleton-stagebox-stage-content"
    style="overflow: hidden; box-sizing: border-box;"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">显示左侧导航/查询树</div>
      <div class="lc-field-body">
        <el-switch v-model="activeData.treeFilter.visible" />
      </div>
    </div>
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">关联字段</div>
      <div class="lc-field-body">
        <el-select
          v-model="activeData.treeFilter.associatedFieldId"
          :disabled="!activeData.treeFilter.visible"
          filterable
          size="mini"
          @change="onChangeField"
        >
          <el-option v-for="item in fieldList" :key="item.id" :label="item.label" :value="item.column_name">
            <span style="float: left">{{ item.label }}</span>
            <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
          </el-option>
        </el-select>
      </div>
    </div>
    <template v-if="activeData.treeFilter.visible===true && activeData.treeFilter.associatedFieldId">
      <div class="lc-field lc-accordion-field">
        <div class="lc-field-head">配置属性</div>
        <div class="lc-field-body">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">启用关联查询</div>
            <div class="lc-field-body">
              <el-switch v-model="activeData.treeFilter.isFilterTree" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">自动展开</div>
            <div class="lc-field-body">
              <el-switch v-model="activeData.treeFilter.treeProps.isExpandAll" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">树结构<br>数据构建</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.treeFilter.treeProps.isServerTree" class="ve-choice-control ve-compact" size="mini">
                <el-radio-button :label="true" class="ve-option">后台</el-radio-button>
                <el-radio-button :label="false" class="ve-option">前台</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">数据范围</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.treeFilter.treeProps.loadAllData" class="ve-choice-control ve-compact" size="mini">
                <el-radio-button :label="false" class="ve-option">仅加载有效数据</el-radio-button>
                <el-radio-button :label="true" class="ve-option">加载所有数据</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">Id字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.treeFilter.treeProps.idField" filterable size="mini">
                <el-option v-for="item in associateFieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">显示字段</div>
            <div class="lc-field-body">
              <div class="lc-setter-mixed">
                <el-select v-model="activeData.treeFilter.treeProps.treeField" filterable size="mini">
                  <el-option v-for="item in associateFieldList" :key="item.id" :label="item.label" :value="item.column_name">
                    <span style="float: left">{{ item.label }}</span>
                    <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                  </el-option>
                </el-select>
                <set-action :form-conf="formConf" :active-data="activeData" :entity="entity" :value-path="activeData.treeFilter.treeProps" name="treeFieldBind" />
              </div>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">排序字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.treeFilter.treeProps.sortFields" multiple filterable size="mini">
                <el-option v-for="item in associateFieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">反射查询字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.treeFilter.treeProps.conFields" multiple filterable size="mini">
                <el-option v-for="item in associateFieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">迭代字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.treeFilter.treeProps.parentField" filterable size="mini">
                <el-option v-for="item in associateFieldList" :key="item.id" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">Children</div>
            <div class="lc-field-body">
              <el-input v-model="activeData.treeFilter.treeProps.childrenField" size="mini" :readonly="true" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">显示标题</div>
            <div class="lc-field-body">
              <el-switch v-model="activeData.treeFilter.showHeader" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">显示重置</div>
            <div class="lc-field-body">
              <el-switch v-model="activeData.treeFilter.showRefresh" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">标题内容</div>
            <div class="lc-field-body">
              <el-input v-model="activeData.treeFilter.header" size="mini" :disabled="!activeData.treeFilter.showHeader" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">宽度</div>
            <div class="lc-field-body" style="display: flex;">
              <el-input-number v-model="activeData.treeFilter.width" :min="0" :max="500" size="mini" controls-position="right" style="flex: 1" />
              <el-button type="default" size="mini" :disabled="true">px</el-button>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">树形缩进</div>
            <div class="lc-field-body" style="display: flex;">
              <el-input-number v-model="activeData.treeFilter.indent" size="mini" controls-position="right" style="flex: 1" />
              <el-button type="default" size="mini" :disabled="true">px</el-button>
            </div>
          </div>
        </div>
      </div>
      <!-- 数据源 -->
      <GridTreeFilterDataSource :is-detail="true" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" :active-data="activeData" :prop-name="'treeFilter'" />
      <!-- 配置条件 -->
      <GridFieldCondition
        v-if="conVisible"
        :form-conf="formConf"
        :active-data="activeData.treeFilter"
        :entity="entity"
        :form-code="activeData.treeFilter.assForm.code"
      />
      <div class="lc-field lc-accordion-field">
        <div class="lc-field-head">数据加载前(beforeLoad)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :active-data="activeData"
            :form="entity.form"
            title="数据加载前"
            action-title="绑定动作"
            name="beforeLoad"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
      <div class="lc-field lc-accordion-field">
        <div class="lc-field-head">数据加载后(afterLoad)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :active-data="activeData"
            :form="entity.form"
            title="数据加载后"
            action-title="绑定动作"
            name="afterLoad"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
      <div class="lc-field lc-accordion-field">
        <div class="lc-field-head">额外渲染行的渲染函数(expandedRowRender)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :form="entity.form"
            title="额外渲染行的渲染函数"
            action-title="绑定动作"
            name="expandedRowRender"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
      <div class="lc-field lc-accordion-field">
        <div class="lc-field-head">设置额外渲染行的属性(getExpandedColProps)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :form="entity.form"
            title="设置额外渲染行的属性"
            action-title="绑定动作"
            name="getExpandedColProps"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
      <div id="@design-TablePc-getOpenRowKeys" class="lc-field lc-accordion-field">
        <div class="lc-field-head">默认展开渲染的行(getOpenRowKeys)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :form="entity.form"
            title="默认展开渲染的行"
            action-title="绑定动作"
            name="getOpenRowKeys"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
      <div id="@design-TablePc-onRowOpen" class="lc-field lc-accordion-field">
        <div class="lc-field-head">展开收起时触发的事件(onRowOpen)</div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :form="entity.form"
            title="展开收起时触发的事件"
            action-title="绑定动作"
            name="onRowOpen"
            :events="activeData.treeFilter.events"
          />
        </div>
      </div>
    </template>
  </div>
</template>
<script>
import { PageSizeList } from "@/components/SFormDesign/config/form/Grid";
import { defaultTreeProps, defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import GridTreeFilterDataSource from "./GridTreeFilterDataSource"
import GridFieldCondition from "../../ui/FieldCondition";
import { deepClone } from "@/utils";

export default {
  components: {
    GridTreeFilterDataSource,
    GridFieldCondition
  },
  props: {
    formConf: {
      required: true,
      type: Object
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
      conVisible: false,
      fieldList: [],
      associateFieldList: [],
      PageSizeList: PageSizeList
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.isLoaded = false
      if (!vm.activeData.treeFilter) {
        vm.$set(vm.activeData, "treeFilter", {
          isTree: false,
          indent: 16,
          treeProps: {
            ...defaultTreeProps
          },
          assForm: {
            id: null,
            code: '',
            name: ''
          },
          events: {
            getOpenRowKeys: null,
            expandedRowRender: null,
            getExpandedColProps: null,
            onRowOpen: null
          }
        })
      }
      const treeProps = vm.activeData.treeFilter.treeProps
      if (treeProps.treeField && Array.isArray(treeProps.treeField)) {
        treeProps.treeField = treeProps.treeField[0]
      }
      vm.getFieldList()
      vm.$nextTick(() => {
        vm.isLoaded = true
      })
    },
    getFieldList() {
      // 查找关联表的字段
      const vm = this
      const assForm = vm.activeData.__associate_form__
      const formId = assForm && assForm.form && assForm.form.id
      if (formId) {
        FormFieldApi.getFieldTree(formId, 1).then(res => {
          const rows = res.data.children || []
          rows.forEach(e => {
            if (e.associatedForm && e.associatedForm.id) {
              vm.fieldList.push(e)
            }
          })
          const field_id = vm.activeData.treeFilter.associatedFieldId
          vm.getAssociateList(field_id)
        })
      }
    },
    getAssociateList(field_id) {
      // debugger
      const vm = this
      const field = vm.fieldList.find(e => e.column_name === field_id)
      const assForm = field && field.associatedForm
      if (assForm) {
        vm.$set(vm.activeData.treeFilter, "__field__", {
          id: field.id,
          name: field.name,
          column_name: field.column_name,
          label: field.label,
          type: field.type
        })
        vm.$set(vm.activeData.treeFilter, "assForm", {
          id: assForm.id,
          code: assForm.code,
          name: assForm.name
        })
        if (!vm.activeData.treeFilter.queryParams) {
          vm.$set(vm.activeData.treeFilter, 'queryParams', deepClone(defaultQueryParams))
        }
        vm.conVisible = true
      }
      vm.associateFieldList = []
      if (field && field.associatedForm && field.associatedForm.id) {
        FormFieldApi.getFieldTree(field.associatedForm.id, 1).then(res => {
          vm.associateFieldList = res.data.children || []
        })
      }
    },
    onChangeField(field_id) {
      this.getAssociateList(field_id)
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
