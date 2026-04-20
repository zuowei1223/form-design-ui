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
    custom-class="fx-apl-dialog-v2 report-builder-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header" />
    <div class="fx-detail fx-object-detail" style="min-height: 40vh;">
      <div class="fx-layout fx-frame-layout fx-object-detail__iframe">
        <div class="fx-layout__row header">
          <div class="header-row">
            <div class="info-group">
              <span class="head__code">配置报表内容
                <span style="padding-left: 10px; font-size: 12px; color: #91a1b7;">Report Advanced Builder V6.1.0</span>
              </span>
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
        <div class="fx-layout__row main" style="display: inline-block">
          <div v-if="isLoaded && entity" class="report-builder">
            <div class="nav">
              <el-tabs v-model="activeTab" stretch size="mini" aria-setsize="mini" style="height:100%;">
                <el-tab-pane label="主表" name="master">
                  <MainField ref="FieldTree" :entity="entity" style="height: 100%;" @checked="onCheckField" />
                </el-tab-pane>
                <el-tab-pane label="明细表" name="detail">
                  <DetailField ref="DetailTree" :entity="entity" style="height: 100%;" @checked="onCheckField" />
                </el-tab-pane>
              </el-tabs>
            </div>
            <div class="center">
              <div class="sql-view">
                <div class="select sql-section">
                  <div class="key-words">
                    <div class="key-name left bold"><el-radio v-model="sectionName" label="Select">SELECT</el-radio></div>
                    <div class="distinct" @click="distinctChange">
                      <span v-if="entity.distinct===true" class="active">Distinct</span>
                      <span v-else class="inactive">&lt;Distinct&gt; </span>
                    </div>
                  </div>
                  <div class="field-content">
                    <div v-for="(item, index) in selectFieldList" :key="index" class="field">
                      <div class="function" />
                      <div class="table-name">{{ item.l_table_alias }}.</div>
                      <div class="name">{{ item.l_field_alias }}</div>
                      <div class="key-name">AS</div>
                      <div class="name">{{ item.l_field_alias }}</div>
                      <div v-if="index !== selectFieldList.length - 1" class="comma">,</div>
                      <div class="comment">// {{ item.l_field_comments }}</div>
                    </div>
                  </div>
                </div>
                <div class="from sql-section">
                  <div class="key-words">
                    <div class="key-name bold"><el-radio v-model="sectionName" label="From">FROM</el-radio></div>
                  </div>
                  <div class="from-content">
                    <div class="from">
                      <div class="table-name">{{ entity.form.tableName }}</div>
                      <div class="key-name">AS</div>
                      <div class="alias">t</div>
                      <div class="comment">// {{ entity.form.name }}</div>
                    </div>
                    <div v-for="(item, index) in joinTableList" :key="index" class="join">
                      <div class="key-name bold">INNER JOIN</div>
                      <div class="table-name">{{ item.form.code }}</div>
                      <div class="key-name">AS</div>
                      <div class="alias">{{ item.alias_path }}</div>
                      <div class="key-name">ON</div>
                      <div class="l-field">{{ item.alias_path }}.id</div>
                      <div class="op">=</div>
                      <div class="r-field">{{ item.field.column_name }}</div>
                    </div>
                  </div>
                </div>
                <div class="where sql-section">
                  <div class="key-words">
                    <div class="key-name bold"><el-radio v-model="sectionName" label="Where">WHERE</el-radio></div>
                    <div style="color: #333; font-weight:normal; padding-left: 5px;">1=1</div>
                  </div>
                  <div class="where-content">
                    <div v-for="(item, index) in whereFieldList" :key="index" class="and">
                      <div class="key-name bold">AND</div>
                      <!--<div class="l-table">p.</div>-->
                      <div class="l-field">{{ item.alias_path }}.id</div>
                      <div class="op">{{ item.op }}</div>
                      <div class="r-field">{{ item.alias_path }}.id</div>
                    </div>
                  </div>
                </div>
                <div class="group-by">
                  <div class="key-words">
                    <div class="key-name bold"><el-radio v-model="sectionName" label="Group">GROUP BY</el-radio></div>
                  </div>
                  <div class="group-content">
                    <div v-for="(item, index) in groupFieldList" :key="index" class="field">
                      <div class="name">{{ item.l_field_alias }}</div>
                      <div v-if="index !== groupFieldList.length - 1" class="comma">,</div>
                      <div class="comment">// {{ item.l_field_comments }}</div>
                    </div>
                  </div>
                </div>
                <div class="having">
                  <div class="key-words">
                    <div class="key-name bold"><el-radio v-model="sectionName" label="Having">HAVING</el-radio></div>
                  </div>
                  <div class="having-content">
                    <div v-for="(item, index) in havingFieldList" :key="index" class="field">
                      <div class="name">{{ item.l_field.name }}</div>
                      <div v-if="index !== havingFieldList.length - 1" class="comma">,</div>
                      <div class="comment">// {{ item.l_field_comments }}</div>
                    </div>
                  </div>
                </div>
                <div class="order-by">
                  <div class="key-words">
                    <div class="key-name bold"><el-radio v-model="sectionName" label="Order">ORDER BY</el-radio></div>
                  </div>
                  <div class="order-content">
                    <div v-for="(item, index) in orderFieldList" :key="index" class="field">
                      <div class="name">{{ item.l_field.name }}</div>
                      <div v-if="index !== orderFieldList.length - 1" class="comma">,</div>
                      <div class="comment">// {{ item.l_field_comments }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button type="primary" size="mini" @click="onSubmit">保存</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import MainField from "./MainField"
