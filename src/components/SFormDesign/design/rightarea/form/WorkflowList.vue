<template>
  <div v-if="!!activeData" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" /><div class="lc-field lc-accordion-field">
                <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">外边距<br></div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.margin" size="mini" placeholder="12px 5px 5px 5px" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">内边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.padding" size="mini" placeholder="12px 5px 5px 5px" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SWorkflowList',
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
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop'
    }
  },
  mounted() {
    this.activeData.margin === undefined ? this.activeData.margin = '0' : null
    this.activeData.padding === undefined ? this.activeData.padding = '5px' : null
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
