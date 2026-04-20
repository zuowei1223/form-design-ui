<script>
import draggable from 'vuedraggable'
import MyPlayer from "@/components/VideoPlay/MyPlayer";
import QrCode from "@/components/QrCode";
import render from "@/components/SFormDesign/packages/render/render-design";
import BemActionColumn from "./BemActionColumn";
import common from "./layout/common";
import formItemLayout from "./layout/formItemLayout";
import tableLayout from "./layout/tableLayout";
import columnsLayout from "./layout/columnsLayout";
import groupLayout from "./layout/groupLayout";
import componentLayout from "./layout/componentLayout";
import dialogLayout from "./layout/dialogLayout";
import gridLayout from "./layout/gridLayout";
import gridReportLayout from "./layout/gridReportLayout";
import gridSelectorLayout from "./layout/gridSelectorLayout";
// import ganttLayout from "./layout/ganttLayout";
import subjectLayout from "./layout/subjectLayout";
import formDetailLayout from "./layout/formDetailLayout";
import workflowListLayout from "./layout/workflowListLayout";
import attachmentListLayout from "./layout/attachmentListLayout";
import dataLogLayout from "./layout/dataLogLayout";
import borderLayout from "./layout/borderLayout";
import tabsLayout from "./layout/tabsLayout";
import projectHomeLayout from "./layout/projectHomeLayout";
import imageGroupLayout from "./layout/imageLayout";
import chartsLayout from "./layout/chartsLayout";
import formSubLayout from "./layout/formSubLayout";
import gridMobileLayout from "./layout/gridMobileLayout";
import panelLayout from "./layout/panelLayout";

import bannerLayout from "./layout/mobile/bannerLayout";
import mobileMenuLayout from "./layout/mobile/mobileMenuLayout";
import mobileMenuCommonLayout from "./layout/mobile/mobileMenuCommonLayout";
import mobileMenuAddonsLayout from "./layout/mobile/mobileMenuAddonsLayout";

import displayBoxLayout from "./layout/displayBoxLayout";
import dashboardLayout from "./layout/dashboardLayout";

const isDialog = function(currentItem) {
  const tagKey = currentItem && currentItem.__config__.tagKey;
  return tagKey === 'dialog' || tagKey === 'drawer';
}

export default {
  name: 'DraggableItem',
  components: {
    draggable,
    render,
    MyPlayer,
    QrCode,
    BemActionColumn
  },
  mixins: [
    common,
    formItemLayout,
    columnsLayout,
    tableLayout,
    borderLayout,
    groupLayout,
    componentLayout,
    dialogLayout,
    gridLayout,
    gridReportLayout,
    gridSelectorLayout,
    // ganttLayout,
    tabsLayout,
    subjectLayout,
    formDetailLayout,
    workflowListLayout,
    attachmentListLayout,
    dataLogLayout,
    projectHomeLayout,
    imageGroupLayout,
    chartsLayout,
    formSubLayout,
    gridMobileLayout,

    bannerLayout,
    mobileMenuLayout,
    mobileMenuCommonLayout,
    mobileMenuAddonsLayout,

    displayBoxLayout,
    dashboardLayout,
    panelLayout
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
    drawingList: {
      type: Array,
      default: () => []
    },
    activeId: {
      type: Number || String,
      default: () => {
        return 0
      }
    },
    entity: {
      type: Object,
      default: null
    },
    formConf: {
      type: Object,
      default: null
    },
    list: {
      required: true,
      type: Array
    }
  },
  methods: {
    newIdGlobal() {
      if (!this.formConf.sequenceId) {
        this.$emit('update:formConf', {
          ...this.formConf,
          sequenceId: 100
        });
        return 101;
      }
      const newId = this.formConf.sequenceId + 1;
      this.$emit('update:formConf', {
        ...this.formConf,
        sequenceId: newId
      });
      return newId;
    }
  },
  render(h) {
    if (isDialog(this.currentItem) && this.currentItem.isDrawing !== true) {
      return null;
    }
    const config = this.currentItem.__config__;
    const layout = this[config.layout];
    // 创建currentItem的副本，避免直接修改prop
    const clonedItem = JSON.parse(JSON.stringify(this.currentItem));
    clonedItem.__config__.parentId = null;
    clonedItem.isRootComponent = true;
    if (layout) {
      const result = layout.call(this, h, clonedItem, this.index, this.drawingList);
      this.$emit('renderItem', this.activeId);
      return result;
    }
    // eslint-disable-next-line no-useless-call
    return this.layoutIsNotFound.call(this);
  }
}
</script>

<style lang="scss" scoped>
  @import "@/styles/design-ui.scss";

  .container-layout {
    margin-bottom: 5px;

    .container-layout-header {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0;
      margin-bottom: 8px;
      border-bottom: #dee1e6 1px solid;

      .title {
        flex: 1;
        padding: 8px 10px 4px 10px;

        .left-border {
          height: 24px;
          margin-right: 5px;
          border-left: 3px solid #1890ff;
        }
      }
    }

    .container-layout-content {
      padding: 0;
      margin: 0;
    }
  }
</style>
