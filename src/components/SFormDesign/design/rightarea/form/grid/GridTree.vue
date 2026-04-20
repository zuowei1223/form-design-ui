<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="skeleton-stagebox" style="height: calc(100% - 30px)" v-on="$listeners">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">可折叠/树形表格</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">启用树形</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.tree.isTree" />
          </div>
        </div>
        <template v-if="activeData.tree.isTree===true">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">自动展开</div>
            <div class="lc-field-body">
              <el-switch v-model="activeData.tree.treeProps.isExpandAll" />
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">树结构数据构建</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.tree.treeProps.isServerTree" size="mini">
                <el-radio-button :label="true">后台</el-radio-button>
                <el-radio-button :label="false">前台</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">Id字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.tree.treeProps.idField" filterable size="mini">
                <el-option v-for="item in fieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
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
                <el-select v-model="activeData.tree.treeProps.treeField" clearable filterable size="mini">
                  <el-option v-for="item in fieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
                    <span style="float: left">{{ item.label }}</span>
                    <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                  </el-option>
                </el-select>
                <set-action :entity="entity" :form-conf="formConf" :active-data="activeData" :value-path="activeData.tree.treeProps" name="treeFieldBind" style="height: 24px;" />
              </div>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">迭代字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.tree.treeProps.parentField" filterable size="mini">
                <el-option v-for="item in fieldList" :key="item.id" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">Children</div>
            <div class="lc-field-body">
              <el-input v-model="activeData.tree.treeProps.childrenField" size="mini" :readonly="true" />
            </div>
          </div>
          <div v-if="activeData.tree.isTree===true" id="@design-TablePc-indent" class="lc-field lc-inline-field">
            <div class="lc-field-head">树形缩进</div>
            <div class="lc-field-body" style="display: flex;">
              <el-input-number v-model="activeData.tree.indent" size="mini" controls-position="right" style="flex: 1" />
              <el-button type="default" size="mini" :disabled="true">px</el-button>
            </div>
          </div>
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
                :events="activeData.tree.events"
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
                :events="activeData.tree.events"
              />
            </div>
          </div>
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head">额外渲染行的渲染函数(expandedRowRender)</div>
            <div class="lc-field-body">
              <s-action-button
                :form-conf="formConf"
                :active-data="activeData"
                :form="entity.form"
                title="额外渲染行的渲染函数"
                action-title="绑定动作"
                name="expandedRowRender"
                :events="activeData.tree.events"
              />
            </div>
          </div>
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head">设置额外渲染行的属性(getExpandedColProps)</div>
            <div class="lc-field-body">
              <s-action-button
                :form-conf="formConf"
                :active-data="activeData"
                :form="entity.form"
                title="设置额外渲染行的属性"
                action-title="绑定动作"
                name="getExpandedColProps"
                :events="activeData.tree.events"
              />
            </div>
          </div>
          <div id="@design-TablePc-getOpenRowKeys" class="lc-field lc-accordion-field">
            <div class="lc-field-head">默认展开渲染的行(getOpenRowKeys)</div>
            <div class="lc-field-body">
              <s-action-button
                :form-conf="formConf"
                :active-data="activeData"
                :form="entity.form"
                title="默认展开渲染的行"
                action-title="绑定动作"
                name="getOpenRowKeys"
                :events="activeData.tree.events"
              />
            </div>
          </div>
          <div id="@design-TablePc-onRowOpen" class="lc-field lc-accordion-field">
            <div class="lc-field-head">展开收起时触发的事件(onRowOpen)</div>
            <div class="lc-field-body">
              <s-action-button
                :form-conf="formConf"
                :active-data="activeData"
                :form="entity.form"
                title="展开收起时触发的事件"
                action-title="绑定动作"
                name="onRowOpen"
                :events="activeData.tree.events"
              />
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import { PageSizeList } from "@/components/SFormDesign/config/form/Grid";
import { defaultTreeProps } from "@/components/SFormDesign/config/form/constants";
import FormFieldApi from "@/api/metadata/FormFieldApi";

export default {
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
      fieldList: [],
      PageSizeList: PageSizeList
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = false
      if (!this.activeData.tree.treeProps) {
        this.activeData.tree.treeProps = { ...defaultTreeProps }
      }
      this.getFieldList()
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    getFieldList() {
      // 查找关联表的字段
      const assForm = this.activeData.__associate_form__
      const formId = assForm && assForm.form && assForm.form.id
      if (formId) {
        FormFieldApi.getFieldTree(formId, 1).then(res => {
          this.fieldList = res.data.children || []
        })
      }
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
