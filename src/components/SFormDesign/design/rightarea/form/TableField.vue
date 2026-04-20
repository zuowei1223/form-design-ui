<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div v-if="activePanel==='main'" class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-model-name :form-conf="formConf" :active-data="activeData" />
              <s-field-label :form-conf="formConf" :active-data="activeData" />
              <s-label-show :form-conf="formConf" :active-data="activeData" />
              <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :no-disabled="true" />

              <div id="design-TableField-layout" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="排列方式" tooltip="属性：layout" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.layout" class="ve-choice-control ve-compact" @change="behaviorChange">
                      <el-radio-button label="tiled" class="ve-option">平铺方式</el-radio-button>
                      <el-radio-button label="table" class="ve-option">表格方式</el-radio-button>
                    </el-radio-group>
                    <set-action :entity="entity" :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="layoutBind" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-theme" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="主题" tooltip="属性：theme" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.theme" class="ve-choice-control ve-compact">
                    <el-radio-button label="stripe" class="ve-option">斑马纹</el-radio-button>
                    <el-radio-button label="split" class="ve-option">分割线</el-radio-button>
                    <el-radio-button label="border" class="ve-option">边框线</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div id="design-TableField-showIndex" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示序号" tooltip="属性：showIndex" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showIndex" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-showTableHead" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示表头" tooltip="属性：showTableHead" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showTableHead" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-showSortable" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示排序" tooltip="属性：showSortable" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showSortable" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-showActions" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示操作" tooltip="属性：showActions" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showActions" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-addButtonText" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="按钮名称" tooltip="属性：addButtonText" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.addButtonText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="addButtonTextBind" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-addButtonBehavior" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="状态" tooltip="属性：addButtonBehavior" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.addButtonBehavior" class="ve-choice-control ve-compact">
                      <el-radio-button label="NORMAL" class="ve-option">普通</el-radio-button>
                      <el-radio-button label="DISABLE" class="ve-option">禁用</el-radio-button>
                      <el-radio-button label="HIDDEN" class="ve-option">隐藏</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="addButtonBehaviorBind" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-delButtonText" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="删除按钮" tooltip="属性：delButtonText" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.delButtonText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="delButtonTextBind" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-moveUpText" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="上移按钮" tooltip="属性：moveUpText" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.moveUpText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="moveUpTextBind" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-moveDownText" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="下移按钮" tooltip="属性：moveDownText" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.moveDownText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="moveDownTextBind" />
                  </div>
                </div>
              </div>

              <div id="design-TableField-pageSize" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="分页条数" tooltip="属性：pageSize" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-select-control">
                    <div class="ve-select-entry">
                      <el-select v-model="activeData.pageSize">
                        <el-option label="10" :value="10" />
                        <el-option label="20" :value="20" />
                        <el-option label="30" :value="30" />
                        <el-option label="50" :value="50" />
                        <el-option label="100" :value="100" />
                      </el-select>
                    </div>
                  </div>
                </div>
              </div>
              <div id="design-TableField-maxRows" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="分页条数" tooltip="属性：maxRows" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-number-control">
                    <el-input-number v-model="activeData.maxRows" :min="0" :max="1000" size="mini" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-actionsColumnWidth" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="操作宽度" tooltip="属性：actionsColumnWidth" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-number-control">
                    <el-input-number v-model="activeData.actionsColumnWidth" :min="0" :max="1000" size="mini" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-enableImport" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="批量导入" tooltip="属性：enableImport" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.enableImport" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-enableExport" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="导出 Excel" tooltip="属性：enableExport" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.enableExport" />
                  </div>
                </div>
              </div>
              <div id="design-TableField-columns" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="配置列宽" tooltip="属性：columns" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div id="design-TableField-useCustomColumnsWidth" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="开启自定义列宽" tooltip="属性：useCustomColumnsWidth" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.useCustomColumnsWidth" />
                      </div>
                    </div>
                  </div>
                  <div class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="vs-list vs-list-thin">
                        <draggable class="ve-sortable vs-list-box" group="SToolbarItemsGroup" :animation="340" :list="activeData.__config__.children">
                          <div v-for="item in activeData.__config__.children" :key="item.__config__.componentId" class="ve-sortable-card">
                            <div class="vs-listitem">
                              <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                                <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                              </div>
                              <div class="vs-listitem-body" style="margin-right: 5px;">
                                <div class="engine-field-body">
                                  <div class="vs-children-wrapper"><span class="vs-children-wrapper-label">输入框</span>
                                    <div class="ve-number-control vs-children-wrapper-control">
                                      <input v-model="item.width" type="number" class="ve-input" placeholder="" style="width: 160px;border: 1px solid #c8c8c8;">
                                    </div>
                                  </div>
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
              <div id="design-TableField-showDeleteConfirm" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="是否开启删除确认" tooltip="属性：showDeleteConfirm" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showDeleteConfirm" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridActionColumn')">
                  <div class="lc-field-title"><span class="lc-title">操作列</span></div>
                  <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                </div>
              </div>
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridToolbar')">
                  <div class="lc-field-title"><span class="lc-title">顶部操作</span></div>
                  <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                </div>
              </div>
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" type="tableField" />
            </div>
          </div>
          <s-grid-action-column
            v-if="activePanel==='GridActionColumn'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridActionColumn')"
          />
          <s-grid-toolbar
            v-if="activePanel==='GridToolbar'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            :is-field="true"
            @close="closeSubPane('GridToolbar')"
          />
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { toggleClass } from "@/utils";
import SGridActionColumn from "./grid/GridActionColumn";
import SGridToolbar from "./grid/GridToolbar";

export default {
  name: "STableFieldProp",
  components: {
    draggable,
    SGridActionColumn,
    SGridToolbar
  },
  props: {
    entity: {
      type: Object,
      default: null
    },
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
    }
  },
  data() {
    return {
      activeTab: 'prop',
      activePanel: 'main'
    }
  },
  methods: {
    clickSubPane(panel) {
      this.activePanel = panel;
    },
    closeSubPane(panel) {
      this.activePanel = 'main';
    },
    behaviorChange(val) {
      this.activeData.disabled = val === 'DISABLED';
      this.activeData.readonly = val === 'READONLY';
      this.activeData.hidden = val === 'HIDDEN';
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
