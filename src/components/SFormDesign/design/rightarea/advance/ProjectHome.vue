<template>
  <div v-if="isLoaded" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane" style="padding-bottom: 20px;">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-project-menu
                v-if="entity.terminal === 'web'"
                :form-conf="formConf"
                :active-data="activeData"
                :drawing-list="drawingList"
                :entity="entity"
                title="项目菜单配置"
              />
              <s-mobile-project-menu
                v-else
                :form-conf="formConf"
                :active-data="activeData"
                :drawing-list="drawingList"
                :entity="entity"
                title="项目菜单配置"
              />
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
import SProjectMenu from './ProjectMenu'
import SMobileProjectMenu from './MobileProjectMenu'

export default {
  name: 'SProjectHomeProp',
  components: {
    SProjectMenu,
    SMobileProjectMenu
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
      isLoaded: false,
      activeTab: 'prop',
      currentMenuGroup: null,
      menuModalVisible: false
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      /* const vm = this
      const aside = vm.activeData.aside
      if (!vm.activeData.app) {
        const app = {
          visible: true,
          showSearch: true,
          width: '',
          items: []
        }
        app.items = deepClone(aside.items)
        vm.$set(vm.activeData, 'app', app)
      }*/
      this.isLoaded = true
    }
  }
}
</script>
