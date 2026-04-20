<template>
  <div class="vs-action" v-bind="$attrs" v-on="$listeners">
    <div v-if="events[name]" class="vs-action-current">
      <div class="vs-action-current-value">自定义SQL</div>
      <div class="vs-action-current-icons">
        <svg-icon icon-class="lt-setting" class-name="ve-svgicon" @click="editAction" />
        <!--<svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="unbindAction" />-->
      </div>
    </div>
    <button v-if="!events[name]" type="button" class="vs-action-button" @click="bindAction">{{ actionTitle }}</button>
    <template v-if="actionProp">
      <SqlCoder
        v-if="actionModalVisible"
        :visible.sync="actionModalVisible"
        :form="form"
        :form-conf="formConf"
        :active-data="activeData"
        :action-prop="actionProp"
        @change="confirmActionProp"
      />
    </template>
  </div>
</template>
<script>
import { deepClone } from "@/utils";
import SqlCoder from "@/components/ui/coder/SqlCoder";

const DEFAULT_SQL = '-- 这里写sql代码，参数请使用”$param_name“表示(以”$”标识符开始)。\nselect * from my_table_name where enabled=true and name=$name;'

export default {
  name: "SqlButton",
  components: {
    SqlCoder
  },
  props: {
    formConf: {
      required: true,
      type: Object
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
  },
  methods: {
    getActionName() {
      return '自定义SQL';
    },
    bindAction() {
      this.actionProp = {
        name: this.name,
        code: DEFAULT_SQL,
        params: null
      }
      this.actionModalVisible = true;
    },
    unbindAction() {
      this.$confirm('您要删除现有的代码？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.sql = this.actionProp = null;
        this.actionModalVisible = false;
      })
    },
    editAction() {
      this.actionProp = deepClone(this.events[this.name]);
      this.actionModalVisible = true;
    },
    confirmActionProp(actionProp) {
      this.$set(this.events, this.name, actionProp)
    }
  }
}
</script>
