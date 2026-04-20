<template>
  <div style="">
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">
        <lc-field-label title="字段显示名称" :underline="false" />
      </div>
      <div class="lc-field-body">
        <div class="ve-text-control">
          <input v-model="activeData.__field__.__path_label__" class="ve-input" placeholder="请输入" type="text" :readonly="true">
        </div>
      </div>
    </div>
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">
        <lc-field-label title="标题" :underline="false" />
      </div>
      <div class="lc-field-body">
        <div class="ve-text-control">
          <input v-model="activeData.__config__.label" class="ve-input" placeholder="请输入" type="text" @change="labelChange">
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";

export default {
  name: 'SFieldLabel',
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
  computed: {},
  methods: {
    labelChange() {
      const val = this.activeData.__config__.label || ''
      this.activeData.title = val
      this.activeData.placeholder = `请输入` + val;
    },
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || '';
      handleClipboard(componentId, event);
    }
  }
}
</script>
