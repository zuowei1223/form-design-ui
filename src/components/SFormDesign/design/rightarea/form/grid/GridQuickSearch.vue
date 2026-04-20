<template>
  <div v-if="isLoaded" v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners">
    <div class="lc-field-head">
      <span>快捷搜索（属性：quickSearch)</span>
    </div>
    <div class="lc-field-body">
      <div id="@design-showQuickSearch" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示高级搜索</div>
        <div class="lc-field-body">
          <div class="ve-bool-control ve-on">
            <el-switch v-model="activeData.toolbar.quickSearch.visible" />
          </div>
        </div>
      </div>
      <template v-if="activeData.toolbar.quickSearch.visible">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">审核状态过滤</div>
          <div class="lc-field-body">
            <div class="ve-bool-control ve-on">
              <el-switch v-model="activeData.toolbar.quickSearch.showAuditFilter" />
            </div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">审批状态过滤</div>
          <div class="lc-field-body">
            <div class="ve-bool-control ve-on">
              <el-switch v-model="activeData.toolbar.quickSearch.showWorkflowFilter" />
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { isObject } from "@/utils"
import { quickSearchConf } from "@/components/SFormDesign/config/form/Grid";

export default {
  name: "GridQuickSearch",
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
      fieldVisible: false
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      const tbar = this.activeData.toolbar
      // 防止null
      if (!isObject(tbar.quickSearch)) {
        this.$set(tbar, "quickSearch", {
          ...quickSearchConf
        })
      }
      this.isLoaded = true
    }
  }
}
</script>
