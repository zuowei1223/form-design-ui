<template>
  <div v-if="!!activeData" id="design-PageSection-Prop" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">菜单设置</div>
                <div class="lc-field-body">
                  <div id="@design-MobileMenu-showHeader" class="lc-field lc-inline-field">
                    <div class="lc-field-head">是否显示标题</div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.showHeader" />
                      </div>
                    </div>
                  </div>
                  <div id="@design-MobileMenu-header" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">标题内容</div>
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.header" size="mini" />
                    </div>
                  </div>
                </div>
              </div>
              <div id="@mobile-menu-title" class="lc-field lc-accordion-field">
                <div class="lc-field-head">
                  菜单项
                  <el-button type="text" size="mini" @click="handleSetMenus">编辑菜单项</el-button>
                </div>
                <div class="lc-field-body">
                  <div class="vs-list">
                    <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.__config__.children">
                      <div v-for="menu in activeData.__config__.children" :key="menu.__config__.componentId" class="ve-sortable-card">
                        <div class="vs-listitem">
                          <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                            <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                          </div>
                          <div class="vs-listitem-body" style="margin-right: 25px;">
                            <ul class="vs-list-title">
                              <li class="vs-text-control" style="width: 100%;">
                                <div class="engine-field-body">
                                  <div class="ve-text-control">
                                    <input
                                      v-model="menu.title"
                                      class="ve-input"
                                      placeholder="请输入"
                                      type="text"
                                    >
                                  </div>
                                </div>
                                <div class="engine-field-foot" />
                              </li>
                            </ul>
                          </div>
                          <div class="vs-listitem-actions">
                            <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeMenuItem(menu)">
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
    </el-tabs>
    <SelectMobileForm v-if="isShowForm" :visible.sync="isShowForm" :form-conf="formConf" @change="handleAddMenu" />
  </div>
</template>
<script>
import draggable from 'vuedraggable';
import { toggleClass } from '@/utils';
import SelectMobileForm from "./SelectMobileForm";
import { createMobileMenuItem } from "@/components/SFormDesign/config/mobile/MenuLayout";

export default {
  name: 'SMobileMenu',
  components: {
    draggable,
    SelectMobileForm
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
    }
  },
  data() {
    return {
      activeTab: 'prop',
      isShowForm: false
    }
  },
  methods: {
    handleSetMenus() {
      this.isShowForm = true
    },
    removeMenuItem(menu) {
      const children = this.activeData.__config__.children
      const index = children.findIndex(e => e.__associate_form__.id === menu.__associate_form__.id)
      if (index > -1) {
        children.splice(index, 1)
      }
    },
    handleAddMenu(selection) {
      const children = this.activeData.__config__.children
      selection.forEach(form => {
        const index = children.findIndex(item => item.__associate_form__.id === form.id)
        if (index === -1) {
          const item = createMobileMenuItem(form, this.formConf)
          children.push(item)
        }
      })
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
