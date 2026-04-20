export default {
  methods: {
    isScroller($el) {
      const $element = this.$refs[$el];
      if ($element) {
        return $element.scrollHeight - $element.offsetHeight > 2;
      }
      return false;
    }
  }
}
