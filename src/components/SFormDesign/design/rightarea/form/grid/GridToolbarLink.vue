<template>
  <div class="skeleton-stagebox-stage" style="height: calc(100% - 30px)">
    <div class="skeleton-stagebox-stagebacker">
      <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
      <span class="skeleton-stagebox-stage-title">{{ editingItem.title }}</span>
      <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
    </div>
    <div class="skeleton-stagebox-stage-content">
      <div id="@design-TablePc-title" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="标题" tooltip="属性：title" :underline="false" />
        </div>
        <div class="lc-field-body">
          <div class="lc-setter-mixed">
            <div class="ve-text-control">
              <input v-model="editingItem.title" class="ve-input" placeholder="请输入" type="text">
            </div>
            <set-action :form-conf="formConf" :active-data="activeData" :value-path="editingItem" name="titleBind" />
          </div>
        </div>
      </div>
      <div class="engine-setting-field engine-accordion-field">
        <div class="engine-field-head">
          <span class="engine-field-title">回调</span>
        </div>
        <div class="engine-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="null"
            :form="entity.form"
            title="回调"
            action-title="绑定动作"
            name="onActionBarLinkClick"
            :events="editingItem.events"
          />
        </div>
        <div class="engine-field-foot" />
      </div>
    </div>
  </div>
</template>
<script>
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
    },
    editingItem: {
      type: Object,
      required: true
    }
  },
  data() {
    return {}
  },
  methods: {
    close() {
      this.$emit('close');
    }
  }
}
</script>
