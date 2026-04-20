<template>
  <div v-if="isNumber" id="@design-field-decimals" class="lc-field lc-inline-field">
    <div class="lc-field-head">小数位数</div>
    <div class="lc-field-body">
      <el-input-number
        v-model.number="activeData.__field__.decimals"
        :min="0"
        :max="6"
        :step="1"
        size="mini"
        controls-position="right"
        style="width: 100%;"
      />
    </div>
  </div>
  <div v-else id="@design-field-formatter" class="lc-field lc-inline-field">
    <div class="lc-field-head">格式</div>
    <div class="lc-field-body">
      <el-select v-model="activeData.__config__.validateType" size="mini" class="width-flex">
        <el-option v-for="item in validateTypeList" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

const validateTypeList = [
  {
    value: '',
    label: '无'
  },
  {
    value: 'mobile',
    label: '手机'
  },
  {
    value: 'email',
    label: '邮箱'
  },
  {
    value: 'url',
    label: '网址'
  },
  {
    value: 'idCard',
    label: '身份证号码'
  },
  {
    value: 'password',
    label: '密码'
  }
]

export default {
  name: 'SValidateType',
  components: {},
  props: {
    entity: {
      required: true,
      type: Object
    },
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
    return {
      validateTypeList
    }
  },
  computed: {
    isNumber() {
      const type = this.activeData.__field__ && this.activeData.__field__.type || ''
      return NUMBERS.indexOf(type) !== -1
    }
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
