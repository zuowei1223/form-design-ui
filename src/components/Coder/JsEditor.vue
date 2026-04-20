<template>
  <div class="js-editor">
    <textarea v-model="value" placeholder="请输入JavaScript代码" @input="handleInput" />
  </div>
</template>

<script>
export default {
  name: 'JsEditor',
  props: {
    value: {
      type: String,
      default: ''
    }
  },
  methods: {
    handleInput(event) {
      this.$emit('input', event.target.value);
    }
  }
};
</script>

<style scoped>
.js-editor {
  width: 100%;
  height: 300px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.js-editor textarea {
  width: 100%;
  height: 100%;
  border: none;
  padding: 10px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 14px;
  resize: none;
}

.js-editor textarea:focus {
  outline: none;
}
</style>
