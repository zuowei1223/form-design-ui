<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="自动去除<br/>头尾空字符" tooltip="属性：hasTrim" />
    </div>
    <div class="lc-field-body">
      <div class="ve-bool-control">
        <el-switch v-model="activeData.hasTrim" />
      </div>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'HasTrim',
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
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
