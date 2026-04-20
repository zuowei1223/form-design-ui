<template>
  <div v-if="!!activeData" id="design-PageSection-Prop" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">移动端功能设置</div>
                <div class="lc-field-body">
                  <div id="@design-MobileMenuItem-icon" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">图标</div>
                    </div>
                    <div class="lc-field-body menu-icon-button" @click="showIconPanel">
                      <el-image :src="'/static/app/img/3x/' + iconName + '@3x.png'" fit="contain" style="width: 48px; height: 48px;" />
                    </div>
                  </div>
                  <div id="@design-MobileMenuItem-title" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">表单/报表</div>
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.__associate_form__.name" size="mini" :disabled="true" />
                    </div>
                  </div>
                  <div id="@design-MobileMenuItem-header" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">显示菜单</div>
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.title" size="mini" />
                    </div>
                  </div>
                  <div id="@design-MobileMenuItem-onClick" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">点击跳转</div>
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.target" class="ve-choice-control ve-compact">
                        <el-radio-button label="list" class="ve-option">列表页面</el-radio-button>
                        <el-radio-button label="add" class="ve-option">新增页面</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">高级设置</div>
                <div class="lc-field-body">
                  <div id="@design-MobileMenuItem-RouterParams" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-head">路由参数</div>
                    </div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.routerParams" size="mini" placeholder="路由参数，格式：code=dev&name=java" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
    <AppIconPicker
      v-if="iconPickerVisible"
      :visible.sync="iconPickerVisible"
      :icon="activeData.icon"
      @change="changeIconName"
    />
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import AppIconPicker from "@/views/components/AppIconPicker";

export default {
  name: 'SMobileMenuItem',
  components: {
    AppIconPicker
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
      iconPickerVisible: false
    }
  },
  computed: {
    iconName() {
      return this.activeData.icon && this.activeData.icon !== 'el-icon-folder' ? this.activeData.icon : 'icon-wenjianjia'
    }
  },
  methods: {
    showIconPanel() {
      this.iconPickerVisible = true;
    },
    changeIconName(iconName) {
      this.$set(this.activeData, 'icon', iconName);
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>

<style lang="scss">
  .menu-icon-button {
    justify-content: flex-start;
    cursor: pointer;

    i {
      font-size: 22px;
      padding-right: 20px;
    }
  }
</style>
