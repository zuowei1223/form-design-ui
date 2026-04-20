<template>
  <div v-if="!!activeData" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">标题</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">显示标题<br></div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.headerConf.showHeader" size="mini" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">标题内容<br></div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.headerConf.title" size="mini" placeholder="首页" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">欢迎词<br></div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.headerConf.welcome" size="mini" placeholder="欢迎您" />
                    </div>
                  </div>
                </div>
              </div>
              <!--<div class="lc-field lc-accordion-field">
                <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">外边距<br></div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.margin" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">内边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.padding" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                </div>
              </div>-->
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

export default {
  name: 'SDisplayField',
  components: {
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
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
