<template>
  <div id="@design-TablePc-showSearch" class="lc-field lc-block-field">
    <div class="lc-field-head">显示搜索</div>
    <div class="lc-field-body">
      <div id="@design-showSearch" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示搜索</div>
        <div class="lc-field-body">
          <div class="ve-bool-control ve-on">
            <el-switch v-model="activeData.toolbar.showSearch" />
          </div>
        </div>
      </div>
      <div id="@design-searchPlaceholder" class="lc-field lc-inline-field">
        <div class="lc-field-head">搜索占位符</div>
        <div class="lc-field-body">
          <div class="ve-text-control">
            <input v-model="activeData.toolbar.searchPlaceholder" class="ve-input" placeholder="请输入" type="text">
          </div>
        </div>
      </div>
    </div>
    <!-- 快捷搜索 -->
    <SGridQuickSearch :form-conf="formConf" :entity="entity" :form-code="entity.form.code" :active-data="activeData" :drawing-list="drawingList" />
    <!-- 高级搜索 -->
    <SGridSearchForm :form-conf="formConf" :entity="entity" :form-code="entity.form.code" :active-data="activeData" :drawing-list="drawingList" />
    <EmFormField
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :form-code="activeData.__associate_form__.form.code"
      :multiple="true"
      :is-leaf="false"
      :max-level="1"
      @change="handleChangeField"
    />
  </div>
</template>

<script>
import SGridSearchForm from "./GridSearchForm";
import SGridQuickSearch from "./GridQuickSearch";
import EmFormField from "@/views/components/EmFormField";

export default {
  name: "SGridToolbar",
  components: {
    SGridSearchForm,
    SGridQuickSearch,
    EmFormField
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
    }
  },
  data() {
    return {
      fieldVisible: false
    }
  },
  mounted() {
    this.activeData.toolbar.searchItems = this.activeData.toolbar.searchItems || []
  },
  methods: {
    handleChangeField(list) {
      // 将选择的字段加到Grid Column
      const searchItems = this.activeData.toolbar.searchItems
      list.forEach(field => {
        const index = searchItems.findIndex(item => item.id === field.id)
        if (index === -1) {
          const item = Object.assign({}, field)
          searchItems.push(item)
        }
      })
    },
    removeSearchItem($event, item) {
      const items = this.activeData.toolbar.searchItems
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
