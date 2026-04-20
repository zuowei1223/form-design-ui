<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="标题宽度" tooltip="属性：labelWidth" />
    </div>
    <div class="lc-field-body">
      <div class="ve-text-control vs-i18n">
        <el-input-number v-model="activeData.__config__.labelWidth" class="ve-input" :readonly="true" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SLabelWidth',
  components: {},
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
  methods: {}
}
</script>
