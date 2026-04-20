<template>
  <div style="margin: 12px 0;">
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">自动布局</div>
      <div class="lc-field-body" style="border: none">
        <el-switch v-model="activeData.__config__.flex" />
      </div>
    </div>
    <div v-if="activeData.__config__.flex!==true" class="lc-field lc-inline-field">
      <div class="lc-field-head">跨列</div>
      <div class="lc-field-body" style="border: none">
        <div class="lc-setter-mixed">
          <el-slider v-model="activeData.__config__.span" size="mini" :max="24" :min="1" :marks="{8: '1/3', 12: '50%', 24: '100%'}" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SFieldSpan',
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
