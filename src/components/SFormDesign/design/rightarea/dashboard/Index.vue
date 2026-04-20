<template>
  <div v-if="isDashboard" style="height: 100%;" v-bind="$attrs" v-on="$listeners">
    <Dashboard :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
  </div>
</template>

<script>
import Dashboard from "./Dashboard";
import { isTag } from "@/components/SFormDesign/config/Tags";

export default {
  components: {
    Dashboard
  },
  props: {
    activeData: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    type: {
      type: String,
      default: 'form-item'
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {}
  },
  computed: {
    isDashboard() {
      return isTag(this.activeData, 'dashboard');
    }
  }
}
</script>
