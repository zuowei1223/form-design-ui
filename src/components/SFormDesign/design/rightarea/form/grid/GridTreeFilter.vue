<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="skeleton-stagebox" style="height: calc(100% - 30px)" v-on="$listeners">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">显示左侧导航/查询树</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <GridTreeFilterContent :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
    </div>
  </div>
</template>
<script>
import GridTreeFilterContent from "./GridTreeFilterContent"

export default {
  components: {
    GridTreeFilterContent
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isLoaded: true
    }
  },
  mounted() {
  },
  methods: {
    close() {
      this.$emit('close');
    }
  }
}
</script>
