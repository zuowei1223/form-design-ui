<template>
  <div v-bind="$attrs" v-on="$listeners">
    <el-button type="primary" size="mini" style="width: 100%;" @click="bindAction">绑定SQL</el-button>
    <template v-if="actionProp">
      <SqlCoder
        v-if="actionModalVisible"
        :visible.sync="actionModalVisible"
        :form="entity.form"
        :form-conf="formConf"
        :entity="entity"
        :active-data="null"
        :action-prop="actionProp"
        @change="confirmSql"
      />
    </template>
  </div>
</template>
<script>
import SqlCoder from "@/components/ui/coder/SqlCoder";

const DEFAULT_SQL = '-- 这里写sql代码，参数请使用”$param_name“表示(以”$”标识符开始)。\nselect * from my_table_name where enabled=true and name=$name;'

export default {
  components: {
    SqlCoder
  },
  props: {
    formConf: {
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
      this.actionProp = Object.assign({}, {
        name: 'sql',
        code: DEFAULT_SQL,
        params: null
      }, this.entity.sqlData)
      this.actionModalVisible = true
    },
    confirmSql(actionProp) {
      this.$set(this.entity, 'sqlData', actionProp)
    }
  }
}
</script>
