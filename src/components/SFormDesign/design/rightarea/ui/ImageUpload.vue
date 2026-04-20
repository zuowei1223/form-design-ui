<template>
  <div>
    <div v-if="isIconTitle" class="ve-field ve-inline-field">
      <div class="ve-field-head">
        <span class="ve-field-title">
          <el-tooltip content="图片地址" placement="top">
            <svg-icon class-name="ve-svgicon" icon-class="lc-image" />
          </el-tooltip>
        </span>
      </div>
      <div class="ve-field-body">
        <div class="ve-image-control vs-style-background-image">
          <input v-model="fieldPath[field]" class="ve-input" type="text" placeholder="none">
          <img :src="fieldPath[field]" alt="" style="display: none;">
          <div class="ve-icon-button ve-icon-button-default ve-image-trigger">
            <svg-icon class-name="ve-svgicon" icon-class="lc-upload" />
            <label style="position:absolute;top:0;left:0;width:100%;height:100%;display:inline-block;cursor:pointer;background:#fff;overflow:hidden;opacity:0">
              <input type="file" style="position:absolute;clip:rect(1px 1px 1px 1px);" accept=".jpg,.jpeg,.png,.gif,.bmp">
            </label>
          </div>
        </div>
      </div>
      <div class="engine-field-foot" />
    </div>
    <div v-if="!isIconTitle">
      <div id="@design-Image-src" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="图片地址" tooltip="属性：src" />
        </div>
        <div class="lc-field-body">
          <div class="lc-setter-mixed">
            <div class="ve-image-control vs-image">
              <input v-model="fieldPath[field]" class="ve-input" type="text" placeholder="支持直接粘贴上传">
              <img :src="fieldPath[field]" alt="" style="display: none;">
              <div class="ve-icon-button ve-icon-button-default ve-image-trigger">
                <svg-icon icon-class="image-trigger" class-name="ve-svgicon" />
              </div>
            </div>
            <set-action :form-conf="formConf" :active-data="fieldPath" :value-path="fieldPath" :name="field + 'Bind'" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SImageUpload',
  props: {
    formConf: {
      type: Object,
      default: null
    },
    fieldPath: {
      type: Object,
      required: true
    },
    field: {
      type: String,
      required: true
    },
    isIconTitle: {
      type: Boolean,
      default: false
    }
  }
}
</script>
