<template>
  <div v-if="conf && conf.visible===true" v-bind="$attrs" style="position: relative;" v-on="$listeners">
    <EmTermCaption ref="EmTermCaption" :form-code="formCode" :title="title" :conf="config" />
    <EmTermBatch ref="EmTermBatch" :form-code="formCode" :conf="config" />
  </div>
</template>
<script>
import EmTermCaption from "@/views/components/EmTermCaption";
import EmTermBatch from "@/views/components/EmTermBatch";
import ToolbarConf from "@/utils/ToolbarConf";

export default {
  name: 'DesignGridHeaderItem',
  components: {
    EmTermCaption,
    EmTermBatch
  },
  props: {
    formCode: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    conf: Object
  },
  data() {
    return {}
  },
  computed: {
    config() {
      return Object.assign({}, ToolbarConf, this.conf);
    }
  }
}
</script>
