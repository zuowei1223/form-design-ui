<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="计数器" tooltip="属性：hasLimitHint" />
    </div>
    <div class="lc-field-body">
      <div class="ve-bool-control">
        <el-switch v-model="activeData.hasLimitHint" />
      </div>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'HasLimitHint',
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
