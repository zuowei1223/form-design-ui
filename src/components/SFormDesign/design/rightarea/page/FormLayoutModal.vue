<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="680px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">设置表单布局</div>
    <div v-if="isLoaded" class="fx-body-wrap" style="height: 360px; max-height: 70vh">
      <div class="content">
        <div class="om-designer__layout_structure_type">
          <div class="item" :class="layout.mode==='flow' ? 'selected' : ''" @click="handleLayout('flow')">
            <div class="icon"><img :src="layoutFlowPng" alt="上下布局"></div>
            <div class="content">
              <h3 class="title">上下布局</h3>
              <section class="desc">页面中的所有组件垂直堆叠，自适应屏幕宽度</section>
            </div>
          </div>
          <div class="item" :class="layout.mode==='border' ? 'selected' : ''" @click="handleLayout('border')">
            <div class="icon"><img :src="layoutBorderPng" alt="上左右布局"></div>
            <div class="content">
              <h3 class="title">上左右布局</h3>
              <section class="desc">页面中的页眉区，左栏和右栏区，固定左（右）栏区宽度，右（左）栏区宽度自动展开</section>
            </div>
          </div>
        </div>
      </div>
      <template v-if="layout.mode==='border'">
        <el-radio-group v-model="layout.fixedLeft">
          <el-radio :label="true">固定左栏区</el-radio>
          <el-radio :label="false">固定右栏区</el-radio>
        </el-radio-group>
        <el-input v-model.number="layout.fixedWidth" style="width: 240px; margin-left: 20px;">
          <el-select slot="append" v-model="layout.fixedUnit" style="width: 60px">
            <el-option label="%" value="%" />
            <el-option label="px" value="px" />
          </el-select>
        </el-input>
      </template>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onSave()">确定</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { defaultLayout } from "@/components/SFormDesign/config/form/form";
import layoutFlowPng from "@/assets/design/layout/layout-flow.png";
import layoutBorderPng from "@/assets/design/layout/layout-border.png";

export default {
  props: {
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      layout: {
        ...defaultLayout
      },
      layoutFlowPng,
      layoutBorderPng
    }
  },
  mounted() {
    Object.assign(this.layout, this.formConf.layout, defaultLayout)
    this.isLoaded = true
  },
  methods: {
    handleLayout(layout) {
      this.layout.mode = layout
    },
    onSave() {
      if (this.layout.mode !== this.formConf.layout.mode) {
        this.$confirm('改变表单布局？', '设置', {
          confirmButtonText: ' 删除 ',
          cancelButtonText: ' 取消 ',
          type: 'warning'
        }).then(() => {
          this.$emit('change', this.layout)
          this.onClose()
        }, () => {
        })
      } else {
        this.onClose()
      }
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss">
  .om-designer__layout_structure_type {
    .item {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
      padding: 8px;
      margin-bottom: 24px;
      border-radius: 8px;
      border: 2px solid transparent;
      cursor: pointer;

      &.selected {
        border-color: #ff8000;
        background-color: rgba(255, 128, 0, .1);
      }
    }

    .icon {
      height: 96px;
      -webkit-box-flex: 0;
      -ms-flex: 0 0 96px;
      flex: 0 0 96px;
      margin-right: 10px;
    }

    .content {
      -webkit-box-flex: 1;
      -ms-flex: 1;
      flex: 1;

      .title {
        margin-bottom: 8px;
        font-weight: 600;
        color: #181c25;
      }

      .desc {
        width: 370px;
        font-size: 12px;
        color: #545861;
      }
    }

  }
</style>
