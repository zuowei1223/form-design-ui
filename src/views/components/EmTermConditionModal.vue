<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="1180px"
    custom-class="fx-dialog my-term-con-modal"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">设置应用场景</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="height: 100%;">
        <div class="term-left">
          <div class="vs-list-title">
            表头
            <el-button type="text" style="flex: 1; text-align: right;" @click="handleAddItem">新增</el-button>
          </div>
          <div class="vs-list">
            <draggable
              class="ve-sortable vs-list-box"
              group="SGridColumnsGroup"
              :animation="340"
              :list="conList"
            >
              <div
                v-for="item in conList"
                :key="item.id"
                class="vs-list-item"
              >
                <div class="vs-drag-button" draggable="true" style="width: 20px;" @click.stop>
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div style="flex: 1">
                  <el-radio v-model="selectRadio" :label="item.id" size="mini" class="con-radio" />
                  <el-button
                    type="text"
                    :class="['con-label', item.enabled ? 'enabled' : 'disabled']"
                    @click.stop="handleEditItem(item)"
                  >{{ item.name }}</el-button>
                </div>
                <div draggable="true" style="width: 20px; cursor: pointer;" @click.stop="handleDeleteItem(item)">
                  <svg-icon slot="reference" class-name="ve-svgicon" icon-class="vs-action-delete" />
                </div>
              </div>
            </draggable>
          </div>
        </div>
        <div class="split" />
        <div class="term-center">
          <EmTermCondition v-if="conVisible && conObject" :con-entity="conObject" :field-object="fieldObject" />
        </div>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" :disabled="!isLoaded" @click="onSave()">保存修改</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { nanoid } from "@/utils"
import draggable from "vuedraggable"
import { Loading } from "element-ui";
import TermConditionFilterApi from "@/api/data/TermConditionFilterApi";
import EmTermCondition from "@/views/components/EmTermCondition";
import FormFieldApi from "@/api/metadata/FormFieldApi";

let loading

export default {
  name: 'EmTermConditionModal',
  components: {
    draggable,
    EmTermCondition
  },
  props: {
    formCode: {
      type: String,
      required: true
    },
    layoutId: {
      type: String,
      default: null
    },
    isDesign: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      conList: [],
      loading: false,
      conVisible: false,
      conObject: null,
      selectRadio: null,
      fieldObject: {
        auditFieldList: [],
        formFieldList: []
      }
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      this.page = {}
      loading = Loading.service({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      if (this.isDesign) {
        // 设计器
        TermConditionFilterApi.queryByDesign(this.formCode, this.layoutId).then(res => {
          this.conList = res.data.rows || []
          this.conList.forEach(x => {
            if (x.content) {
              x.conData = JSON.parse(x.content)
            }
          })
          this.loadTreeField()
        }).catch(() => {
          loading.close()
        })
      } else {
        // 应用内
        // is design
        TermConditionFilterApi.queryByOwner(this.formCode, this.layoutId).then(res => {
          this.conList = res.data.rows || []
          this.conList.forEach(x => {
            if (x.content) {
              x.conData = JSON.parse(x.content)
            }
          })
          this.loadTreeField()
        }).catch(() => {
          loading.close()
        })
      }
    },
    loadTreeField() {
      FormFieldApi.getFieldTree(this.formCode, 3).then(res => {
        this.fieldObject.auditFieldList = []
        this.fieldObject.formFieldList = this.getTreeList(res.data.children || [])
        this.isLoaded = true
        loading.close()
      }).catch(() => {
        loading.close()
      })
    },
    getTreeList(list, parent) {
      list.forEach(item => {
        const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
        const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
        Object.assign(item, {
          __path_name__: path_name,
          __path_label__: path_label
        })
        if (item.name === 'auditorId') {
          this.fieldObject.auditFieldList.push(item)
        }
        if (item.children && item.children.length > 0) {
          this.getTreeList(item.children, item)
        }
      })
      return list
    },
    handleAddItem() {
      this.conVisible = false
      this.conObject = {
        id: nanoid(),
        code: null,
        name: "新建查询",
        content: null,
        conData: {
          conFilter: {
            isAudited: false,
            auditField: null,
            auditFieldName: ''
          },
          conList: [],
          felContent: ''
        }
      }
      this.selectRadio = this.conObject.id
      this.conList.push(this.conObject)
      this.$nextTick(() => {
        this.conVisible = true
      })
    },
    handleEditItem(item) {
      this.conVisible = false
      this.conObject = item
      this.selectRadio = this.conObject.id
      this.$nextTick(() => {
        this.conVisible = true
      })
    },
    handleDeleteItem(item) {
      // 是否删除
      if (item.id.length >= 32) {
        TermConditionFilterApi.deleteById(item.id).then(res => {
          if (res.data.success) {
            this.$message.success('删除成功')
            // remove
            const index = this.conList.findIndex(x => x.id === item.id)
            if (index >= 0) {
              this.conList.splice(index, 1)
            }
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
          this.conVisible = false
          this.conObject = null
          this.selectRadio = null
        })
      } else {
        const index = this.conList.findIndex(x => x.id === item.id)
        if (index >= 0) {
          this.conList.splice(index, 1)
        }
        this.conVisible = false
        this.conObject = null
        this.selectRadio = null
      }
    },
    onSave() {
      // 保存列表
      this.conList.forEach(x => {
        x.content = JSON.stringify(x.conData)
      })
      if (this.isDesign) {
        TermConditionFilterApi.saveByDesign(this.formCode, this.layoutId, this.conList).then(res => {
          if (res.data.success) {
            // save success
            this.$message.success('保存成功')
            this.$emit('change')
            this.onClose()
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      } else {
        TermConditionFilterApi.saveByOwner(this.formCode, this.layoutId, this.conList).then(res => {
          if (res.data.success) {
            // save success
            this.$message.success('保存成功')
            this.$emit('change')
            this.onClose()
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      }
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style lang="scss">
  .my-term-con-modal {
    height: 85vh;
    display: flex;
    flex-direction: column;

    .el-dialog__body {
      position: relative;
      height: calc(100% - 100px);

      .fx-body-wrap {
        height: 100%;
        max-height: 100%;
        padding: 0;

        .fx-body-inner {
          width: 100%;
          display: flex;
          padding: 0;

          .term-left {
            width: 220px;
            height: 100%;
            display: flex;
            flex-direction: column;
            background: #F7F7F7;
            /*border: 1px solid #E5E5E5;*/

            .vs-list-title {
              padding: 0 10px;
              display: flex;
              align-items: center;
            }

            .vs-list {
              flex: 1;
              padding: 5px;
              background: #fff;

              ul {
                margin-bottom: 0;
              }

              .vs-list-box  {
                display: flex;
                flex-direction: column;
              }

              .vs-drag-button {
                cursor: move;
              }

              .vs-list-item {
                flex: 1;
                display: flex;
                border: 1px dashed #ccc;
                height: 36px;
                line-height: 40px;
                margin: 5px;

                .con-radio {
                  margin-right: 5px;

                  .el-radio__label {
                    display: none;
                  }
                }

                .con-label {
                  &.disabled {
                    color: #f80000
                  }
                }
              }
            }
          }

          .split {
            width: 3px;
            background: #c6dcfc;
          }

          .term-center {
            position: relative;
            flex: 1;
            padding: 0;
            background: #ffffff;
            /*border: 1px solid #E5E5E5;*/
          }
        }
      }
    }

    .flow-condition {
      height: 100%;
      width: 100%;
    }
  }
</style>
