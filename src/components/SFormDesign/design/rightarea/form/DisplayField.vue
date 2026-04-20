<template>
  <div v-if="!!activeData" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-model-name :form-conf="formConf" :active-data="activeData" />
              <s-field-label :form-conf="formConf" :active-data="activeData" />
              <s-label-show :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :no-disabled="true" :no-readonly="true" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">是否链接</div>
                <div class="lc-field-body" style="border: none">
                  <el-switch v-model="activeData.__config__.isLink" />
                </div>
              </div>
              <!--<s-field-size :form-conf="formConf" :active-data="activeData"/>-->
              <template v-if="activeData.type==='number'">
                <!--<s-thousand-separator :form-conf="formConf" :active-data="activeData"/>-->
                <s-precision :form-conf="formConf" :active-data="activeData" />
              </template>
              <SDateFormatter v-if="activeData.type==='date'" :form-conf="formConf" :active-data="activeData" :entity="entity" />
              <div class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="输入框前附加内容" />
                </div>
                <s-prepend-text :form-conf="formConf" :active-data="activeData" />
                <div class="lc-field-head">
                  <lc-field-label title="输入框后附加内容" />
                </div>
                <s-append-text :form-conf="formConf" :active-data="activeData" />
              </div>
              <div v-if="activeData.__config__.isLink" class="lc-field-body">
                <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" type="display" />
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import SDateFormatter from "../ui/DateFormatter"

export default {
  name: 'SDisplayField',
  components: {
    SDateFormatter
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
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop'
    }
  },
  watch: {
    'activeData.__config__.componentId': {
      handler(val) {
        this.setFieldState()
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.setFieldState()
  },
  methods: {
    setFieldState() {
      const behavior = this.activeData.behavior === 'HIDDEN' ? 'HIDDEN' : 'NORMAL'
      const hidden = this.activeData.behavior === 'HIDDEN'
      this.$set(this.activeData, 'behavior', behavior)
      this.$set(this.activeData, 'hidden', hidden)
      // if (!this.activeData.link) {
      //   this.activeData = {
      //     isLink: false,
      //     type: null
      //   }
      // }
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
