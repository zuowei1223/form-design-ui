<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="false"
    :fullscreen="fullscreen"
    width="90%"
    top="0"
    custom-class="fx-apl-dialog-v2"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header" />
    <div class="fx-detail fx-object-detail">
      <div class="fx-layout fx-frame-layout fx-object-detail__iframe">
        <div class="fx-layout__row header">
          <div class="header-row">
            <div class="info-group">
              <span class="head__code">SQL执行<span style="padding-left: 10px; font-size: 12px; color: #91a1b7;">查看执行结果</span></span>
            </div>
            <div class="operation-group">
              <div class="fx-control-buttons">
                <el-button
                  size="mini"
                  type="text"
                  circle
                  :title="fullscreen ? '恢复窗口' : '最大化'"
                  :icon="fullscreen ? 'el-icon-copy-document' : 'el-icon-full-screen'"
                  @click="onFullScreen"
                />
                <el-button size="mini" type="text" circle title="关闭窗口" icon="el-icon-close" @click="onClose" />
              </div>
            </div>
          </div>
        </div>
        <div v-if="isLoaded" class="fx-layout__row main my-sql-runner-dialog">
          <el-tabs v-model="currentTab" stretch style="width: 100%;">
            <el-tab-pane label="SQL执行结果" name="result">
              <el-table
                :data="tableData"
                size="mini"
                border
                style="width: 100%;height:100%;"
              >
                <el-table-column label="#" width="50" type="index" />
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="参数" name="params">
              <el-table
                :data="params"
                size="mini"
                border
                style="width: 100%;height:100%;"
              >
                <el-table-column label="#" width="50" type="index" />
                <el-table-column label="参数名称" prop="name" />
                <el-table-column label="类型" prop="type">
                  <template slot-scope="scope">
                    {{ getInputType(scope.row.type) }}
                  </template>
                </el-table-column>
                <el-table-column label="Like" prop="isLike">
                  <template slot-scope="scope">{{ scope.row.isLike === true ? '是' : '' }}</template>
                </el-table-column>
                <el-table-column label="参数说明" prop="description" />
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="查询结果数据结构" name="struct">
              <el-table
                :data="[]"
                size="mini"
                border
                style="width: 100%;height:100%;"
              >
                <el-table-column label="#" width="50" type="index" />
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div class="fx-layout__row footer">
          <el-button type="primary" size="mini">刷新</el-button>
          <el-button type="default" size="mini" @click="onClose">返回</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import { getInputType } from "@/components/SFormDesign/config/Data";

export default {
  components: {},
  props: {
    title: {
      type: String,
      default: '查看SQL运行结果'
    },
    sql: {
      type: String,
      default: ''
    },
    params: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isLoaded: false,
      fullscreen: true,
      currentTab: 'result',

      tableData: []
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = true
    },
    getInputType(type) {
      const inputType = getInputType(type)
      return inputType && inputType.label || ""
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    onSubmit() {
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
    }
  }
}
</script>
<style lang="scss" scoped>
  .my-sql-runner-dialog {

    ::v-deep.el-tabs {

      .el-tabs__header {
        height: 40px;
      }

      .el-tabs__content {
        height: calc(100% - 40px);

        .el-tab-pane {
          height: 100%;
        }
      }
    }
  }
</style>
