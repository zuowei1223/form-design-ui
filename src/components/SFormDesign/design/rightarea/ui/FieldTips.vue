<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="描述信息" tooltip="属性：tips" />
    </div>
    <div class="lc-field-body">
      <div class="lc-setter-mixed">
        <div class="vs-editor">
          <button class="vs-editor-button">编辑描述</button>
        </div>
        <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.__config__" name="tipsBind" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SFieldTips',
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
  }
}
</script>
