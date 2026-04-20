<template>
  <div v-bind="$attrs" class="lc-field lc-block-field" v-on="$listeners">
    <div class="lc-field-head">排序字段（属性：orders)</div>
    <div class="lc-field-body">
      <div class="lc-setter-mixed">
        <div class="vs-list">
          <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.sorts">
            <div v-for="column in activeData.sorts" :key="column.__path_name__" class="ve-sortable-card">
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
                        <el-select v-model="column.order" size="mini" placeholder="请输入">
                          <el-option label="升序" value="asc" />
                          <el-option label="降序" value="desc" />
                        </el-select>
                      </div>
                      <div class="engine-field-foot" />
                    </li>
                  </ul>
                </div>
                <div class="vs-listitem-actions">
                  <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="handleRemoveOrder(column)">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                  </div>
                </div>
              </div>
            </div>
          </draggable>
          <div style="right: 16px; top: 6px; transform: none; position: absolute;">
            <el-link style="line-height: 14px; color: #ff8000; font-size: 12px;" @click="handleAddOrder">设置排序字段</el-link>
          </div>
        </div>
      </div>
    </div>
    <EmFormField
      v-if="orderVisible===true"
      :visible.sync="orderVisible"
      :multiple="true"
      :is-leaf="true"
      :form-code="formCode"
      :columns="activeData.orders"
      @change="onAddOrder"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import EmFormField from "@/views/components/EmFormField";

export default {
  name: "SColumnFieldSort",
  components: {
    draggable,
    EmFormField
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      required: true
    },
    formCode: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      orderVisible: false
    }
  },
  mounted() {
    this.load();
  },
  methods: {
    load() {
    },
    handleAddOrder() {
      this.orderVisible = true
    },
    handleRemoveOrder(item) {
      const index = this.activeData.sorts.findIndex(e => e.__path_name__ === item.__path_name__)
      if (index > -1) {
        this.activeData.sorts.splice(index, 1)
        this.$nextTick(() => {
          this.onLoad()
        })
      }
    },
    onAddOrder(fields) {
      fields.forEach(item => {
        const index = this.activeData.sorts.findIndex(e => e.__path_name__ === item.__path_name__)
        if (index === -1) {
          this.activeData.sorts.push({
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
    }
  }
}
</script>
