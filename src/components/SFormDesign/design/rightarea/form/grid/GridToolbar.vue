<template>
  <div v-bind="$attrs" class="skeleton-stagebox" style="height: calc(100% - 30px)" v-on="$listeners">
    <div v-if="!toolbarDetailVisible&&!toolbarLinkVisible" class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">顶部操作</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-showToolbar" class="lc-field lc-block-field">
          <div class="lc-field-head">顶部操作条</div>
          <div class="lc-field-body">
            <div id="@design-showToolbar" class="lc-field lc-inline-field">
              <div class="lc-field-head">显示操作条</div>
              <div class="lc-field-body">
                <div class="ve-bool-control">
                  <el-switch v-model="activeData.toolbar.visible" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-showButtonBar" class="lc-field lc-block-field">
          <div class="lc-field-head">按钮设置</div>
          <div class="lc-field-body">
            <div id="@design-showButtonBar" class="lc-field lc-inline-field">
              <div class="lc-field-head">显示按钮</div>
              <div class="lc-field-body">
                <div class="ve-bool-control">
                  <el-switch v-model="activeData.toolbar.showButtons" />
                </div>
              </div>
            </div>
            <template v-if="activeData.toolbar.showButtons===true">
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">外露显示<br>按钮个数</div>
                <div class="lc-field-body">
                  <el-select v-model="activeData.toolbar.showButtonSize">
                    <el-option :value="1" />
                    <el-option :value="2" />
                    <el-option :value="3" />
                    <el-option :value="4" />
                    <el-option :value="5" />
                  </el-select>
                </div>
              </div>
              <div class="lc-field">
                <div class="lc-field-body">
                  <div class="vs-list vs-list-thin">
                    <draggable class="ve-sortable vs-list-box" group="SToolbarItemsGroup" :animation="340" :list="activeData.toolbar.buttonItems">
                      <div v-for="item in activeData.toolbar.buttonItems" :key="item.code" class="ve-sortable-card">
                        <div class="vs-listitem">
                          <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                            <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                          </div>
                          <div class="vs-listitem-body" style="margin-right: 45px;">
                            <div class="engine-field-body">
                              <div class="ve-text-control">
                                <input v-model="item.name" class="ve-input" placeholder="请输入" type="text" :disabled="true">
                              </div>
                            </div>
                          </div>
                          <div class="vs-listitem-actions">
                            <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editItem($event, item)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                            </div>
                            <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeItem($event, item)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </draggable>
                    <div>
                      <div class="vs-list-buttons">
                        <el-button type="primary" style="width: 100%; font-size: 13px;" @click="addButton">添加一项</el-button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
        <GridSearch :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
        <div id="@design-TablePc-showFilterBtn" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="筛选按钮" tooltip="属性：showFilterBtn" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div id="@design-showFilterBtn" class="lc-field lc-inline-field">
              <div class="lc-field-head">显示筛选按钮</div>
              <div class="lc-field-body">
                <div class="ve-bool-control ve-on">
                  <el-switch v-model="activeData.toolbar.showFilterBtn" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--<div id="@design-TablePc-showScenes" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="场景筛选" tooltip="属性：showScenes" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div id="@design-showScenes" class="lc-field lc-inline-field">
              <div class="lc-field-head">显示场景<br>筛选按钮</div>
              <div class="lc-field-body">
                <div class="ve-bool-control ve-on">
                  <el-switch v-model="activeData.toolbar.showScenes" />
                </div>
              </div>
            </div>
          </div>
        </div>-->
      </div>
    </div>
    <CustomButtonModal
      v-if="addCustomVisible && currentButton.events"
      :visible.sync="addCustomVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :active-data="activeData"
      :form-code="entity.form.code"
      :button="currentButton"
      :is-edit="isEditButton"
      :disable-before="true"
      :disable-after="false"
      @change="onAddCustomButton"
    />
    <GridToolbarLink
      v-if="toolbarLinkVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :active-data="activeData"
      :entity="entity"
      :editing-item="linkItem"
      @close="toolbarLinkVisible = false"
    />
    <FormButtonSel
      v-if="btnSelVisible"
      :visible.sync="btnSelVisible"
      :list="activeData.toolbar.buttonItems"
      :form-id="entity.form.id"
      @change="handleChangeBtn"
    />
  </div>
</template>
<script>
import { deepClone } from "@/utils";
import draggable from "vuedraggable";
import GridSearch from "./GridSearch";
import GridToolbarLink from "./GridToolbarLink";
import CustomButtonModal from "../CustomButtonModal";
import FormButtonSel from "@/components/SFormDesign/design/form/FormButtonSel";

export default {
  name: "SGridToolbar",
  components: {
    draggable,
    GridSearch,
    CustomButtonModal,
    FormButtonSel,
    GridToolbarLink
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
      type: Object,
      default: null
    },
    isField: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      editingItem: null,
      linkItem: null,
      btnSelVisible: false,
      toolbarDetailVisible: false,
      toolbarLinkVisible: false,

      addCustomVisible: false,
      currentButton: null,
      isEditButton: false
    }
  },
  mounted() {
    this.activeData.toolbar.searchItems = this.activeData.toolbar.searchItems || []
  },
  methods: {
    handleChangeBtn(list) {
      const buttonItems = this.activeData.toolbar.buttonItems || []
      list.forEach(btn => {
        const find = buttonItems.find(e => e.id === btn.id);
        if (!find) {
          buttonItems.push(btn)
        }
      })
      for (let i = 0; i < buttonItems.length; i++) {
        buttonItems[i] = Object.assign({}, this.getButtonItem(buttonItems[i]))
      }
      this.$set(this.activeData.toolbar, "buttonItems", buttonItems)
    },
    getButtonItem(item) {
      return {
        id: item.id,
        name: item.name,
        code: item.code,
        icon: item.icon,
        type: item.type,
        apl_rtn: item.apl_rtn,
        code_lang: "Javascript",
        isCustom: false,
        form: {
          id: this.entity.form.id,
          code: this.entity.form.code,
          name: this.entity.form.name
        },
        events: (item.events || {
          before: {},
          after: {},
          execute: {},
          jump: {}
        })
      }
    },
    addButton() {
      this.btnSelVisible = true;
    },
    editItem($event, item) {
      this.currentButton = deepClone(item)
      this.currentButton.events = this.currentButton.events || {
        execute: {}
      }
      this.addCustomVisible = true
      this.isEditButton = true
    },
    onAddCustomButton(btn) {
      const find = this.activeData.toolbar.buttonItems.find(e => e.id === btn.id)
      if (find) {
        Object.assign(find, {
          id: btn.id,
          name: btn.name,
          code: btn.code,
          icon: btn.icon,
          type: btn.type,
          apl_rtn: btn.apl_rtn,
          isOcr: btn.isOcr,
          ocrType: btn.ocrType,
          comments: btn.comments,
          hideOnMobile: btn.hideOnMobile,
          hasLoading: btn.hasLoading,
          loading: btn.loading,
          events: btn.events
        })
      }
    },
    removeItem($event, item) {
      const items = this.activeData.toolbar.buttonItems
      const index = items.findIndex(e => item.id === e.id)
      if (index > -1) {
        items.splice(index, 1)
      }
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
<style lang="less">
  .ve-grid-tool-item-popover {
    height: calc(100% - 48px);
    top: 48px;

    .engine-drawer-title {
      font-size: 12px;
      height: 36px;
      line-height: 36px;
      padding: 0 6px;
      box-sizing: border-box;
    }

    .engine-drawer-content-scroll {
      height: calc(100% - 36px);
    }
  }
</style>
