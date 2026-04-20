<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-block-field">
                <div class="lc-field-head">标签项</div>
                <div class="lc-field-body">
                  <div class="vs-list vs-list-thin">
                    <draggable class="ve-sortable vs-list-box" group="STabsLayoutItemGroup" :animation="340" :list="activeData.__config__.children">
                      <div v-for="item in activeData.__config__.children" :key="item.__config__.componentId" class="ve-sortable-card">
                        <div class="vs-listitem">
                          <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                            <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                          </div>
                          <div
                            class="ve-icon-button ve-icon-button-default vs-action-check"
                            :class="{'vs-checked active': item.__config__.componentId === activeData.__config__.activeItem}"
                            @click="selectActiveItem(activeData, item)"
                          >
                            <svg-icon class-name="ve-svgicon" icon-class="vs-action-radio" />
                          </div>
                          <div class="vs-listitem-body ve-text-control" style="margin-right: 45px;">
                            <input v-model="item.__config__.label" class="ve-input" placeholder="选项卡" type="text" value="5px">
                          </div>
                          <div class="vs-listitem-actions">
                            <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editTabsLayoutItem(item)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                            </div>
                            <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="delTabsLayoutItem(item)">
                              <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </draggable>
                    <div>
                      <div class="vs-list-buttons">
                        <button class="vs-code-button" @click="addTabItem">添加一项</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="形态" tooltip="属性：shape" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.shape" class="ve-choice-control ve-compact">
                    <el-radio-button v-for="item in tabsShapeStyles" :key="item.value" :label="item.value" class="ve-option">{{ item.label }}</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="尺寸" tooltip="属性：size" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.size" class="ve-choice-control ve-compact">
                    <el-radio-button label="mini" class="ve-option">小号尺寸</el-radio-button>
                    <el-radio-button label="medium" class="ve-option">正常尺寸</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">外边距
                      <br>
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">内边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.style.padding" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                  <div id="@design-TabsLayout-contentPadding" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="内容边距" tooltip="属性：contentPadding" />
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.style.contentPadding" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="选项卡过多时的滑动模式" tooltip="属性：excessMode" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.excessMode" class="ve-choice-control ve-compact">
                    <el-radio-button label="slide" class="ve-option">滑动</el-radio-button>
                    <el-radio-button label="dropdown" class="ve-option">下拉</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="高级" tooltip="属性：" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="关闭选项卡" tooltip="属性：closable" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.closable" />
                      </div>
                    </div>
                  </div>
                  <!--<div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="切换销毁" tooltip="属性：unmountInactiveTabs" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.unmountInactiveTabs" />
                      </div>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="开启徽标" tooltip="属性：needBadge" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.needBadge" />
                      </div>
                    </div>
                  </div>-->
                  <!--<div id="@design-TabsLayout-tabRender" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="关闭选项卡" tooltip="属性：tabRender" />
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <button type="button" class="vs-action-button" @click="tabRenderClick">绑定动作</button>
                      </div>
                    </div>
                  </div>
                  <div id="@design-TabsLayout-extraRender" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="渲染导航栏附加内容" tooltip="属性：extraRender" />
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <button type="button" class="vs-action-button" @click="extraRenderClick">绑定动作</button>
                      </div>
                    </div>
                  </div>
                  <div id="@design-TabsLayout-events" class="lc-field lc-block-field">
                    <div class="lc-field-head">动作设置</div>
                    <div class="lc-field-body">
                      <div class="ve-event-setter">
                        <div class="ve-event-add-action">
                          <button type="button" class="vs-code-button" @click="eventsClick">新建动作</button>
                        </div>
                      </div>
                    </div>
                  </div>-->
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
    <TabPaneEditor v-if="editModalVisible" :visible.sync="editModalVisible" :form-conf="formConf" :active-data="editItem" />
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import { TabsShapeStyles, createTabsLayoutItem } from "@/components/SFormDesign/config/layout/TabsLayout";
import { toggleClass } from "@/utils";
import TabPaneEditor from "./TabPaneEditor"

export default {
  name: 'STabsLayoutProp',
  components: {
    draggable,
    TabPaneEditor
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
      tabsShapeStyles: TabsShapeStyles,

      editItem: null,
      editModalVisible: false
    }
  },
  methods: {
    selectActiveItem(activeData, item) {
      item = item || activeData.__config__.children[0];
      activeData.__config__.activeItem = item.__config__.componentId;
    },
    addTabItem() {
      this.activeData.__config__.children.push(createTabsLayoutItem(this.formConf));
    },
    editTabsLayoutItem(item) {
      this.editItem = item
      this.editModalVisible = true
    },
    delTabsLayoutItem(item) {
      this.$confirm('确定删除该组件？删除后已填写的数据无法展示', '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        const list = this.activeData.__config__.children;
        if (list && list.length > 1) {
          const index = list.findIndex(e => e.__config__.componentId === item.__config__.componentId);
          if (index > -1) {
            list.splice(index, 1)
            this.$nextTick(() => {
              this.selectActiveItem(this.activeData, list[0]);
            });
          }
        } else {
          this.$message.error('至少需要保留一个选项页签。');
        }
      }).catch(() => {
      });
    },
    tabRenderClick() {
    },
    extraRenderClick() {
    },
    eventsClick() {
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
</style>
