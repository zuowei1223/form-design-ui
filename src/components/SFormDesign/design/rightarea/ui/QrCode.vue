<template>
  <div class="lc-field lc-accordion-field">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <lc-field-label title="扫码模式（仅钉钉手机端内支持）" tooltip="属性：scanCode" />
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-setter-object lc-block-setter">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="启用" tooltip="属性：scanCodeEnabled" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.scanCodeEnabled" />
            </div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="扫码类型" tooltip="属性：scanType" />
          </div>
          <div class="lc-field-body">
            <div class="ve-select-control" tabindex="1">
              <div class="ve-select-entry">
                <el-select v-model="activeData.__config__.scanType" class="width-flex">
                  <el-option v-for="item in scanTypeList" :key="item.type" :label="item.label" :value="item.type" />
                </el-select>
              </div>
            </div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="允许修改<br>扫码结果" tooltip="属性：scanEditable" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.scanEditable" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SQrCode',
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
    return {
      scanTypeList: []
    }
  },
  computed: {
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
