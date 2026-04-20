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
          <div class="ve-text-control">
            <input v-model="editingItem.title" class="ve-input" placeholder="请输入" type="text">
          </div>
        </div>
      </div>
      <div class="engine-setting-field engine-block-field">
        <div class="engine-field-head">
          <span class="engine-field-title">在编辑状态显示</span>
        </div>
        <div class="engine-field-body">
          <el-radio-group v-model="editingItem.showState" class="ve-choice-control ve-compact">
            <el-radio-button label="ALL" class="ve-option">无限制</el-radio-button>
            <el-radio-button label="VIEW" class="ve-option">展示态</el-radio-button>
            <el-radio-button label="EDIT" class="ve-option">编辑态</el-radio-button>
          </el-radio-group>
        </div>
        <div class="engine-field-foot" />
      </div>
      <div class="engine-setting-field engine-block-field">
        <div class="engine-field-head">
          <span class="engine-field-title">在特定端显示</span>
        </div>
        <div class="engine-field-body">
          <el-radio-group v-model="editingItem.showClient" class="ve-choice-control ve-compact">
            <el-radio-button label="ALL" class="ve-option">无限制</el-radio-button>
            <el-radio-button label="PC" class="ve-option">PC</el-radio-button>
            <el-radio-button label="MOBILE" class="ve-option">移动端</el-radio-button>
          </el-radio-group>
        </div>
        <div class="engine-field-foot" />
      </div>
      <div class="lc-field lc-block-field">
        <div class="lc-field-head">
          <lc-field-label title="回调函数" tooltip="属性：onActionClick" />
        </div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="null"
            :form="entity.form"
            title="回调函数"
            action-title="绑定动作"
            name="onActionClick"
            :events="editingItem.events"
          />
        </div>
        <div class="engine-field-foot" />
      </div>
      <div class="lc-field lc-block-field">
        <div class="lc-field-head">
          <lc-field-label title="定制渲染" tooltip="属性：actionRender" />
        </div>
        <div class="lc-field-body">
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="null"
            :form="entity.form"
            title="定制渲染"
            action-title="绑定动作"
            name="actionRender"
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
  name: 'GridDetailAction',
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
