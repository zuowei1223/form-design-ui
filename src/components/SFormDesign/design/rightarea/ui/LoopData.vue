<template>
  <div id="@design-Layout-Loop" ref="loopDataWrapEl" class="lc-field lc-accordion-field">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <lc-field-label title="循环" tooltip="属性：" :underline="true" />
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div id="@design-Layout-__loop__" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="循环数据" tooltip="属性：__loop__" :underline="true" />
        </div>
        <div class="lc-field-body">
          <div class="lc-setter-mixed">
            <el-popover
              placement="left-start"
              trigger="click"
              popper-class="ve-popup ve-align-left ve-visible-normal ve-popup-loopdata"
            >
              <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="triggerPopup()">
                <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
              </div>
              <button slot="reference" ref="elEditButton" :class="['vs-json-button', {'has-loop-data': hasLoopData}]">编辑数据</button>
              <json-popup :value.sync="activeData.__loop__.data" />
            </el-popover>
            <set-action :form-conf="formConf" :value-path="activeData.__loop__" name="dataBind" />
          </div>
        </div>
      </div>
      <div id="@design-Layout-__loop__args_0" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="迭代变量名" tooltip="属性：__loop__.args_0" />
        </div>
        <div class="lc-field-body">
          <div class="ve-text-control">
            <input v-model="activeData.__loop__.args_0" class="ve-input" placeholder="默认为: item" type="text">
          </div>
        </div>
      </div>
      <div id="@design-Layout-__loop__args_1" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="索引变量名" tooltip="属性：__loop__.args_1" />
        </div>
        <div class="lc-field-body">
          <div class="ve-text-control">
            <input v-model="activeData.__loop__.args_1" class="ve-input" placeholder="默认为: index" type="text">
          </div>
        </div>
      </div>
      <div id="@design-Layout-__loop__key" class="lc-field lc-inline-field">
        <div class="lc-field-head">
          <lc-field-label title="循环 Key" tooltip="属性：__loop__.Key" :underline="false" />
        </div>
        <div class="lc-field-body">
          <div class="ve-text-control">
            <input v-model="activeData.__loop__.key" class="ve-input" type="text">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import JsonPopup from "@/components/SFormDesign/formula/JsonPopup";

export default {
  name: "SLoopData",
  components: {
    JsonPopup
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
  computed: {
    hasLoopData() {
      let data = (this.activeData.__loop__ && this.activeData.__loop__.data || "").trim();
      if (data.endsWith("\n")) {
        data = data.substr(0, data.length - 1);
      }
      return !!data;
    }
  },
  methods: {
    triggerPopup() {
      const el = this.$refs.elEditButton;
      el.click();
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
