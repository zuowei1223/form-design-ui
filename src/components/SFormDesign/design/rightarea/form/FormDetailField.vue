<template>
  <div class="lc-detail-manage">
    <div class="list-group">
      <div class="title-content">
        <span class="title">显示的字段</span>
      </div>
      <div class="vs-list vs-list-thin">
        <draggable class="ve-sortable vs-list-box" group="SelectConf" :animation="340" :list="activeData.__config__.children">
          <div v-for="(item, index) in activeData.__config__.children" :key="item.id" class="ve-sortable-card">
            <div class="vs-listitem">
              <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
              </div>
              <div class="vs-listitem-body">
                <ul class="vs-list-title">
                  <li class="vs-text-control" style="width: 100%;">
                    <el-input
                      v-model="item.__field__.__path_label__"
                      :disabled="true"
                      type="text"
                      size="mini"
                      class="ve-input"
                    />
                    <div class="engine-field-foot" />
                  </li>
                  <!--<li class="vs-text-control" style="width: 50%;">
                    <el-input v-model="item.__field__.__path_name__"
                              :disabled="true"
                              type="text"
                              size="mini"
                              class="ve-input"></el-input>
                    <div class="engine-field-foot"></div>
                  </li>-->
                </ul>
              </div>
              <div class="vs-listitem-icon-actions" style="width: 40px;">
                <el-button type="text" class="vs-list-icon" @click="handleDelete(item)"><i class="el-icon-delete" /></el-button>
              </div>
            </div>
          </div>
        </draggable>
      </div>
      <div v-if="activeData.__config__.children.length === 0" class="draggable">
        <div class="empty drag-item" draggable="false" style=""><span>暂无数据</span></div>
      </div>
    </div>
  </div>
</template>
<script>
import draggable from 'vuedraggable'

export default {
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
      required: true,
      type: Object
    }
  },
  data() {
    return {}
  },
  methods: {
    handleDelete(item) {
      const list = this.activeData.__config__.children
      const index = list.findIndex(e => e.__field__.id === item.__field__.id)
      if (index > -1) {
        list.splice(index, 1)
      }
    }
  }
}
</script>
