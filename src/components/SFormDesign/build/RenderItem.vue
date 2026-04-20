<script>
import render from './render'
import common from './layout/common.js'
import basicLayout from './layout/basicLayout.js'
import flowLayout from './layout/flowLayout.js'
import borderLayout from './layout/borderLayout.js'
import containerLayout from './layout/containerLayout.js'
import groupLayout from './layout/groupLayout.js'
import columnLayout from './layout/columnLayout.js'
import dialogLayout from './layout/dialogLayout.js'
import formItemLayout from './layout/formItemLayout.js'
import formSubLayout from './layout/formSubLayout'
import formSubjectLayout from './layout/formSubjectLayout.js'
import formDetailLayout from './layout/formDetailLayout.js'
import gridLayout from './layout/gridLayout.js'
import tabsLayout from './layout/tabsLayout.js'
import attachmentLayout from './layout/attachmentLayout.js'
import workflowLayout from './layout/workflowLayout.js'
import dataLogLayout from './layout/dataLogLayout.js'
import chartsLayout from './layout/chartsLayout.js'
// import ganttLayout from './layout/ganttLayout.js'

const isDialog = function(currentItem) {
  const tagKey = currentItem && currentItem.__config__.tagKey;
  return tagKey === 'dialog' || tagKey === 'drawer';
}

export default {
  name: "RenderItem",
  components: {
    render
  },
  mixins: [
    common,
    basicLayout,
    flowLayout,
    borderLayout,
    containerLayout,
    groupLayout,
    columnLayout,
    dialogLayout,
    formItemLayout,
    formSubLayout,
    formSubjectLayout,
    formDetailLayout,
    gridLayout,
    tabsLayout,
    attachmentLayout,
    workflowLayout,
    dataLogLayout,
    chartsLayout
    // ganttLayout
  ],
  props: {
    currentItem: {
      type: Object,
      default: null
    },
    index: {
      type: Number,
      default: 0
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      activeId: 0
    }
  },
  methods: {
    newIdGlobal() {
      !this.formConf.sequenceId && (this.formConf.sequenceId = 100)
      return ++this.formConf.sequenceId
    }
  },
  render(h) {
    const vm = this
    if (isDialog(vm.currentItem) && vm.currentItem.isDrawing !== true) {
      return null;
    }
    const config = vm.currentItem.__config__;
    const layout = vm[config.layout];
    vm.currentItem.__config__.parentId = null;
    vm.currentItem.isRootComponent = true;
    if (layout) {
      return layout.call(vm, h, vm.currentItem, vm.index, vm.drawingList);
    }
    return vm.layoutIsNotFound();
  }
}
</script>
