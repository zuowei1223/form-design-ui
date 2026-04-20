<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="conf.showClose"
    :modal="conf.modal"
    :fullscreen="conf.fullscreen"
    :width="width"
    top="0"
    custom-class="selector-dialog fx-dialog"
    v-on="$listeners"
    @open="onOpened"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">{{ conf.__config__.label }}</div>
    <div class="fx-body-wrap" :style="conf.fullscreen ? 'max-height: 90vh' : 'max-height: 90vh'">
      <div v-if="isLoaded && isOpened" class="fx-body-inner">
        <template v-if="conf.type==='selector' && drawingItem">
          <EMGridSelector
            v-if="drawingItem.__config__.tagKey==='grid-selector'"
            :key="drawingItem.__config__.componentId"
            :ref="drawingItem.__config__.componentId"
            :item="drawingItem"
            :config="drawingItem.__config__"
            :form-conf="formConf"
            :query-params="queryParams"
            :entity="entity"
          />
          <EMTree
            v-else-if="drawingItem.__config__.tagKey==='tree'"
            :key="drawingItem.__config__.componentId"
            :ref="drawingItem.__config__.componentId"
            :item="drawingItem"
            :config="drawingItem.__config__"
            :form-conf="formConf"
            :query-params="queryParams"
            :entity="entity"
          />
        </template>
        <template v-else-if="conf.type==='form' && drawingItem">
          <EMFormSub
            :ref="drawingItem.__config__.componentId"
            :key="drawingItem.__config__.componentId"
            :form-conf="drawingItem"
            :p-form-conf="formConf"
            :p-entity="entity"
            :query-params="queryParams"
          />
        </template>
        <template v-else>
          <render-item
            v-for="(item, index) in conf.__config__.children"
            :key="index"
            :form-conf="formConf"
            :drawing-list="conf.__config__.children"
            :current-item="item"
            :entity="entity"
          />
        </template>
      </div>
    </div>
    <div v-if="conf.hasFooter" slot="footer" :class="['dialog-footer', footerAlign]">
      <el-button
        v-for="(button, index) in footerActions"
        :key="index"
        :type="button.type"
        :loading="loading"
        @click="onClick(button)"
      >{{ button.text }}
      </el-button>
    </div>
  </el-dialog>
</template>
<script>
import RenderItem from "@/components/SFormDesign/build/RenderItem";
import EMScript from "@/components/ui/comp/js/EMScript";

export default {
  name: "EMDialog",
  components: {
    RenderItem
  },
  mixins: [EMScript],
  props: {
    conf: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      isOpened: false,
      loading: false,
      afterFunc: null,
      data: null,
      drawingItem: null,
      queryParams: null,

      formData: null
    }
  },
  computed: {
    width() {
      return this.conf.width + this.conf.widthUnit
    },
    footerAlign() {
      return this.conf.footerAlign || 'right'
    },
    footerActions() {
      const buttons = []
      const disabled = this.conf.confirmState === 'DISABLED'
      const loading = this.conf.confirmState === 'LOADING'
      const confirmButton = {
        disabled: disabled,
        loading: loading,
        type: this.conf.confirmStyle,
        text: this.conf.confirmText,
        isConfirm: true
      }
      const cancelButton = {
        disabled: disabled,
        loading: loading,
        type: "default",
        text: this.conf.cancelText,
        isCancel: true
      }
      switch (this.conf.footerActions) {
        case "confirm,cancel":
          buttons.push(confirmButton)
          buttons.push(cancelButton)
          break
        case "cancel,confirm":
          buttons.push(cancelButton)
          buttons.push(confirmButton)
          break;
        case 'confirm':
          buttons.push(confirmButton)
          break;
        case 'cancel':
          buttons.push(cancelButton)
          break;
      }
      return buttons
    }
  },
  mounted() {
    const that = this
    if (that.conf.type === 'selector') {
      that.conf.__config__.children.forEach(e => {
        const key = e.__config__.tagKey
        if (key === 'grid-selector' || key === 'tree') {
          that.drawingItem = e
          return false
        }
      })
    } else if (that.conf.type === 'form') {
      that.conf.__config__.children.forEach(e => {
        const key = e.__config__.tagKey
        if (key === 'form-sub') {
          that.drawingItem = e
          that.drawingItem.isAdd = that.formConf.isAdd
          that.drawingItem.isEdit = that.formConf.isEdit
          that.drawingItem.isView = that.formConf.isView
          return false
        }
      })
    }
    that.loading = false
    that.$nextTick(() => {
      that.isLoaded = true
    })
  },
  methods: {
    onClick(button) {
      if (button.isConfirm) {
        this.onConfirm()
      } else if (button.isCancel) {
        this.onClose()
      }
    },
    onConfirm() {
      const that = this
      // const isSelector = this.conf.type === 'selector'
      const key = that.drawingItem.__config__.tagKey
      let refs = that.$refs[that.drawingItem.__config__.componentId]
      refs = refs && refs[0] || refs
      switch (key) {
        case 'grid-selector': {
          if (refs && refs.getSelectorData) {
            const data = refs.getSelectorData()
            that.$emit('confirm', data)
            if (typeof that.onCallback === 'function') {
              that.onCallback(data, this)
            }
          }
          break
        }
        case "tree": {
          if (refs && refs.getSelectorData) {
            const data = refs.getSelectorData()
            that.$emit('confirm', data)
            if (typeof that.onCallback === 'function') {
              that.onCallback(data, this)
            }
          }
          break
        }
        case 'form-sub': {
          if (refs && refs.getSubmitEntity) {
            that.loading = true
            refs.getSubmitEntity().then(entity => {
              that.$emit('confirm', entity)
              if (typeof that.onCallback === 'function') {
                that.onCallback(entity, this)
                that.$nextTick(() => {
                  setTimeout(() => {
                    that.loading = false
                  }, 8000)
                })
              } else {
                that.loading = false
              }
            }).catch(() => {
              that.loading = false
            })
          }
        }
      }
    },
    onClose() {
      this.isOpened = false
      this.loading = false
      this.$emit('update:visible', false)
    },
    onOpened() {
      this.isOpened = true
      this.loading = false
      this.$nextTick(() => {
        if (typeof this.onSuccessHandle === 'function') {
          this.onSuccessHandle(this)
        }
      })
    },
    onCallback() {
    },
    onSuccessHandle() {
    },
    setQueryParams(params) {
      this.queryParams = params
    }
  }
}
</script>
<style lang="scss">
  .selector-dialog {
    .el-dialog__body {
      padding: 10px;

      .fx-body-wrap {
        padding: 0;
      }

      .vc-document.page {
        overflow-x: hidden;
      }
    }

    .el-dialog__footer {
      padding: 10px;
    }
  }
</style>
