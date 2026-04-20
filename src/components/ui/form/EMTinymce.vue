<!-- 富文本框 -->
<template>
  <tinymce
    v-model="entity[item.__vModel__]"
    :readonly="item.readonly===true"
    :disabled="isDisabledInput"
    width="100%"
  />
</template>

<script>
import EMField from "@/components/ui/form/js/EMField";
import tinymce from "@/components/tinymce";

export default {
  name: "EMTinymce",
  components: {
    tinymce
  },
  mixins: [EMField],
  data() {
    return {
      isLoaded: false
    }
  },
  computed: {
    isDisabledInput() {
      return this.disabledInput || this.item.disabled === true
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.isLoaded = true
    }
  }
}
</script>
