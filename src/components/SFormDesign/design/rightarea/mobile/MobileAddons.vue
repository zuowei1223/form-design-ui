<template>
  <div v-if="!!activeData" id="design-PageSection-Prop" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <template v-if="!selectIconPanel">
        <el-tab-pane label="属性" name="prop">
          <el-scrollbar style="height: 100%; padding-bottom: 20px;">
            <div class="lc-settings-pane">
              <div class="lc-settings-content">
                <s-component-id :form-conf="formConf" :active-data="activeData" />
              </div>
            </div>
          </el-scrollbar>
        </el-tab-pane>
      </template>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SMobileAddons',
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
    }
  },
  data() {
    return {
      activeTab: 'prop',
      selectIconPanel: false
    }
  },
  watch: {
    'activeData.iconName': {
      handler(val) {
        console.log(val);
      }
    }
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
