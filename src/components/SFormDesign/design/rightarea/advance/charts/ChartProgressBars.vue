<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-block-field">
                <div style="right: 16px; top: 6px; transform: none; position: absolute;">
                  <el-button type="text" size="mini" @click="addDataItem">添加显示项</el-button>
                </div>
                <div class="lc-field-head">显示项</div>
                <div class="lc-field-body">
                  <div class="vs-list">
                    <ul class="vs-list-title" style="padding-left: 21px; padding-right: 45px;">
                      <li class="vs-title-li" style="width: 50%;">名称</li>
                      <li class="vs-title-li" style="width: 50%;">编码</li>
                    </ul>
                    <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.items">
                      <div v-for="menu in activeData.items" :key="menu.id" class="ve-sortable-card">
                        <div slot="reference" class="vs-listitem">
                          <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                            <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                          </div>
                          <div class="vs-listitem-body" style="margin-right: 45px;">
                            <ul class="vs-list-title">
                              <li class="vs-text-control" style="width: 50%;">
                                <div class="engine-field-body">
                                  <div class="ve-text-control">
                                    <input v-model="menu.name" class="ve-input" placeholder="请输入" type="text">
                                  </div>
                                </div>
                                <div class="engine-field-foot" />
                              </li>
                              <li class="vs-text-control" style="width: 50%;">
                                <div class="engine-field-body">
                                  <div class="ve-text-control">
                                    <input v-model="menu.code" class="ve-input" type="text">
                                  </div>
                                </div>
                                <div class="engine-field-foot" />
                              </li>
                            </ul>
                          </div>
                          <div class="vs-listitem-actions">
                            <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editDataItem(menu)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                            </div>
                            <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeDataItem($event, menu)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </draggable>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
    <EMDataProviderModal
      v-if="dpVisible"
      :visible.sync="dpVisible"
      :dp-list="activeData.items"
    />
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import { toggleClass } from '@/utils'

export default {
  name: 'SChartProgressBarProp',
  components: {
    draggable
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
      activeTab: 'prop',
      isEdit: false,
      currentDataItem: null,
      dpVisible: false
    }
  },
  mounted() {
  },
  methods: {
    addDataItem() {
      this.dpVisible = true
      this.currentDataItem = null
    },
    editDataItem(menu) {
      this.dpVisible = true
      this.currentDataItem = menu
    },
    removeDataItem($event, item) {
      $event.stopPropagation();
      const index = this.activeData.items.findIndex(e => e.name === item.name);
      items.splice(index, 1);
    },
    disableClick($event) {
      $event.stopPropagation();
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
