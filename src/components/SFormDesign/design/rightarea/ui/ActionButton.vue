<template>
  <div class="vs-action" v-bind="$attrs" v-on="$listeners">
    <div v-if="events[name]" class="vs-action-current">
      <div class="vs-action-current-value">{{ getActionName() }}</div>
      <div class="vs-action-current-icons">
        <svg-icon icon-class="lt-setting" class-name="ve-svgicon" @click="editAction" />
        <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="unbindAction" />
      </div>
    </div>
    <button v-if="!events[name]" type="button" class="vs-action-button" @click="bindAction">{{ actionTitle }}</button>
    <JsFunction
      v-if="actionModalVisible"
      :visible.sync="actionModalVisible"
      :form="form"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :active-data="activeData"
      :action-prop="actionProp"
      @change="confirmActionProp"
    />
  </div>
</template>
<script>
import { deepClone } from "@/utils";
import { createNewAction } from "@/components/SFormDesign/config/PageAction";
import JsFunction from "@/components/ui/coder/JsFunction";

export default {
  name: "SActionButton",
  components: {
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
    form: {
      type: Object,
      default: null
    },
    activeData: {
      type: Object,
      default: null
    },
    name: {
      required: true,
      type: String
    },
    events: {
      required: true,
      type: Object
    },
    actionTitle: {
      type: String,
      default: "绑定动作"
    },
    title: {
      type: String,
      default: "动作代码"
    }
  },
  data() {
    return {
      actionProp: null,
      actionModalVisible: false
    }
  },
  mounted() {
    // const vm = this
    // console.log(vm.events, vm.name, vm.events.name)
  },
  methods: {
    getActionName() {
      const actionProp = this.events[this.name]
      if (actionProp.actionScope === 'page' && actionProp.actionName !== 'addNewAction') {
        return actionProp.actionName;
      }
      return '自定义动作';
    },
    bindAction() {
      this.actionProp = createNewAction(this.name);
      this.actionProp.code = `console.log('${this.name}');\n`
      this.actionModalVisible = true;
    },
    unbindAction() {
      this.actionProp = null;
      this.$set(this.events, this.name, this.actionProp)
      this.actionModalVisible = false;
    },
    editAction() {
      this.actionProp = deepClone(this.events[this.name]);
      this.actionModalVisible = true;
    },
    confirmActionProp(actionProp) {
      this.actionProp = actionProp
      this.$set(this.events, this.name, actionProp)
    }
  }
}
</script>
