<template>
  <div
    v-if="!!activeData && isLoaded"
    v-bind="$attrs"
    class="lc-field lc-accordion-field"
    v-on="$listeners"
    @click="toggleClass($event, 'lc-field-is-collapsed')"
  >
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      配置数据源（属性：dataSource）
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">自定义数据源</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.dataSource.isCustom" />
        </div>
      </div>
      <template v-if="!!activeData.dataSource.isCustom">
        <div v-if="isDetail && entity.type==='Edit'">
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">新增数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData"
            title="新增时加载数据"
            action-title="绑定数据源"
            name="creator"
            :events="activeData.dataSource"
          />
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">编辑数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData"
            title="编辑时加载数据"
            action-title="绑定数据源"
            name="editor"
            :events="activeData.dataSource"
          />
        </div>
        <div v-else>
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData"
            title="新增时加载数据"
            action-title="绑定数据源"
            name="view"
            :events="activeData.dataSource"
          />
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SGridDataSource',
  components: {},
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
    isDetail: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      listModal: false,
      addModal: false,
      aplObject: null,
      command: null
    }
  },
  computed: {},
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = true
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
