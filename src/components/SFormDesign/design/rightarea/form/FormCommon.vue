<template>
  <div>
    <s-component-id :form-conf="formConf" :active-data="activeData" />
    <div class="lc-field lc-block-field">
      <div class="lc-field-head">
        <lc-field-label title="是否渲染" tooltip="属性：___condition___" :underline="true" />
      </div>
      <div class="lc-field-body">
        <div class="lc-setter-mixed">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.__config__.hidden" />
          </div>
          <set-action />
        </div>
      </div>
    </div>
    <div class="lc-field lc-accordion-field">
      <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
        <lc-field-label title="循环" tooltip="属性：" />
        <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
      </div>
      <div class="lc-field-body">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="循环数据" tooltip="属性：___loop___" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <button class="vs-json-button">编辑数据</button>
              <set-action />
            </div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="迭代变量名" tooltip="属性：___loopArgs___.0" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="ve-text-control"><input class="ve-input" placeholder="默认为: item" type="text" value=""></div>
          </div>
        </div>
        <div id="@design-TextField-___loopArgs___.1" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="索引变量名" tooltip="属性：___loopArgs___.1" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="ve-text-control"><input class="ve-input" placeholder="默认为: index" type="text" value=""></div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="循环 Key" tooltip="属性：key" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-text-control"><input class="ve-input" type="text" value=""></div>
              <set-action />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";
import { toggleClass } from "@/utils";

export default {
  name: 'FormCommon',
  components: {
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {}
  },
  computed: {
  },
  methods: {
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || '';
      handleClipboard(componentId, event);
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
