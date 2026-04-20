<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">字段名称</div>
    <div class="lc-field-body">
      <div class="vs-i18n-wrapper">
        <div class="ve-text-control vs-i18n">
          <input v-if="isDisplayField(activeData)" ref="elInput" v-model="activeData.__field__.__path_name__" class="ve-input" :readonly="true">
          <input v-else-if="isFormField(activeData)" ref="elInput" v-model="activeData.__field__.column_name" class="ve-input" :readonly="true">
          <input v-else ref="elInput" v-model="activeData.__vModel__" class="ve-input" :readonly="true">
        </div>
        <div class="vs-i18n-trigger" @click="copyClipboard">
          <div class="ve-icon-button ve-icon-button-default ve-i18n-icon" fill="#fff" data-tip="复制">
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
  name: 'SModelName',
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
  watch: {
    'activeData.__vModel__': {
      handler(val) {
        // console.log(this.activeData, val)
      }
    }
  },
  methods: {
    isFormField(activeData) {
      return activeData.__field__ && activeData.__field__.column_name && true
    },
    isDisplayField(activeData) {
      return activeData.isDisplayed && activeData.__field__.__path_name__ && true
    },
    copyClipboard(event) {
      handleClipboard(this.$refs.elInput.value, event);
    }
  }
}
</script>

