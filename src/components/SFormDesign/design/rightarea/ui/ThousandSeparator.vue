<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label :title="title" tooltip="属性：thousandSeparator" />
    </div>
    <div class="lc-field-body">
      <div class="ve-bool-control">
        <el-switch v-model="activeData.thousandSeparator" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SThousandSeparator',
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
    },
    title: {
      type: String,
      default: '千位分割'
    }
  },
  data() {
    return {}
  },
  computed: {
  },
  methods: {
  }
}
</script>
