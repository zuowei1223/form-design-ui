<template>
  <span v-if="isLink">
    <el-link
      type="primary"
      :underline="false"
      @click="handleShowSubDialog(field)"
    >{{ html }}</el-link>
    <ObjectViewModal
      v-if="subViewVisible"
      :visible.sync="subViewVisible"
      :data-id="subViewDataId"
      :is-link="true"
      :link-code="subViewCode"
      :is-fullscreen="isFullscreen"
    />
  </span>
  <span v-else>{{ html }}</span>
</template>

<script>
import ObjectViewModal from "@/views/xpm/object/ObjectViewModal";

const NotLayouts = ["user", "role", "organ", "district", "permission", "finalaccount", "dictionary", "dictionarylist"];

export default {
  name: 'EMLinkField',
  components: {
    ObjectViewModal
  },
  props: {
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    },
    field: {
      type: Object,
      required: true
    },
    html: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      subViewVisible: false,
      subViewCode: null,
      subViewDataId: null,
      isFullscreen: true
    }
  },
  computed: {
    isLink() {
      const formCode = (this.field.__field__ && this.field.__field__.formCode || "").toLowerCase()
      return this.formConf.dialogMode !== 'dialog' && NotLayouts.indexOf(formCode) === -1
    }
  },
  methods: {
    handleShowSubDialog(currentItem) {
      const vm = this
      const { formId, formCode, __path_name__ } = currentItem.__field__
      const pName = __path_name__.split(".")[0]
      if (formId && formCode && pName && vm.entity[pName]) {
        if (vm.formConf.isLinkTarget && vm.formConf.$rootScope && vm.formConf.$rootScope.fixedUpdateLayout) {
          vm.formConf.$rootScope.fixedUpdateLayout(formCode, vm.entity[pName])
        } else {
          const rawValue = vm.entity[pName]
          const dataId = Array.isArray(rawValue) ? rawValue[0] || null : rawValue
          if (dataId) {
            vm.subViewCode = formCode
            vm.subViewDataId = dataId
            vm.subViewVisible = true
          }
        }
      }
    }
  }
}
</script>
