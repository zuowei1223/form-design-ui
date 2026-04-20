<template>
  <div id="@design-componentId" class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="唯一标识" tooltip="属性：componentId" />
    </div>
    <div class="lc-field-body">
      <div class="vs-i18n-wrapper">
        <div class="ve-text-control vs-i18n">
          <input v-model="activeData.__config__.componentId" class="ve-input" :readonly="true">
        </div>
        <div class="vs-i18n-trigger" @click="copyClipboard">
          <div class="ve-icon-button ve-icon-button-default ve-i18n-icon" data-tip="复制">
            <svg-icon icon-class="action-copy" class-name="ve-svgicon" />
          </div>
        </div>
        <div class="vs-micro-text-egg" />
      </div>
    </div>
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";

export default {
  name: 'SComponentId',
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
    }
  }
}
</script>

