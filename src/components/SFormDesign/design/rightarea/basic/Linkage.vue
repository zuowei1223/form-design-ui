<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <template v-if="activeData.__config__.tagKey==='link'">
                <div id="@design-Link-content" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="内容" tooltip="属性：content" />
                  </div>
                  <div class="lc-field-body">
                    <div class="lc-setter-mixed">
                      <div class="ve-text-control">
                        <input v-model="activeData.content" class="ve-input" placeholder="请输入链接文字" type="text">
                      </div>
                      <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="contentBind" />
                    </div>
                  </div>
                </div>
                <div id="@design-Link-textOverflow" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="单行截断" tooltip="属性：textOverflow" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.textOverflow" />
                    </div>
                  </div>
                </div>
              </template>
              <div id="@design-Link-link" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="链接设置" tooltip="属性：link" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-object lc-block-setter">
                    <div id="@design-Link-type" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="链接类型" tooltip="属性：linkType" />
                      </div>
                      <div class="lc-field-body">
                        <el-radio-group v-model="activeData.linkType" class="ve-choice-control ve-compact">
                          <el-radio-button label="PAGE" class="ve-option">内部页面</el-radio-button>
                          <el-radio-button label="URL" class="ve-option">外部链接</el-radio-button>
                        </el-radio-group>
                        <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="linkTypeBind" />
                      </div>
                    </div>
                    <div v-if="activeData.linkType==='PAGE'" id="@design-Link-page" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <div class="lc-field-title"><span class="lc-title">选择页面</span>
                          <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                            <div>
                              <div>属性：page</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-select-control">
                          <div class="ve-select-entry">
                            <el-select v-model="activeData.page" size="mini">
                              <el-option v-for="item in pageList" :key="item.value" :value="item.value" :label="item.label" />
                            </el-select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-if="activeData.linkType==='URL'" id="@design-Link-url" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="链接地址" tooltip="属性：url" />
                      </div>
                      <div class="lc-field-body">
                        <div class="lc-setter-mixed">
                          <div class="ve-text-control"><input v-model="activeData.url" class="ve-input" type="text"></div>
                          <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="urlBind" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-Link-isBlank" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="新开页面" tooltip="属性：isBlank" />
                      </div>
                      <div class="lc-field-body">
                        <div class="lc-setter-mixed">
                          <div class="ve-bool-control">
                            <el-switch v-model="activeData.isBlank" />
                          </div>
                          <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="isBlankBind" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-Link-params" class="lc-field lc-block-field">
                      <div class="lc-field-head">
                        <lc-field-label title="携带参数" tooltip="属性：params" />
                      </div>
                      <div class="lc-field-body">
                        <div class="lc-setter-mixed">
                          <div class="vs-list vs-list-thin">
                            <draggable class="ve-sortable vs-list-box" group="SLinkageParamsGroup" :animation="340" :list="activeData.params">
                              <div v-for="item in activeData.params" :key="item.id" class="ve-sortable-card">
                                <el-popover
                                  v-model="popupList[item.componentId]"
                                  placement="left-start"
                                  trigger="click"
                                  popper-class="ve-popup ve-align-left ve-visible-normal ve-popup-loopdata"
                                >
                                  <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="popupList[item.componentId]=false">
                                    <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
                                  </div>
                                  <div class="ve-popup-content">
                                    <div class="vs-rule-editor" style="width: 248px;">
                                      <div class="ve-field ve-inline-field">
                                        <div class="ve-field-head">
                                          <span class="ve-field-title"><b class="ve-word">参</b><b class="ve-word">数</b><b class="ve-word">名</b></span>
                                        </div>
                                        <div class="ve-field-body">
                                          <div class="ve-text-control vs-i18n">
                                            <input v-model="item.key" class="ve-input" type="text">
                                          </div>
                                        </div>
                                        <div class="engine-field-foot" />
                                      </div>
                                      <div class="ve-field ve-inline-field">
                                        <div class="ve-field-head">
                                          <span class="ve-field-title"><b class="ve-word">参</b><b class="ve-word">数</b><b class="ve-word">值</b></span>
                                        </div>
                                        <div class="ve-field-body">
                                          <div class="ve-text-control vs-i18n">
                                            <input v-model="item.value" class="ve-input" type="text">
                                          </div>
                                        </div>
                                        <div class="engine-field-foot" />
                                      </div>
                                    </div>
                                  </div>
                                  <div slot="reference" class="vs-listitem" @click="disableClick($event)">
                                    <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" @click="disableClick($event)">
                                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                                    </div>
                                    <div class="vs-listitem-body" style="margin-right: 45px;" @click="disableClick($event)">{{ item.key }}={{ item.value }}</div>
                                    <div class="vs-listitem-actions">
                                      <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="closePopup(item)">
                                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                                      </div>
                                      <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeParam($event, item)">
                                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                                      </div>
                                    </div>
                                  </div>
                                </el-popover>
                              </div>
                            </draggable>
                            <div>
                              <div class="vs-list-buttons">
                                <button class="vs-code-button" @click="addParam">添加一项</button>
                              </div>
                            </div>
                          </div>
                          <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="paramsBind" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="div" />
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
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { toggleClass } from "@/utils";

export default {
  name: 'SLinkageProp',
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
      popupList: {},
      pageList: []
    }
  },
  methods: {
    addParam() {
      const id = this.nextId();
      this.activeData.params.push({
        id: id,
        key: 'key',
        value: null,
        componentId: 'item-' + id
      });
    },
    removeParam($event, item) {
      $event.stopPropagation();
      const index = this.activeData.params.findIndex(e => e.id === item.id);
      this.activeData.params.splice(index, 1);
    },
    nextId() {
      let id = 0;
      this.activeData.params.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    },
    closePopup(item) {
      const me = this;
      this.activeData.params.forEach(e => {
        if (e.componentId !== item.componentId) {
          me.popupList[e.componentId] = false;
        }
      });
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
