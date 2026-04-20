<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label :title="title" />
    </div>
    <div class="lc-field-body">
      <div class="ve-text-control">
        <input v-model="activeData.__slot__.prepend" class="ve-input" placeholder="请输入" type="text">
      </div>
    </div>
  </div>
</template>
<script>

export default {
  name: 'SPrependText',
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
      default: '前缀文本'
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
