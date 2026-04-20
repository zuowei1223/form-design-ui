<template>
  <el-col
    v-show="item.hidden !== true"
    v-if="isLoaded"
    v-bind="$attrs"
    :span="span"
    class="next-form-item next-top next-medium deep-form-field deep-text-form-field"
    v-on="$listeners"
  >
    <div style="display:none" :key-name="item.__vModel__" />
    <el-form-item
      :size="formConf.size"
      :label-width="config.labelWidth"
      :label="config.showLabel ? config.label : ''"
      :prop="itemProp"
      :rules="rules"
      :required="required"
      class="next-form-item-control"
    >
      <EMInput
        v-if="item.__config__.tag==='el-input'"
        :ref="item.__config__.componentId"
        :item="item"
        :min-length="minLength"
        :max-length="maxLength"
        :config="item.__config__"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
      />
      <EMDatePicker
        v-else-if="item.__config__.tag==='el-date-picker'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
      />
      <EMSelect
        v-else-if="item.__config__.tag==='el-select'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
        :required="required"
      />
      <EMRadioGroup
        v-else-if="item.__config__.tag==='el-radio-group'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
      />
      <EMCheckboxGroup
        v-else-if="item.__config__.tag==='el-checkbox-group'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
      />
      <EMTinymce
        v-else-if="item.__config__.tag==='tinymce'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :entity="entity"
      />
      <EMUploadImage
        v-else-if="item.__config__.tag==='el-upload' && item.type === 'upload-image'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :entity="entity"
      />
      <EMAttachment
        v-else-if="item.__config__.tag==='el-upload'"
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :entity="entity"
      />
    </el-form-item>
  </el-col>
</template>
<script>
import EMCommon from "@/components/ui/form/js/EMCommon";

export default {
  name: "EMFormItem",
  components: {},
  mixins: [EMCommon],
  data() {
    return {
      isLoaded: false,
      rules: []
    }
  },
  computed: {
    itemProp() {
      const name = this.item.__vModel__
      if (name && name.indexOf(".") > 0) {
        return null
      }
      return this.item.__vModel__
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      if (vm.itemProp) {
        vm.setValidators(vm.item)
      }
      vm.setLinkageRule(vm.item)
      vm.$nextTick(() => {
        vm.isLoaded = true
      })
    }
  }
}
</script>
