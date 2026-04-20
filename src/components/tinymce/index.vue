<template>
  <div class="tinymce">
    <textarea v-model="value" placeholder="请输入内容" @input="handleInput" />
  </div>
</template>

<script>
export default {
  name: 'Tinymce',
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
.tinymce {
  width: 100%;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.tinymce textarea {
  width: 100%;
  min-height: 200px;
  border: none;
  padding: 10px;
  font-size: 14px;
  resize: vertical;
}

.tinymce textarea:focus {
  outline: none;
}
</style>
