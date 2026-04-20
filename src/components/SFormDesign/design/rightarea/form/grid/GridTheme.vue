<template>
  <div class="skeleton-stagebox" style="height: calc(100% - 30px)">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">风格样式</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-theme" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="主题" tooltip="属性：theme" :underline="false" />
          </div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.theme.theme" class="ve-choice-control ve-compact">
              <el-radio-button label="stripe" class="ve-option">斑马纹</el-radio-button>
              <el-radio-button label="split" class="ve-option">分割线</el-radio-button>
              <el-radio-button label="border" class="ve-option">边框线</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div id="@design-TablePc-hasHeader" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="显示表头" tooltip="属性：hasHeader" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-bool-control">
                <el-switch v-model="activeData.theme.hasHeader" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.theme" name="hasHeaderBind" />
            </div>
          </div>
        </div>
        <div id="@design-TablePc-fixedHeader" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="表头是否固定" tooltip="属性：fixedHeader" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-bool-control">
                <el-switch v-model="activeData.theme.fixedHeader" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.theme" name="fixedHeaderBind" />
            </div>
          </div>
        </div>
        <div v-if="activeData.theme.fixedHeader===true" id="@design-TablePc-maxBodyHeight" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="最大内容区域的高度" tooltip="属性：maxBodyHeight" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-number-control">
                <el-input-number v-model="activeData.theme.maxBodyHeight" :min="0" :max="10000" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.theme" name="maxBodyHeightBind" />
            </div>
          </div>
        </div>
        <div id="@design-TablePc-stickyHeader" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="表头是否是sticky" tooltip="属性：stickyHeader" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-bool-control">
                <el-switch v-model="activeData.theme.stickyHeader" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.theme" name="stickyHeaderBind" />
            </div>
          </div>
        </div>
        <div id="@design-TablePc-useVirtual" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="虚拟滚动" tooltip="属性：useVirtual" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-bool-control">
                <el-switch v-model="activeData.theme.useVirtual" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.theme" name="useVirtualBind" />
            </div>
          </div>
        </div>
        <div id="@design-TablePc-setLoadingComponent" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="自定义loading组件" tooltip="属性：setLoadingComponent" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.theme.setLoadingComponent" />
            </div>
          </div>
        </div>
        <div v-if="activeData.theme.setLoadingComponent===true" id="@design-TablePc-loadingComponent" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="设置loading组件" tooltip="属性：loadingComponent" :underline="false" />
          </div>
          <div class="lc-field-body">
            <s-action-button
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :form="entity.form"
              title="设置loading组件"
              action-title="绑定动作"
              name="loadingComponent"
              :events="activeData.theme.events"
            />
          </div>
        </div>
        <div id="@design-TablePc-cellProps" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="单元格分割合并" tooltip="属性：cellProps" :underline="false" />
          </div>
          <div class="lc-field-body">
            <s-action-button
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :form="entity.form"
              title="单元格分割合并"
              action-title="绑定动作"
              name="cellProps"
              :events="activeData.theme.events"
            />
          </div>
        </div>
        <div id="@design-TablePc-rowProps" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="行属性配置" tooltip="属性：rowProps" :underline="false" />
          </div>
          <div class="lc-field-body">
            <s-action-button
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :form="entity.form"
              title="行属性配置"
              action-title="绑定动作"
              name="rowProps"
              :events="activeData.theme.events"
            />
          </div>
        </div>
        <div id="@design-TablePc-setEmptyContent" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="自定义空数据渲染" tooltip="属性：setEmptyContent" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.theme.setEmptyContent" />
            </div>
          </div>
        </div>
        <div v-if="activeData.theme.setEmptyContent===true" id="@design-TablePc-emptyContent" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="空数据渲染" tooltip="属性：emptyContent" :underline="false" />
          </div>
          <div class="lc-field-body">
            <s-action-button
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :form="entity.form"
              title="空数据渲染"
              action-title="绑定动作"
              name="emptyContent"
              :events="activeData.theme.events"
            />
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
    close() {
      this.$emit('close');
    }
  }
}
</script>
