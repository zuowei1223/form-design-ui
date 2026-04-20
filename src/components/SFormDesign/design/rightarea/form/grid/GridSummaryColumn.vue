<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <span>小计列（属性：summary)</span>
      <div style="right: 16px; top: 0; transform: none; position: absolute;">
        <el-button type="text" @click="handleAddOrder($event)">设置小计列</el-button>
      </div>
    </div>
    <div class="lc-field-body">
      <div id="@design-showSubSummary" class="lc-field lc-inline-field">
        <div class="lc-field-head">启用小计</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.hasSubSummary" />
        </div>
      </div>
      <template v-if="activeData.hasSubSummary">
        <!--<div id="@design-hideSubSummaryOnSingle" class="lc-field lc-inline-field">
          <div class="lc-field-head">单行数据<br>隐藏小计行</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.hideSubSummaryOnSingle" />
          </div>
        </div>-->
        <div class="vs-list">
          <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.subSummaries">
            <div v-for="column in activeData.subSummaries" :key="column.__path_name__" class="ve-sortable-card">
              <div class="vs-listitem">
                <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div class="vs-listitem-body" style="margin-right: 45px;">
                  <ul class="vs-list-title">
                    <li class="vs-text-control" style="width: 50%;">
                      <div class="engine-field-body">
                        <el-input v-model="column.__path_label__" size="mini" placeholder="请输入" :readonly="true" />
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                    <li class="vs-text-control" style="width: 50%;">
                      <div class="engine-field-body">
                        <el-input v-model="column.__path_name__" size="mini" placeholder="请输入" :readonly="true" />
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                  </ul>
                </div>
                <div class="vs-listitem-actions">
                  <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeColumn(column)">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                  </div>
                </div>
              </div>
            </div>
          </draggable>
        </div>
      </template>
    </div>
    <EmFormField
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="true"
      :is-leaf="false"
      :form-code="activeData.__associate_form__.form.code"
      :columns="activeData.subSummaries"
      @change="handleChangeField"
    />
  </div>
</template>
<script>
import draggable from 'vuedraggable';
import EmFormField from '@/views/components/EmFormField';
import { toggleClass } from "@/utils";

export default {
  name: 'GridSummaryColumn',
  components: {
    draggable,
    EmFormField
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
      isLoaded: false,
      fieldVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = false
      this.activeData.subSummaries = Array.isArray(this.activeData.subSummaries) ? this.activeData.subSummaries : []
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    handleAddOrder($event) {
      $event.stopPropagation()
      this.fieldVisible = true
    },
    handleChangeField(fields) {
      fields.forEach(item => {
        const index = this.activeData.subSummaries.findIndex(e => e.__path_name__ === item.__path_name__)
        if (index === -1) {
          this.activeData.subSummaries.push({
            id: item.id,
            name: item.name,
            type: item.type,
            __path_name__: item.__path_name__,
            __path_label__: item.__path_label__,
            prop: item.__path_name__,
            order: 'asc'
          })
        }
      })
    },
    removeColumn(item) {
      const index = this.activeData.subSummaries.findIndex(e => e.__path_name__ === item.__path_name__)
      if (index > -1) {
        this.activeData.subSummaries.splice(index, 1)
        this.$nextTick(() => {
          this.onLoad()
        })
      }
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
