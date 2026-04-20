<template>
  <el-popover
    v-model="popupVisible"
    placement="left-start"
    trigger="click"
    popper-class="ve-popup ve-align-left ve-visible-normal ve-popup-datasource"
    style="right: 100px"
  >
    <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="popupVisible = false">
      <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
    </div>
    <json-popup :value.sync="actionProp.data" />
    <div slot="reference" class="vs-action">
      <div v-show="actionProp.isBind === true" class="vs-action-current">
        <div class="vs-action-current-value" @click="function($event) {$event.stopPropagation()}">自定义数据源</div>
        <div class="vs-action-current-icons">
          <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" style="padding-top: 6px;">
            <svg-icon icon-class="lt-setting" class-name="ve-svgicon" />
          </div>
          <div class="ve-icon-button ve-icon-button-default vs-action-delete" title="删除" style="padding-top: 6px;">
            <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="unbindAction($event)" />
          </div>
        </div>
      </div>
      <button v-show="actionProp.isBind !== true" type="button" class="vs-action-button" @click="bindAction($event)">{{ actionTitle }}</button>
    </div>
  </el-popover>
</template>
<script>
import JsonPopup from "@/components/SFormDesign/formula/JsonPopup";

export default {
  name: "SJsonButton",
  components: {
    JsonPopup
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      type: Object,
      default: null
    },
    actionProp: {
      required: true,
      type: Object
    },
    actionTitle: {
      type: String,
      default: "编辑代码"
    },
    title: {
      type: String,
      default: "编辑数据源"
    }
  },
  data() {
    return {
      popupVisible: false
    }
  },
  methods: {
    bindAction($event) {
      this.actionProp.isBind = true;
      this.popupVisible = true;
      $event.stopPropagation();
    },
    unbindAction($event) {
      this.actionProp.isBind = false;
      this.actionProp.data = null;
      this.popupVisible = false;
      $event.stopPropagation();
    }
  }
}
</script>
<style lang="less">
</style>
