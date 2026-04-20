<template>
  <div v-if="isLoad && !!activeData" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <SAttachmentHeader :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div v-if="activeData.toolbar.visible===true" class="lc-field lc-accordion-field">
                <div class="lc-field-head">上传设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">选择附件</div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.hasSelect" @change="onHasSelect" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">允许上传</div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.hasUpload" @change="onHasUpload" />
                    </div>
                  </div>
                  <template v-if="activeData.hasUpload">
                    <div class="lc-field lc-inline-field">
                      <div class="lc-field-head">是否必填</div>
                      <div class="lc-field-body">
                        <el-switch v-model="activeData.required" @change="onChangeRequired" />
                      </div>
                    </div>
                    <div v-if="!!activeData.required" class="lc-field lc-inline-field">
                      <div class="lc-field-head">最少需上<br>传文件数</div>
                      <div class="lc-field-body">
                        <el-input-number v-model="activeData.min" size="mini" placeholder="0" :min="!!activeData.required ? 1 : 0" controls-position="right" />
                      </div>
                    </div>
                    <div class="lc-field lc-inline-field">
                      <div class="lc-field-head">文档类型</div>
                      <div class="lc-field-body">
                        <el-select v-model="activeData.type" size="mini" placeholder="请选择文档类型">
                          <el-option label="默认类型" value="default" />
                        </el-select>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">外边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.margin" size="mini" placeholder="12px 5px 5px 5px" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">内边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.padding" size="mini" placeholder="12px 5px 5px 5px" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import SAttachmentHeader from "./grid/AttachmentHeader";

export default {
  name: 'SAttachmentList',
  components: {
    SAttachmentHeader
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
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoad: false,
      activeTab: 'prop'
    }
  },
  mounted() {
    this.activeData.margin === undefined ? this.$set(this.activeData, 'margin', '0') : null
    this.activeData.padding === undefined ? this.$set(this.activeData, 'padding', '5px') : null
    this.$nextTick(() => {
      this.isLoad = true
    })
  },
  methods: {
    onChangeRequired(val) {
      if (val) {
        this.activeData.min = this.activeData.min > 1 ? this.activeData.min : 1
        // this.$set(this.activeData, 'toolbar', {...ToolbarConf})
      }
    },
    onHasUpload(val) {
      const btn = this.activeData.toolbar.buttonItems.find(e => e.code === 'btn_add_default')
      this.$set(btn, 'hidden', !val)
    },
    onHasSelect(val) {
      const btn = this.activeData.toolbar.buttonItems.find(e => e.code === 'btn_select_archives_default')
      this.$set(btn, 'hidden', !val)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
