<template>
  <div class="ve-section-pane">
    <div class="ve-section-pane-search">
      <el-input v-model="paramsSearch" suffix-icon="el-icon-search" size="mini" />
    </div>
    <div style="margin: 8px 10px; display: flex;">
      <el-button size="mini" type="primary" style="flex: 1" @click="addParams">添加参数</el-button>
    </div>
    <div class="engine-datapool">
      <div class="engine-datapool-view-group-list" style="width: 100%;">
        <draggable class="ve-sortable" group="SDatapoolGroup" :animation="340" :list="formConf.sqlParams || []">
          <div v-for="(item) in formConf.sqlParams" :key="item.id" :data-id="item.id" class="ve-sortable-card">
            <div class="engine-datapool-list-item">
              <div :class="[{'engine-datapool-list-item-title-editing': paramEditingId===item.id}, 'engine-datapool-list-item-title']">
                <div class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-drag" draggable="true">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-arrow">
                  <svg-icon icon-class="lc-arrow-down" class-name="ve-svgicon" />
                </div>
                <div :class="['engine-datapool-list-item-title-protocal', item.type]" v-html="getItemTypeName(item)" />
                <div class="engine-datapool-list-item-title-name">
                  <span :title="item.description" :style="{color: item.field && item.field.id ? '' : '#ff0000'}">{{ item.name }}</span>
                </div>
                <div :class="['engine-datapool-list-item-title-right-icons']">
                  <div
                    class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-copy"
                    @click="copyClipboard($event, item)"
                  >
                    <svg-icon icon-class="clipboard" class-name="ve-svgicon" />
                  </div>
                  <div
                    class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-edit"
                    @click="dpEditItem(item)"
                  >
                    <svg-icon icon-class="vs-action-edit" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon" @click="dpDeleteItem(item)">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                </div>
              </div>
              <div class="engine-datapool-list-item-content">
                <div>
                  <div class="engine-datapool-desc-item">
                    <div class="engine-datapool-desc-item-label">描述</div>
                    <div class="engine-datapool-desc-item-content">{{ item.description }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </draggable>
      </div>
    </div>
    <ReportParamVar
      v-if="showParamPanel"
      :visible.sync="showParamPanel"
      :editing-item="paramEditingItem"
      :drawing-list="drawingList"
      :form-conf="formConf"
      :entity="entity"
      crud-action="add"
    />
  </div>
</template>

<script>
import draggable from "vuedraggable";
import { getSqlParam } from "@/components/SFormDesign/config/SqlParams";
import ReportParamVar from "./ReportParamVar"
import handleClipboard from "@/utils/clipboard";

export default {
  name: "ReportParams",
  components: {
    draggable,
    ReportParamVar
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      paramsSearch: "",
      // 参数
      showParamPanel: false,
      paramEditingId: null,
      paramEditingItem: null
    }
  },
  mounted() {
  },
  methods: {
    addParams() {
      const dpId = this.nextDpId()
      const clone = getSqlParam(dpId)
      this.formConf.sqlParams.push(clone)
      this.paramEditingId = clone.id
      this.paramEditingItem = clone
      this.showParamPanel = true
    },
    dpEditItem(dpItem) {
      this.paramEditingId = dpItem.id
      this.paramEditingItem = dpItem
      this.showParamPanel = true
    },
    nextDpId() {
      let id = 1;
      this.formConf.sqlParams.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    },
    dpDeleteItem(dpItem) {
      this.$confirm(`您确定删除数据源 ${dpItem.name} 吗？`, '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        const index = this.formConf.sqlParams.findIndex(item => dpItem.id === item.id)
        if (index > -1) {
          this.formConf.sqlParams.splice(index, 1)
        }
      }).catch(() => {
        // Empty
      })
    },
    getItemTypeName(item) {
      return '参数'
    },
    copyClipboard(event, item) {
      handleClipboard(`$${item.name}`, event);
    }
  }
}
</script>

<style lang="scss">
  @import "../../design/leftarea/scss/datapool.scss";
</style>

