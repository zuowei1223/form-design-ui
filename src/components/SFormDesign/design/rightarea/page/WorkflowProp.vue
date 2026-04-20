<template>
  <div v-if="isLoaded && !!entity" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" type="form" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-content">
            <div class="lc-field lc-accordion-field">
              <div class="lc-field-head" @click="toggleClass($event)">
                表单布局
                <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
              </div>
              <div class="lc-field-body">
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">Name</div>
                  <div class="lc-field-body">
                    <el-input v-model="entity.name" disabled size="mini" placeholder="请输入" type="text" />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">布局名称</div>
                  <div class="lc-field-body">
                    <el-input v-model="entity.title" disabled size="mini" placeholder="请输入" type="text" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head" @click="toggleClass($event)">
              <div>
                主表字段
                <el-button size="mini" type="text" style="padding-left: 10px;" @click.stop="handleShowFormItem($event)">编辑字段</el-button>
              </div>
              <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
            </div>
            <div class="lc-field-body">
              <div class="vs-list vs-list-thin">
                <div class="ve-sortable vs-list-box" group="SelectConf" :animation="340" :list="formProp.formItems">
                  <draggable v-for="(item, index) in formProp.formItems" :key="index" class="ve-sortable-card">
                    <div class="vs-listitem">
                      <div draggable="false" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                      </div>
                      <div class="vs-listitem-body">
                        <ul class="vs-list-title">
                          <li class="vs-text-control" style="width: 80%;">
                            <el-input
                              v-model="item.label"
                              :disabled="true"
                              type="text"
                              size="mini"
                              class="ve-input"
                            />
                          </li>
                          <li class="vs-text-control" style="width: 20%; line-height: 28px;">
                            <el-checkbox v-model="item.required" :label="true" @change="setComponentRequired(item)">必填</el-checkbox>
                          </li>
                        </ul>
                        <div class="engine-field-foot" />
                      </div>
                      <div class="vs-listitem-icon-actions" style="width: 40px;">
                        <el-button type="text" class="vs-list-icon" @click="handleDelete(item)"><i class="el-icon-delete" /></el-button>
                      </div>
                    </div>
                  </draggable>
                </div>
              </div>
            </div>
          </div>
          <WorkflowDetailProp
            v-for="detail in detailList"
            v-if="detail.__associate_form__ && detail.__associate_form__.form.code"
            :key="detail.__config__.componentId"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :entity="entity"
            :detail-item="detail"
            :detail-prop="formProp.details[detail.__associate_form__.form.code]"
          />
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head" @click="toggleClass($event)">
              <div>
                附件
              </div>
              <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
            </div>
            <div class="lc-field-body">
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">允许上传</div>
                <div class="lc-field-body">
                  <el-switch v-model="formProp.attachment.editable" />
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">是否必填</div>
                <div class="lc-field-body">
                  <el-switch v-model="formProp.attachment.required" />
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
    <WorkflowPropFormItem
      v-if="formItemVisible"
      :visible.sync="formItemVisible"
      :drawing-list="drawingList"
      :form-item-list="formItemList"
      :form-items="formProp.formItems"
      @change="onPickFormItem"
    />
  </div>
</template>
<script>
import { isObject, toggleClass } from "@/utils";
import draggable from "vuedraggable";
import WorkflowPropFormItem from "./WorkflowPropFormItem";
import WorkflowDetailProp from "./WorkflowDetailProp";

export default {
  name: 'SWorkflowProp',
  components: {
    draggable,
    WorkflowDetailProp,
    WorkflowPropFormItem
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
    entity: {
      required: true,
      type: Object
    },
    formProp: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoaded: false,
      activeTab: 'prop',

      detailList: [],
      formItemList: [],
      formItemVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.isLoaded = false
      that.formItemList = []
      that.detailList = []
      that.getFormItemList(that.drawingList, that.formItemList, that.detailList)
      that.formProp.formItems.forEach(prop => {
        that.setComponentRequired(prop)
      })
      const details = that.formProp.details || {}
      that.$set(that.formProp, 'details', details)
      const attachment = that.formProp.attachment || { editable: false, required: false }
      that.$set(that.formProp, 'attachment', attachment)
      that.detailList.forEach(detail => {
        const componentId = detail.__config__.componentId
        const formCode = detail.__associate_form__ && detail.__associate_form__.form.code || null
        if (formCode) {
          if (!details[formCode]) {
            that.$set(details, formCode, {
              id: componentId,
              editable: false,
              items: []
            })
          }
          that.$set(details[formCode], 'id', componentId)
        }
      })
      that.$nextTick(() => {
        that.isLoaded = true
      })
    },
    getFormItemList(drawingList, formItemList, detailList) {
      drawingList.forEach(item => {
        const conf = item.__config__
        if (item.isFormField === true && conf.layout === 'formItemLayout') {
          formItemList.push(item)
        } else if (item.__config__.tagKey === 'grid-detail' || item.__config__.tagKey === 'attachment-list') {
          detailList.push(item)
        } else if (conf.children && conf.children.length > 0) {
          this.getFormItemList(conf.children, formItemList, detailList)
        }
      })
    },
    handleShowFormItem() {
      this.formItemVisible = true
    },
    onPickFormItem(formItems) {
      formItems.forEach(item => {
        const findIndex = this.formProp.formItems.findIndex(prop => item.componentId === prop.id)
        if (findIndex === -1) {
          this.formProp.formItems.push({
            id: item.componentId,
            label: item.__config__.label,
            name: item.__vModel__,
            required: (item.__validator__.required && item.__validator__.required.enabled && true),
            editable: true
          })
        }
      })
      this.setComponentState()
    },
    handleDelete(item) {
      const findIndex = this.formProp.formItems.findIndex(e => e.id === item.id)
      if (findIndex > -1) {
        this.formProp.formItems.splice(findIndex, 1)
        this.setComponentState()
      }
    },
    setComponentState() {
      this.formItemList.forEach(item => {
        item.disabled = true
        const prop = this.formProp.formItems.findIndex(prop => prop.id === item.__config__.componentId)
        if (prop) {
          item.disabled = false
          item.readonly = false
          item.hidden = false
        }
      })
    },
    setComponentRequired(prop) {
      const item = this.formItemList.find(item => prop.id === item.__config__.componentId)
      if (item) {
        if (isObject(item.__validator__.required)) {
          const required = item.__validator__.required
          required.enabled = prop.required && true
          required.errorMessage = required.errorMessage || `${item.__config__.label}必填`
        } else {
          this.$set(item.__validator__, 'required', {
            enabled: prop.enabled,
            errorMessage: `${item.__config__.label}必填`
          })
        }
      }
    },
    toggleClass($event) {
      toggleClass($event.currentTarget.parentElement, 'lc-field-is-collapsed')
    }
  }
}
</script>
<style lang="less">
</style>
