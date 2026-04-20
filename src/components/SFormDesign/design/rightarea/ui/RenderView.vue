<template>
  <div id="@design-NumberField-renderView" class="lc-field lc-block-field">
    <div class="lc-field-head">
      <lc-field-label title="定制渲染只读态" tooltip="属性：renderView" />
    </div>
    <div class="lc-field-body">
      <div class="vs-action">
        <button type="button" class="vs-action-button">绑定动作</button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SRenderView',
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
