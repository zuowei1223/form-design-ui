<template>
  <div class="ve-popup-content">
    <div class="ve-stage-box vs-list-stagebox">
      <div class="ve-stage">
        <div class="ve-stage-content">
          <div>
            <div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">
                  <a class="engine-field-title" target="_blank" rel="noopener noreferrer" title="属性：name">
                    <b class="engine-word">参</b><b class="engine-word">数</b><b class="engine-word">名</b>
                  </a>
                </div>
                <div class="engine-field-body">
                  <div class="ve-text-control">
                    <input v-model="param.name" class="ve-input" type="text">
                  </div>
                </div>
                <div class="engine-field-foot">
                  <div class="engine-field-variable-wrapper" />
                </div>
              </div>
            </div>
            <div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">
                  <a class="engine-field-title" target="_blank" rel="noopener noreferrer" title="属性：value">
                    <b class="engine-word">参</b><b class="engine-word">数</b><b class="engine-word">值</b>
                  </a>
                </div>
                <div class="engine-field-body">
                  <div class="ve-text-control">
                    <input v-model="param.value" class="ve-input" type="text">
                  </div>
                </div>
                <div class="engine-field-foot">
                  <div class="engine-field-variable-wrapper" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    param: {
      required: true,
      type: Object
    }
  },
  data() {
    return {}
  },
  methods: {
  }
}
</script>