import DetailField from "./DetailField";

export default {
  components: {
    MainField,
    DetailField
  },
  props: {
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      default: () => {
      }
    },
    isDrawer: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      activeTab: 'master',

      lang: 'sql',
      fullscreen: false,
      currentTab: 'form',

      code: '',
      codeCommand: null,
      codeFuncName: null,
      codeVisible: false,

      sqlRunner: false,

      sectionName: 'Select',
      joinTableList: [],

      selectFieldList: [],
      groupFieldList: [],
      orderFieldList: [],
      havingFieldList: [],
      whereFieldList: []
    }
  },
  watch: {
    sectionName() {
      // 清除选项
      this.$refs.FieldTree.resetChecked()
      this.$refs.DetailTree.resetChecked()
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.$set(this.entity, 'distinct', !!this.entity.distinct)
      this.isLoaded = true
    },
    distinctChange() {
      this.entity.distinct = !this.entity.distinct
    },
    onCheckField(field, joinTables, checked, isDetail) {
      const that = this
      // 生成 join
      joinTables.forEach(t => {
        if (that.joinTableList.findIndex(x => x.alias_path === t.alias_path) === -1) {
          that.joinTableList.push(t)
        }
      })
      let list = []
      switch (that.sectionName) {
        case "Select":
          list = that.selectFieldList
          break
        case "Where":
          list = that.whereFieldList
          break
        case "Group":
          list = that.groupFieldList
          break
        case "Order":
          list = that.orderFieldList
          break
        case "Having":
          list = that.havingFieldList
          break
        case "From":
          return
      }
      if (checked) {
        const _data = {
          report: that.entity,
          l_field: field,
          l_table_alias: 't',
          l_field_alias: field.__path_name__,
          l_field_comments: field.__path_label__,
          r_field: null,
          r_table_alias: null,
          r_field_alias: null,
          r_field_comments: null,
          section: that.sectionName,
          op: null,
          r_is_field: false,
          r_value: null,
          func_name: null,
          sql_part: '',
          comments: null
        }
        if (that.sectionName === 'Where') {
          Object.assign(_data, {
            op: 'eq'
          })
        }
        const index = list.findIndex(x => x.l_field_alias === field.__path_name__)
        if (index === -1) {
          list.push(_data)
        } else {
          list.splice(index, 1, _data)
        }
      } else {
        const index = list.findIndex(x => x.l_field_alias === field.__path_name__)
        if (index > -1) {
          list.splice(index, 1)
        }
      }
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
    },
    onSubmit() {
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style lang="scss" scoped>
  .main {
    width: 100%;
    height: 100%;
  }

  .report-builder {
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex: 1;

    .nav {
      width: 20%;
      min-width: 260px;
      height: 100%;
      background: #fff;
    }

    .center {
      flex: 1;
      height: 100%;
      padding-left: 5px;

      .sql-view {
        height: 100%;
        background: #fff;
        border: 1px solid #eee;
        padding: 10px;
        display: block;
        text-align: left;
        overflow: auto;

        .sql-section {
          width: 100%;
        }

        .key-words {
          color: #006cff;
          font-weight: bold;
          display: flex;

          ::v-deep .el-radio__label {
            color: #006cff;
            font-weight: bold;
          }

          .left {
            float: left;
          }

          .distinct {
            padding: 0 5px;
            cursor: pointer;
            font-weight: normal;
            float: left;

            .inactive {
              color: #999;
            }
          }
        }

        .key-name {
          color: #006cff;
        }

        .comment {
          color: #999;
        }

        .bold {
          font-weight: bold;
        }

        .field-content,
        .from-content,
        .where-content,
        .having-content,
        .group-content,
        .order-content {
          display: flex;
          flex-direction: column;
          padding: 3px 40px;

          .field {
            padding: 1px 0;

            div {
              padding-right: 5px;
              float: left;
            }
          }
        }

        .from-content {
          .from,
          .join {
            display: flex;
            padding: 1px 0;

            div {
              padding-right: 5px;
            }
          }
        }

        .where-content {
          .and {
            display: flex;
            padding: 1px 0;

            div {
              padding-right: 5px;
            }
          }
        }
      }
    }
  }

  ::v-deep {
    .report-builder-dialog {
      .report-builder {
        height: 60vh;
      }

      &.is-fullscreen {
        .main {
          height: 100vh;
          max-height: 100vh;
        }

        .report-builder {
          height: 100%;
        }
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
