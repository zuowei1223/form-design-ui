<template>
  <div class="lc-field lc-accordion-field" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      顶部操作栏
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示顶部操作栏</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.visible" />
        </div>
      </div>
      <!--<div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示场景过滤</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.showScenes" />
        </div>
      </div>-->
      <template v-if="activeData.toolbar.visible===true">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示标题</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.toolbar.showTitle" />
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示按钮</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.toolbar.showButtons" />
          </div>
        </div>
        <template v-if="activeData.toolbar.showButtons===true" class="lc-field lc-inline-field">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">按钮样式</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.toolbar.buttonStyle" class="ve-choice-control ve-compact">
                <el-radio-button label="icon" class="ve-option">图标</el-radio-button>
                <el-radio-button label="text" class="ve-option">文字</el-radio-button>
                <!--<el-radio-button label="icon-text">图标+文字</el-radio-button>-->
              </el-radio-group>
            </div>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>
<script>
import draggable from "vuedraggable"
import { toggleClass } from "@/utils";

export default {
  name: 'SAttachmentHeader',
  components: {
    draggable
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
      addButtonVisible: false
    }
  },
  methods: {
    handleCommand(command) {
      switch (command) {
        case "add":
          this.onAddButton({ code: 'btn_add_default', name: '新增行', icon: 'el-icon-plus' })
          break
        case "delete":
          this.onAddButton({ code: 'btn_delete_default', name: '删除行', icon: 'el-icon-delete' })
          break
        case "import":
          this.onAddButton({ code: 'btn_import_default', name: '导入', icon: 'el-icon-upload2' })
          break
        case "export":
          this.onAddButton({ code: 'btn_export_default', name: '导出', icon: 'el-icon-download' })
          break
        case "custom":
          // this.onAddButton({code: 'btn_delete_default'})
          break
      }
    },
    onAddButton(buttonData) {
      const button = { ...buttonData }
      const index = this.activeData.toolbar.buttonItems.findIndex(e => e.code === button.code)
      if (index === -1) {
        this.activeData.toolbar.buttonItems.push(button)
      }
    },
    handleDeleteButton(item) {
      const index = this.activeData.toolbar.buttonItems.findIndex(e => e.code === item.code)
      if (index > -1) {
        this.activeData.toolbar.buttonItems.splice(index, 1)
      }
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
