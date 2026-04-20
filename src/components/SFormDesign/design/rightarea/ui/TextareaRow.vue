<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label :title="title" tooltip="属性：rows" :underline="false" />
    </div>
    <div class="lc-field-body">
      <div class="ve-text-control">
        <input v-model="activeData.__config__.rows" class="ve-input" placeholder="请输入" type="number">
      </div>
    </div>
  </div>
</template>
<script>

export default {
  name: 'STextareaRow',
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
      default: '输入框行数'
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
