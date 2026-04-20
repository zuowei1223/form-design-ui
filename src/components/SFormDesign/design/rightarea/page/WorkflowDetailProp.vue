<template>
  <div v-if="detailProp && isLoaded" class="lc-field lc-accordion-field" v-bind="$attrs" v-on="$listeners">
    <div class="lc-field-head" @click="toggleClass($event)">
      <div>
        明细表({{ title }})
        <el-button size="mini" type="text" :disabled="!detailProp.editable" style="padding-left: 10px;" @click.stop="handleShowFormItem($event)">编辑字段</el-button>
      </div>
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <template v-if="isAttachmentList">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">允许上传</div>
          <div class="lc-field-body">
            <el-switch v-model="detailProp.editable" />
          </div>
        </div>
      </template>
      <template v-else>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">启用编辑</div>
          <div class="lc-field-body">
            <el-switch v-model="detailProp.editable" />
          </div>
        </div>
      </template>
      <div class="lc-field-body">
        <div class="vs-list vs-list-thin">
          <div class="ve-sortable vs-list-box" group="SelectConf" :animation="340" :list="detailProp.items">
            <draggable v-for="(item, index) in detailProp.items" :key="index" class="ve-sortable-card">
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
    <WorkflowPropFormItem
      v-if="formItemVisible"
      :visible.sync="formItemVisible"
      :drawing-list="drawingList"
      :form-item-list="detailItemList"
      :form-items="detailProp.items"
      @change="onPickFormItem"
    />
  </div>
</template>

<script>
import { isObject, toggleClass } from "@/utils";
import draggable from "vuedraggable";
import WorkflowPropFormItem from "./WorkflowPropFormItem";

export default {
  name: 'WorkflowDetailProp',
  components: {
    draggable,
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
    detailItem: {
      required: true,
      type: Object
    },
    detailProp: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoaded: false,
      detailItemList: [],
      formItemVisible: false
    }
  },
  computed: {
    title() {
      return this.detailItem.__config__.label
    },
    isAttachmentList() {
      return this.detailItem.__config__.tagKey === 'attachment-list'
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.isLoaded = false
      that.detailItemList = []
      const drawingList = that.detailItem.__config__.children || []
      that.getDetailItemList(drawingList, that.detailItemList)
      that.$nextTick(() => {
        that.isLoaded = true
      })
    },
    getDetailItemList(drawingList, detailItemList) {
      drawingList.forEach(item => {
        const conf = item.__config__
        if (conf.layout === 'gridColumnLayout') {
          detailItemList.push(item)
        }
      })
    },
    handleShowFormItem() {
      this.formItemVisible = true
    },
    onPickFormItem(formItems) {
      formItems.forEach(item => {
        const findIndex = this.detailProp.items.findIndex(prop => item.componentId === prop.id)
        if (findIndex === -1) {
          this.detailProp.items.push({
            id: item.componentId,
            label: item.title,
            name: item.dataKey,
            required: item.required && true,
            editable: true
          })
        }
      })
    },
    setComponentRequired(prop) {
      const item = this.detailItemList.find(item => prop.id === item.__config__.componentId)
      if (item) {
        this.$set(item, 'required', {
          enabled: prop.enabled
        })
      }
    },
    handleDelete(item) {
      const findIndex = this.detailProp.items.findIndex(e => e.id === item.id)
      if (findIndex > -1) {
        this.detailProp.items.splice(findIndex, 1)
      }
    },
    toggleClass($event) {
      toggleClass($event.currentTarget.parentElement, 'lc-field-is-collapsed')
    }
  }
}
</script>
