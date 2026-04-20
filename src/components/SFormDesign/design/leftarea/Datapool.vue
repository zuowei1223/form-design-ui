<template>
  <div v-show="visible" class="lc-left-float-pane lc-area-visible" style="width: 300px;">
    <div class="lc-panel">
      <div class="engine-datapool" :style="{width: (isShowRemotePanel || isShowValuePanel || isShowFuncPanel ? '710px' : '300px')}">
        <div class="engine-datapool-view-group">
          <div class="engine-datapool-view-group-title">数据源
            <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close" @click="onClose">
              <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
            </button>
          </div>
          <div class="engine-datapool-view-operation-group">
            <div class="engine-datapool-view-search-group">
              <div class="ve-select-control" tabindex="1">
                <el-select v-model="searchType" size="mini">
                  <el-option value="all" label="全部">全部</el-option>
                  <el-option value="VALUE" label="变量">变量</el-option>
                  <el-option value="REMOTE" label="远程">远程</el-option>
                </el-select>
              </div>
              <div class="ve-search-control">
                <el-input v-model="searchInput" size="mini" suffix-icon="el-icon-search" />
              </div>
            </div>
            <div class="engine-datapool-view-button-group" style="margin: 8px 0; display: flex;">
              <el-button size="mini" type="primary" style="flex: 1;" @click="addDpValue">添加变量</el-button>
              <el-button v-if="false" size="mini" type="primary" style="flex: 1;" @click="addDpRemote">添加远程API</el-button>
              <el-button size="mini" type="primary" style="flex: 1;" @click="addDpFunction">添加远程函数</el-button>
            </div>
          </div>
          <div class="engine-datapool-view-group-list" style="height: calc(100% - 88px);">
            <draggable class="ve-sortable" group="SDatapoolGroup" :animation="340" :list="formConf.datapools || []">
              <div v-for="(item) in formConf.datapools" :key="item.id" :data-id="item.id" class="ve-sortable-card">
                <div class="engine-datapool-list-item">
                  <div :class="[{'engine-datapool-list-item-title-editing': dpEditingId===item.id}, 'engine-datapool-list-item-title']">
                    <div class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-drag" draggable="true">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                    </div>
                    <div
                      class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-arrow"
                      @click="arrowButtonClick($event, item)"
                    >
                      <svg-icon icon-class="lc-arrow-down" class-name="ve-svgicon" />
                    </div>
                    <div :class="['engine-datapool-list-item-title-protocal', item.type]" v-html="getItemTypeName(item)" />
                    <div class="engine-datapool-list-item-title-name">
                      <span :title="item.description">{{ item.name }}</span>
                    </div>
                    <div :class="['engine-datapool-list-item-title-right-icons']">
                      <div class="ve-icon-button ve-icon-button-default engine-datapool-list-item-title-icon engine-datapool-list-item-title-icon-edit" @click="dpEditItem(item)">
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
                    <div v-if="item.type==='VALUE'">
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">初始值</div>
                        <div class="engine-datapool-desc-item-content">{{ item.data }}</div>
                      </div>
                    </div>
                    <div v-if="item.type==='REMOTE'">
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">URL</div>
                        <div class="engine-datapool-desc-item-content">{{ item.url }}</div>
                      </div>
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">方法</div>
                        <div class="engine-datapool-desc-item-content">{{ item.method }}</div>
                      </div>
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">参数</div>
                        <div class="engine-datapool-desc-item-content">{{ getParamsDisplay(item.params) }}</div>
                      </div>
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">加载方式</div>
                        <div class="engine-datapool-desc-item-content">{{ item.autoLoad === true ? "自动" : "手动" }}</div>
                      </div>
                    </div>
                    <div v-if="item.type==='FUNCTION'">
                      <div class="engine-datapool-desc-item">
                        <div class="engine-datapool-desc-item-label">调用函数</div>
                        <div class="engine-datapool-desc-item-content">{{ item.remoteFunc && item.remoteFunc.name || '未定义' }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </draggable>
          </div>
        </div>
        <template v-if="dpEditingItem">
          <DatapoolVar
            v-if="dpEditingItem.type==='VALUE'"
            :visible.sync="isShowValuePanel"
            :editing-item="dpEditingItem"
            :drawing-list="drawingList"
            :form-conf="formConf"
            crud-action="add"
          />
          <DatapoolApi
            v-if="dpEditingItem.type==='REMOTE'"
            :visible.sync="isShowRemotePanel"
            :editing-item="dpEditingItem"
            :drawing-list="drawingList"
            :form-conf="formConf"
            :entity="entity"
            crud-action="add"
          />
          <DatapoolFunc
            v-if="dpEditingItem.type==='FUNCTION'"
            :visible.sync="isShowFuncPanel"
            :editing-item="dpEditingItem"
            :drawing-list="drawingList"
            :form-conf="formConf"
            :entity="entity"
            crud-action="add"
          />
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import DatapoolVar from './DatapoolVar'
import DatapoolApi from './DatapoolApi'
import DatapoolFunc from './DatapoolFunc'
import { toggleClass } from "@/utils";
import { getDatapoolFunction, getDatapoolRemote, getDatapoolValue } from "@/components/SFormDesign/config/Datapool";

export default {
  name: "Datapool",
  components: {
    draggable,
    DatapoolVar,
    DatapoolApi,
    DatapoolFunc
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formConf: {
      type: Object,
      default: null
    },
    drawingList: {
      required: true,
      type: Array
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      dpEditingItem: null,
      dpEditingId: null,
      searchType: 'all',
      searchInput: '',
      currentPanel: null,
      isShowValuePanel: false,
      isShowRemotePanel: false,
      isShowFuncPanel: false
    }
  },
  methods: {
    addDpValue() {
      const dpId = this.nextDpId();
      const clone = getDatapoolValue(dpId);
      this.formConf.datapools.push(clone);
      this.dpEditingId = clone.id;
      this.dpEditingItem = clone;
      this.isShowValuePanel = true;
      this.isShowRemotePanel = false;
      this.isShowFuncPanel = false;
    },
    addDpRemote() {
      const dpId = this.nextDpId();
      const clone = getDatapoolRemote(dpId);
      this.formConf.datapools.push(clone);
      this.dpEditingId = clone.id;
      this.dpEditingItem = clone;
      this.isShowValuePanel = false;
      this.isShowRemotePanel = true;
      this.isShowFuncPanel = false;
    },
    addDpFunction() {
      const dpId = this.nextDpId();
      const clone = getDatapoolFunction(dpId);
      this.formConf.datapools.push(clone);
      this.dpEditingId = clone.id;
      this.dpEditingItem = clone;
      this.isShowValuePanel = false;
      this.isShowRemotePanel = false;
      this.isShowFuncPanel = true;
    },
    dpEditItem(dpItem) {
      this.dpEditingId = dpItem.id;
      this.dpEditingItem = dpItem;
      this.isShowValuePanel = dpItem.type === "VALUE";
      this.isShowRemotePanel = dpItem.type === "REMOTE";
      this.isShowFuncPanel = dpItem.type === "FUNCTION";
    },
    dpDeleteItem(dpItem) {
      this.$confirm(`您确定删除数据源 ${dpItem.name} 吗？`, '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        const index = this.formConf.datapools.findIndex(item => dpItem.id === item.id)
        if (index > -1) {
          this.formConf.datapools.splice(index, 1)
        }
      }).catch(() => {
      })
    },
    nextDpId() {
      let id = 1;
      this.formConf.datapools.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    },
    onOpened() {
      this.dpEditingItem = null;
    },
    onClose() {
      this.dpEditingItem = null;
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    },
    getItemTypeName(item) {
      switch (item && item.type || "") {
        case "URI":
          return "参数";
        case "VALUE":
          return "变量";
        case "REMOTE":
          return "远程";
        case "FUNCTION":
          return "函数";
      }
      return "";
    },
    getParamsDisplay(params) {
      const paramList = [];
      (params || []).forEach(item => {
        paramList.push({
          "__sid__": '' + item.id,
          "name": (item.name || ""),
          "value": (item.value || "")
        });
      });
      return JSON.stringify(paramList);
    },
    arrowButtonClick($event, item) {
      const el = $event.currentTarget.parentElement.parentElement;
      toggleClass(el, "engine-datapool-list-item-unfold");
    },
    toggleClass(el, className) {
      toggleClass(el, className);
    }
  }
}
</script>
<style lang="scss">
  @import "./scss/datapool.scss";
</style>
