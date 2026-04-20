<template>
  <div class="skeleton-stagebox" style="height: calc(100% - 30px)">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">行选择器</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-showRowSelector" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="是否显示" tooltip="属性：showRowSelector" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.selection.visible" />
            </div>
          </div>
        </div>
        <div v-if="activeData.selection.visible===true" class="lc-field lc-plain-field">
          <div class="lc-field-body">
            <div class="lc-setter-object lc-block-setter">
              <div id="@design-TablePc-mode" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="类型" tooltip="属性：mode" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.selection.mode" class="ve-choice-control ve-compact">
                    <el-radio-button label="multiple" class="ve-option">复选</el-radio-button>
                    <el-radio-button label="single" class="ve-option">单选</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { PageSizeList } from "@/components/SFormDesign/config/form/Grid";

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
      PageSizeList: PageSizeList
    }
  },
  methods: {
    pageSizeListChange() {
      this.activeData.pagingbar.pageSizes.sort((o1, o2) => o1 - o2);
      const index = this.activeData.pagingbar.pageSizes.findIndex(e => e === this.activeData.pagingbar.pageSize);
      if (index < 0) {
        this.activeData.pagingbar.pageSize = this.activeData.pagingbar.pageSizes[0];
      }
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
