<template>
  <div class="lc-field lc-accordion-field">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      动作设置
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="ve-event-setter">
        <template v-for="group in activeData.events">
          <div v-if="group.items.length > 0" :key="group.name" class="ve-field ve-block-field">
            <div class="ve-field-head">
              <span class="ve-field-title" :title="group.description">{{ group.description }}</span>
            </div>
            <div class="ve-field-body">
              <div class="ve-sortable">
                <draggable class="ve-sortable-card" :group="'SEventGroup' + group.name" :animation="340" :list="group.items">
                  <div v-for="item in group.items" :key="item.id" class="vs-event-item">
                    <div class="vs-event-item-operation">
                      <div class="vs-event-item-title">
                        <div draggable="true" class="ve-icon-button ve-icon-button-default vs-event-handler">
                          <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                        </div>
                        <div class="vs-event-item-text">{{ getActionName(item) }}</div>
                      </div>
                      <div>
                        <div title="编辑" class="ve-icon-button ve-icon-button-default">
                          <svg-icon icon-class="lt-setting" class-name="ve-svgicon" @click="editAction(group, item)" />
                        </div>
                        <div title="删除" class="ve-icon-button ve-icon-button-default">
                          <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="unbindAction(item)" />
                        </div>
                      </div>
                    </div>
                  </div>
                </draggable>
              </div>
            </div>
          </div>
        </template>
        <div class="ve-event-add-action">
          <el-popover
            v-model="popupVisible"
            placement="top"
            trigger="click"
            :visible-arrow="true"
            popper-class="ve-popup vs-event-type-popup ve-align-top ve-visible-normal"
          >
            <div class="ve-popup-content">
              <ul class="vs-event-list">
                <li v-for="(item, index) in commandList" :key="index" @click="handleEventsCommand(item)">{{ item.description }}</li>
              </ul>
            </div>
            <button slot="reference" ref="commandButton" type="button" class="vs-code-button">新建动作</button>
          </el-popover>
        </div>
      </div>
    </div>
    <template v-if="actionProp">
      <JsFunction
        v-if="actionModalVisible"
        :visible.sync="actionModalVisible"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :form="entity.form"
        :action-prop="actionProp"
        :title="actionModalTitle"
        @change="onChangeCode"
      />
    </template>
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone } from "@/utils";
import { toggleClass } from "@/utils";
import { InputEventList, getInputActionGroup, createNewInputAction } from "@/components/SFormDesign/config/InputAction";
import JsFunction from "@/components/ui/coder/JsFunction";

export default {
  name: "SComponentEvents",
  components: {
    draggable,
    JsFunction
  },
  props: {
    formConf: {
      type: Object,
      default: () => {}
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    activeData: {
      required: true,
      type: Object
    },
    type: {
      type: String,
      default: 'input'
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      actionProp: null,
      popupVisible: false,
      actionModalTitle: '编辑JS代码',
      actionModalVisible: false
    }
  },
  computed: {
    commandList() {
      const eventList = deepClone(InputEventList);
      return eventList.filter(item => item.type.indexOf(this.type) > -1 && item.enabled === true);
    }
  },
  methods: {
    handleEventsCommand(command) {
      /*
      switch (command.name) {
        case "onChange":
          // onChange 值发生变化
          break;
        case "onFocus":
          break;
        case "onBlur":
          break;
        case "onKeyDown":
          break;
        case "onPressEnter":
          break;
        case "onScanCodeSuccess":
          break;
        case "onScanCodeError":
          break;
      }
      */
      const actionProp = this.activeData.events[command.name] || getInputActionGroup(command.name);
      this.activeData.events[command.name] = actionProp
      if (actionProp.items[0]) {
        this.actionProp = actionProp.items[0]
        this.editAction(actionProp, this.actionProp)
      } else {
        this.actionProp = createNewInputAction(command.name, actionProp.description);
      }
      this.popupVisible = false;
      this.actionModalTitle = actionProp.description;
      this.actionModalVisible = true;
    },
    editAction(group, actionProp) {
      const events = this.activeData.events[actionProp.actionType];
      const item = events.items.find(item => item.id === actionProp.id);
      if (item && item.id === actionProp.id) {
        this.actionProp = deepClone(item);
        this.actionModalTitle = group.description;
        this.actionModalVisible = true;
      }
    },
    onChangeCode(actionProp) {
      const evt = this.activeData.events[actionProp.actionType];
      const index = evt.items.findIndex(item => item.id === actionProp.id);
      if (index > -1) {
        evt.items.splice(index, 1, actionProp);
      } else {
        actionProp.id = this.nextEventId(evt.items);
        evt.items.push(actionProp);
      }
    },
    unbindAction(actionProp) {
      const events = this.activeData.events[actionProp.actionType]
      const index = events.items.findIndex(item => item.id === actionProp.id)
      if (index > -1) {
        events.items.splice(index, 1)
        this.actionProp = null
        this.actionModalVisible = false
        this.$refs.commandButton.click()
      }
    },
    nextEventId(items) {
      let id = 0;
      items.forEach(e => {
        id = e.id > id ? e.id : id;
      });
      return ++id;
    },
    getActionName(actionProp) {
      if (actionProp.actionScope === 'page' && actionProp.actionName !== 'addNewAction') {
        return actionProp.actionName;
      }
      return '自定义动作';
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
  .vs-event-type-popup {
    .vs-event-list {
      li {
        height: 28px;
        line-height: 28px;
        padding: 0 12px;
        cursor: pointer;
        position: relative;

        &:hover {
          background: rgba(31, 56, 88, .04);
        }
      }
    }
  }

  @media screen and (max-width: 1366px) {
    .vs-event-type-popup {
      .ve-popup-content {
        min-width: 271px;
      }
    }
  }

  @media screen and (min-width: 1367px) {
    .vs-event-type-popup {
      .ve-popup-content {
        min-width: 371px;
      }
    }
  }

  .vs-event-item-operation {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 0;

    .ve-icon-button.ve-icon-button-default {
      max-height: 100%;
      overflow: hidden;
      opacity: .6;

      .ve-svgicon {
        margin: 3px;
      }
    }

    .vs-event-item-title {
      display: flex;
      align-items: center;
      max-width: calc(100% - 70px);

      .vs-event-item-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }

  .ve-event-setter {
    .ve-field-head {
      .ve-field-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
</style>
