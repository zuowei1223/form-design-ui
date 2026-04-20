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
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">表格大小<br></div>
                  <div class="lc-field-body">
                    <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">表头<br></div>
                  <div class="lc-field-body">
                    <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">表体<br></div>
                  <div class="lc-field-body">
                    <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">表尾<br></div>
                  <div class="lc-field-body">
                    <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                  </div>
                </div>
                <div class="lc-field lc-accordion-field">
                  <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                  <div class="lc-field-body">
                    <div class="lc-field lc-inline-field">
                      <div class="lc-field-head">外边距<br></div>
                      <div class="lc-field-body">
                        <el-input v-model="activeData.style.margin" size="mini" placeholder="5px 5px 5px 5px" />
                      </div>
                    </div>
                    <div class="lc-field lc-inline-field">
                      <div class="lc-field-head">内边距</div>
                      <div class="lc-field-body">
                        <el-input v-model="activeData.style.padding" size="mini" placeholder="5px 5px 5px 5px" />
                      </div>
                    </div>
                  </div>
                </div>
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
  name: 'STableLayoutProp',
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
    changeLabel() {
      this.activeData.title = this.activeData.__config__.label;
    },
    chooseIcon() {
      this.activeTab = 'selectIconPanel';
      this.selectIconPanel = true;
    },
    changeIconName(icon) {
      this.$set(this.activeData, 'iconName', icon);
    },
    hideIconPanel() {
      this.activeTab = 'prop';
      this.selectIconPanel = false;
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
