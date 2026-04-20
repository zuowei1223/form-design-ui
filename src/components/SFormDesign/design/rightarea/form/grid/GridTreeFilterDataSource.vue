<template>
  <div
    v-if="!!activeData[propName] && isLoaded"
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
          <el-switch v-model="activeData[propName].dataSource.isCustom" />
        </div>
      </div>
      <template v-if="!!activeData[propName].dataSource.isCustom">
        <div v-if="isDetail && entity.type==='Edit'">
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">新增数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData[propName]"
            title="新增时加载数据"
            action-title="绑定数据源"
            name="creator"
            :events="activeData[propName].dataSource"
          />
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">编辑数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData[propName]"
            title="编辑时加载数据"
            action-title="绑定数据源"
            name="editor"
            :events="activeData[propName].dataSource"
          />
        </div>
        <div v-else>
          <div class="lc-field-head" style="height: 32px; line-height: 32px;">数据源</div>
          <s-action-button
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :active-data="activeData[propName]"
            title="新增时加载数据"
            action-title="绑定数据源"
            name="view"
            :events="activeData[propName].dataSource"
          />
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import SActionButton from "@/components/SFormDesign/design/rightarea/ui/ActionButton.vue";
import { defaultDataSource } from "@/components/SFormDesign/config/form/Select";

export default {
  name: 'GridTreeFilterDataSource',
  components: {
    SActionButton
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
    propName: {
      required: true,
      type: String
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
      if (!this.activeData[this.propName].dataSource) {
        this.$set(this.activeData[this.propName], 'dataSource', {
          ...defaultDataSource
        })
      }
      this.isLoaded = true
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
