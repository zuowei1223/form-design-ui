<template>
  <div v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      列表表格行设置
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示内容自动换行</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.autoContentWrap" size="mini" />
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示合计行</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.summary.visible" size="mini" />
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示行号</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.hasRowNumber" size="mini" />
        </div>
      </div>
      <div v-if="false" class="lc-field lc-inline-field">
        <div class="lc-field-head">禁止自动排序</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.noAutoOrder" size="mini" />
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">是否显示<br>行选择器</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.selection.visible" />
        </div>
      </div>
      <template v-if="activeData.selection.visible===true">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">单击行选中</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.selection.selectOnClickRow" />
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">选择器</div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.selection.mode" class="ve-choice-control ve-compact">
              <el-radio-button label="multiple" class="ve-option">复选</el-radio-button>
              <el-radio-button label="single" class="ve-option">单选</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </template>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">自定义行样式</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.rowStyle.isCustom" />
        </div>
      </div>
      <div v-if="activeData.rowStyle.isCustom===true" class="lc-field lc-inline-field">
        <div class="lc-field-body">
          <s-action-button
            v-if="activeData.rowStyle.isCustom"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="null"
            :active-data="null"
            title="样式设置"
            action-title="样式设置"
            name="styleFn"
            :events="activeData.rowStyle"
          />
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">合并行</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.mergeRow" />
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">固定行号和行选择器</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.fixedRowSelection" />
        </div>
      </div>
      <div v-if="activeData.mergeRow" class="lc-field lc-inline-field">
        <div class="lc-field-head">选择合并字段</div>
        <div class="lc-field-body">
          <el-select v-model="activeData.mergeRowFields" clearable filterable multiple>
            <el-option
              v-for="item in activeData.__config__.children"
              :key="item.__config__.componentId"
              :label="item.title"
              :value="item.__config__.componentId"
            />
          </el-select>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SGridRowProp',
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
    return {}
  },
  created() {
    if (!this.activeData.rowStyle) {
      this.activeData.rowStyle = {
        isCustom: false,
        styleFn: null
      }
    }
    // console.log(this.activeData)
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
