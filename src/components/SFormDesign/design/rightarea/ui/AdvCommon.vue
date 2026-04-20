<template>
  <div>
    <div v-if="false" class="lc-field lc-block-field">
      <div class="lc-field-head">
        <lc-field-label title="是否渲染" tooltip="属性：isRender" :underline="true" />
      </div>
      <div class="lc-field-body">
        <div class="lc-setter-mixed">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.__config__.isRender" />
          </div>
        </div>
      </div>
    </div>
    <s-loop-data v-if="activeData.__loop__" :form-conf="formConf" :active-data="activeData" />
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";
import { toggleClass } from "@/utils";
import SetAction from "@/components/SFormDesign/design/rightarea/ui/SetAction";
import SLoopData from "@/components/SFormDesign/design/rightarea/ui/LoopData";

export default {
  name: 'SAdvCommon',
  components: { SLoopData, SetAction },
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
  computed: {},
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
