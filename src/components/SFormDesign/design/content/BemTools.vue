<template>
  <div v-if="activeData" class="lc-bem-tools" style="position:relative;transform: translate(0px, 0px);z-index: 100001" @click="disableEvent($event)">
    <div class="lc-borders lc-borders-selecting" :style="selectedStyle">
      <div class="lc-borders-actions" :style="borderStyle">
        <template v-if="activeData.isForm !== true">
          <div v-if="activeData.noRemove !== true" class="lc-borders-action" @click="deleteItem">
            <svg-icon icon-class="drawing-remove" class-name="ve-svgicon" />
          </div>
          <!--<div class="lc-borders-action" @click="copyItem">
            <svg-icon icon-class="drawing-copy" class-name="ve-svgicon"/>
          </div>-->
          <!--<div data-tip="保存为区块" class="ve-icon-button ve-icon-button-default ve-action-save" @click="saveComponent">
            <svg-icon icon-class="drawing-section" class-name="ve-svgicon"/>
          </div>-->
          <div v-if="isDialog" class="lc-borders-action" title="隐藏" @click="hideItem">
            <svg-icon icon-class="drawing-visible" class-name="ve-svgicon" />
          </div>
        </template>
        <div class="instance-node-selector">
          <div class="instance-node-selector-current" aria-haspopup="true" aria-expanded="false">
            <span class="lc-title instance-node-selector-node-title">
              <b class="lc-title-icon"><svg-icon :icon-class="iconClass" class-name="ve-svgicon" /></b>{{ iconName }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <div />
  </div>
</template>
<script>
export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeList: {
      type: Array,
      default: () => []
    },
    activeId: {
      type: [Number, String],
      default: null
    },
    activeData: {
      type: Object,
      default: () => {
      }
    }
  },
  data() {
    return {
      borderStyle: '',
      selectedStyle: '',
      rect: {
        width: 0,
        height: 0,
        left: 0,
        top: 0
      }
    }
  },
  computed: {
    iconClass() {
      return (this.activeData.isForm === true || this.activeData.isReport === true)
        ? this.activeData.tagIconSmall
        : this.activeData.__config__.tagIconSmall;
    },
    iconName() {
      return (this.activeData.isForm === true || this.activeData.isReport === true)
        ? this.formConf.title
        : (this.activeData.__config__.label || this.activeData.__config__.tagKey)
    },
    isDialog() {
      const tagKey = this.activeData && this.activeData.__config__ && this.activeData.__config__.tagKey || "";
      return tagKey === 'dialog' || tagKey === 'drawer';
    }
  },
  watch: {
    'rect': {
      handler(val) {
        // operation pos
        const size = `width: ${this.rect.width}px; height: ${this.rect.height}px;`;
        const pos = `transform: translate3d(${this.rect.left}px, ${this.rect.top}px, 0px);`
        this.selectedStyle = `${size} ${pos}`;
        // rect pos
        const top = `top: ${this.rect.top < 30 ? 0 : -23}px;`;
        const left = this.rect.width > 200 ? '' : `left: 10px;`;
        const right = this.rect.width > 200 ? `right: -2px;` : ''
        this.borderStyle = `${top} ${left} ${right} height: 20px; justify-content: flex-start;`;
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    renderItem() {
      this.resetRect();
    },
    hideItem() {
      this.$emit('hideItem', this.activeData, this.activeList);
    },
    copyItem() {
      this.$emit('copyItem', this.activeData, this.activeList);
    },
    deleteItem() {
      this.$emit('deleteItem', this.activeData, this.activeList);
    },
    saveComponent() {
      this.$emit('saveComponent', this.activeData, this.activeList);
    },
    disableEvent($event) {
      $event.stopPropagation();
    },
    formRect() {
      const form = document.getElementById('@design-item-' + this.formConf.componentId);
      return form.getBoundingClientRect();
    },
    componentRect() {
      const el = document.getElementById('@design-item-' + this.activeData.__config__.componentId);
      const wrapEl = document.getElementById('@design-wrap-item-' + this.activeData.__config__.componentId);
      const compEl = wrapEl || el;
      return compEl && compEl.getBoundingClientRect() || {};
    },
    resetRect() {
      const formRect = this.formRect();
      if (this.activeData) {
        if (this.activeData.isForm === true || this.activeData.isReport === true) {
          this.rect = {
            width: formRect.width,
            height: formRect.height,
            top: 0,
            left: 0
          }
        } else {
          const compRect = this.componentRect();
          this.rect = {
            width: compRect.width,
            height: compRect.height,
            top: compRect.top - formRect.top,
            left: compRect.left - formRect.left
          }
        }
      }
    }
  }
}
</script>
