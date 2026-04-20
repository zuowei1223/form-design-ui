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
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">
          <span class="engine-field-title">操作</span>
        </div>
        <div class="engine-field-body">
          <el-radio-group v-model="editingItem.option" class="ve-choice-control ve-compact">
            <el-radio-button label="callback" class="ve-option">回调函数</el-radio-button>
            <el-radio-button label="link" class="ve-option">页面跳转</el-radio-button>
          </el-radio-group>
        </div>
        <div class="engine-field-foot" />
      </div>
      <template v-if="editingItem.option==='callback'">
        <div class="engine-setting-field engine-block-field">
          <div class="engine-field-head">
            <span class="engine-field-title">回调函数</span>
          </div>
          <div class="engine-field-body">
            <s-action-button
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="null"
              :form="entity.form"
              title="回调函数"
              action-title="绑定动作"
              name="onActionBarItemClick"
              :events="editingItem.events"
            />
          </div>
          <div class="engine-field-foot" />
        </div>
      </template>
      <template v-if="editingItem.option==='link'">
        <div>
          <div class="engine-setting-field engine-block-field">
            <div class="engine-field-head">
              <span class="engine-field-title">关联页面选择</span>
            </div>
            <div class="engine-field-body">
              <div class="vs-link">
                <div class="ve-field ve-inline-field">
                  <div class="ve-field-head">
                    <span class="ve-field-title">链接类型</span>
                  </div>
                  <div class="ve-field-body">
                    <el-radio-group v-model="editingItem.link.type" class="ve-choice-control ve-compact">
                      <el-radio-button label="page" class="ve-option">page内部页面</el-radio-button>
                      <el-radio-button label="url" class="ve-option">url外部链接</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
                <div v-if="editingItem.link.type==='url'" class="ve-field ve-inline-field">
                  <div class="ve-field-head">
                    <span class="ve-field-title">链接地址</span>
                  </div>
                  <div class="ve-field-body">
                    <div class="ve-text-control">
                      <input v-model="editingItem.link.url" class="ve-input" placeholder="例如: http://swork.cn" type="text">
                    </div>
                  </div>
                </div>
                <div v-if="editingItem.link.type==='page'" class="ve-field ve-inline-field">
                  <div class="ve-field-head">
                    <span class="ve-field-title">选择页面</span>
                  </div>
                  <div class="ve-field-body">
                    <div class="ve-select-control">
                      <div class="ve-select-entry">
                        <el-select v-model="editingItem.link.pageName">
                          <el-option label="请选择" :value="null">请选择</el-option>
                        </el-select>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="ve-field ve-inline-field">
                  <div class="ve-field-head">
                    <span class="ve-field-title">新开页面</span>
                  </div>
                  <div class="ve-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="editingItem.link.isBlank" />
                    </div>
                  </div>
                </div>
                <div class="ve-field ve-block-field">
                  <div class="ve-field-head">
                    <span class="ve-field-title">携带参数</span>
                  </div>
                  <div class="ve-field-body">
                    <div class="vs-list vs-list-thin">
                      <draggable class="ve-sortable vs-list-box" group="SToolbarParamsGroup" :animation="340" :list="editingItem.link.params">
                        <div v-for="item in editingItem.link.params" :key="item.id" class="ve-sortable-card">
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
                      <div class="vs-list-buttons">
                        <button class="vs-code-button" @click="addParam()">添加一项</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
        </div>
        <div class="engine-setting-field engine-block-field">
          <div class="engine-field-head">
            <span class="engine-field-title">关联页面状态</span>
          </div>
          <div class="engine-field-body">
            <div class="ve-select-control" tabindex="1">
              <div class="ve-select-entry">
                <el-select v-model="editingItem.link.pageState">
                  <el-option label="请选择" :value="null">请选择</el-option>
                  <el-option label="新增" value="create">新增</el-option>
                  <el-option label="编辑" value="edit">编辑</el-option>
                  <el-option label="查看" value="view">查看</el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="engine-field-foot" />
        </div>
      </template>
      <div class="engine-setting-field engine-block-field">
        <div class="engine-field-head">
          <span class="engine-field-title">是否禁用</span>
        </div>
        <div class="engine-field-body">
          <s-action-button
            v-if="editingItem.events"
            :drawing-list="drawingList"
            :form-conf="formConf"
            :active-data="null"
            :form="entity.form"
            title="是否禁用"
            action-title="绑定动作"
            name="isActionBarItemDisabled"
            :events="editingItem.events"
          />
        </div>
        <div class="engine-field-foot" />
      </div>
    </div>
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import { toggleClass } from "@/utils";

export default {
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
      type: Object,
      default: null
    },
    editingItem: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      popupList: {}
    }
  },
  methods: {
    addParam() {
      const id = this.nextId();
      this.editingItem.link.params.push({
        id: id,
        key: 'key',
        value: null,
        componentId: 'item-' + id
      });
    },
    removeParam($event, item) {
      $event.stopPropagation();
      const index = this.editingItem.link.params.findIndex(e => e.id === item.id)
      if (index > -1) {
        this.editingItem.link.params.splice(index, 1)
      }
    },
    nextId() {
      let id = 0;
      this.editingItem.link.params.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    },
    closePopup(item) {
      const me = this;
      this.editingItem.link.params.forEach(e => {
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
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
