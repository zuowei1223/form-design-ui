<template>
  <div>
    <div id="@design-DateField-format" class="lc-field lc-inline-field">
      <div class="lc-field-head">日期格式</div>
      <div class="lc-field-body">
        <el-select v-model="activeData.format" size="mini">
          <el-option v-for="item in DateFormatList" :key="item.value" :value="item.value" :label="item.label" />
        </el-select>
      </div>
    </div>
  </div>
</template>
<script>
import { DateFormatList, DisabledDateTypeList } from "@/components/SFormDesign/config/form/DatePicker";

export default {
  name: "SDateFormatter",
  components: {},
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      disabledDateTypeList: DisabledDateTypeList,
      DateFormatList
    }
  },
  methods: {}
}
</script>
