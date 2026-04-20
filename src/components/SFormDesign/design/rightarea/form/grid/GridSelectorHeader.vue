<template>
  <div v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      顶部操作栏
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示顶部操作栏</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.visible" />
        </div>
      </div>
      <template v-if="activeData.toolbar.visible===true">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示按钮</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.toolbar.showButtons" />
          </div>
        </div>
        <template v-if="activeData.toolbar.showButtons===true">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">按钮样式</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.toolbar.buttonStyle" class="ve-choice-control ve-compact">
                <el-radio-button label="icon" class="ve-option">图标</el-radio-button>
                <el-radio-button label="text" class="ve-option">文字</el-radio-button>
                <!--<el-radio-button label="icon-text">图标+文字</el-radio-button>-->
              </el-radio-group>
            </div>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SGridSelectorHeaderProp',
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
      addButtonVisible: false,
      addCustomVisible: false,
      currentButton: null,
      isEditButton: false
    }
  },
  computed: {
    form() {
      return this.activeData.__associate_form__ && this.activeData.__associate_form__.form
    },
    formCode() {
      return this.form && this.form.code
    }
  },
  mounted() {
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
