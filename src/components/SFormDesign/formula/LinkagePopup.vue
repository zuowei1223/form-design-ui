<template>
  <el-popover
    placement="left-start"
    width="530"
    trigger="click"
    popper-class="ve-popup vs-linkage-popup ve-align-left ve-visible-normal"
  >
    <div class="ve-icon-button ve-icon-button-default ve-popup-close">
      <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
    </div>
    <div class="ve-popup-content">
      <div class="vs-linkage-pane">
        <div class="vs-linkage-pane-row main"><span>数据关联表</span>
          <div class="col-select">
            <div class="ve-select-control" tabindex="1">
              <span class="ve-select-entry">
                <el-select size="mini" placeholder="数据关联表" style="width: 100%;" />
              </span>
            </div>
          </div>
        </div>
        <div class="vs-linkage-pane-row main">
          <span>联动值去重</span>
          <div class="col-select">
            <el-switch v-model="activeData.__config__.linkageDistinct" />
          </div>
        </div>
        <div class="vs-linkage-pane-row condition">
          <div class="col-select">
            <div class="ve-select-control" tabindex="1">
              <span class="ve-select-entry">
                <el-select size="mini" placeholder="表单内控件" />
              </span>
            </div>
          </div>
          <span>值等于</span>
          <div class="col-select">
            <div class="ve-select-control" tabindex="1">
              <span class="ve-select-entry">
                <el-select size="mini" placeholder="关联表字段" />
              </span>
            </div>
          </div>
          <span>的值时</span>
          <div class="actions">
            <svg-icon icon-class="action-plus" class-name="ve-svgicon action" @click="addRow" />
            <svg-icon icon-class="action-remove" class-name="ve-svgicon action" @click="removeRow" />
          </div>
        </div>
        <div class="vs-linkage-pane-row">
          <div class="col-select">
            <div class="ve-select-control" tabindex="1">
              <div class="ve-select-entry">
                <span class="ve-title">{{ activeData.__config__.label }}</span>
              </div>
            </div>
          </div>
          <span>联动显示为</span>
          <div class="col-select">
            <div class="ve-select-control" tabindex="1">
              <span class="ve-select-entry">
                <el-select size="mini" placeholder="关联表字段" />
              </span>
            </div>
          </div>
          <span>的对应值</span></div>
      </div>
    </div>
    <button slot="reference" class="vs-code-button vs-formula-trigger">数据联动</button>
  </el-popover>
</template>
<script>
export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {}
  },
  methods: {
    addRow() {},
    removeRow() {}
  }
}
</script>
<style lang="less">
  .ve-popup {
    padding: 0px;

    .ve-popup-close + .ve-popup-content {
      padding-top: 17px;
    }

    .ve-popup-close {
      position: absolute;
      right: 1px;
      top: 1px;
      padding: 2px;
    }

    .ve-popup-content {
      padding: 10px;
      min-height: 20px;
      font-size: 12px;
    }
    .vs-linkage-pane-row {
      .action {
        width: 24px;
      }
    }
  }
  .col-select {
    .ve-select-control {
      .ve-select-entry {
        input {
          border: 0;
        }
      }
    }
  }
</style>
