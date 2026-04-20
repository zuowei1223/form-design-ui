<template>
  <div
    v-if="isAssociation && isLoaded"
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
          <el-switch v-model="activeData.__config__.dataSource.isCustom" />
        </div>
      </div>
      <template v-if="!!activeData.__config__.dataSource.isCustom">
        <s-action-button
          :form-conf="formConf"
          :drawing-list="drawingList"
          :form="entity.form"
          :active-data="activeData"
          title="加载数据"
          action-title="绑定数据源"
          name="list"
          :events="activeData.__config__.dataSource"
        />
      </template>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SelectDataSource',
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
  computed: {
    isAssociation() {
      const field = this.activeData.__field__
      const formId = field.associatedFormId || field.associatedForm && field.associatedForm.id || ''
      return formId && typeof formId === 'string'
    }
  },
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
