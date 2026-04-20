<template>
  <transition name="el-drawer-fade">
    <div v-if="visible" class="engine-datapool-form-wrap engine-datapool-form-wrap-edit">
      <div class="engine-datapool-form-wrap-title">
        <div>编辑数据源</div>
        <div class="engine-datapool-form-button-group">
          <div class="ve-icon-button ve-icon-button-default">
            <svg-icon class-name="ve-icon-button ve-icon-button-default" icon-class="lt-close" @click="onClose" />
          </div>
        </div>
      </div>
      <div class="engine-datapool-form-wrap-content">
        <div class="engine-datapool-remote-form engine-datapool-form">
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head">
              <a class="ve-field-title" target="_blank" rel="noopener noreferrer" title="不能使用 javascript 关键字">
                <b class="ve-word">名</b><b class="ve-word">称</b>
              </a>
            </div>
            <div class="ve-field-body">
              <div class="ve-text-control" title="只能包含数字字母及下划线">
                <input v-model="editingItem.name" class="ve-input" placeholder="只能包含数字字母及下划线" type="text">
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head"><span class="ve-field-title"><b class="ve-word">描</b><b class="ve-word">述</b></span></div>
            <div class="ve-field-body">
              <div class="ve-text-control"><input v-model="editingItem.description" class="ve-input" placeholder="请输入" type="text"></div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-block-field">
            <div class="ve-field-head"><span class="ve-field-title">远程代码</span></div>
            <div class="ve-field-body">
              <div class="ve-bool-control ve-on">
                <el-input :value="remoteDisplay" type="textarea" :rows="5" :readonly="true" resize="none" />
              </div>
              <el-button type="text" size="mini" class="engine-datapool-block-variable-icon" @click="handleGroovyCode">
                <i class="el-icon-edit" />
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <AplListModal v-if="jsCoder" :visible.sync="jsCoder" :form-id="entity.form.id" lang="Javascript" name-space="Datasource" @select="onJsCoder" />
      <AplListModal v-if="groovyCoder" :visible.sync="groovyCoder" :form-id="entity.form.id" lang="Groovy" name-space="Datasource" @select="onGroovyCoder" />
    </div>
  </transition>
</template>
<script>
import AplListModal from "@/views/admin/apl/AplListModal";

export default {
  name: "DatapoolFunc",
  components: {
    AplListModal
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    editingItem: {
      required: true,
      type: Object
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    entity: {
      required: true,
      type: Object
    },
    crudAction: {
      type: String,
      default: 'add'
    }
  },
  data() {
    return {
      isLoaded: false,
      jsCoder: false,
      groovyCoder: false
    }
  },
  computed: {
    header() {
      return this.crudAction === 'add' ? '添加数据源' : '编辑数据源'
    },
    jsDisplay() {
      const func = this.editingItem && this.editingItem.jsFunc || undefined
      if (func) {
        return `${func.code_lang} Call: ${func.apl_rtn || 'Void'} ${func.name}()`
      }
      return ''
    },
    remoteDisplay() {
      const func = this.editingItem && this.editingItem.remoteFunc || undefined
      if (func) {
        return `${func.code_lang} Call: ${func.apl_rtn || 'Void'} ${func.name}()`
      }
      return ''
    }
  },
  mounted() {
    this.isLoaded = true
  },
  methods: {
    handleJsCode() {
      this.jsCoder = true
    },
    onJsCoder(aplObject) {
      this.$set(this.editingItem, "jsFunc", {
        id: aplObject.id,
        name: aplObject.name,
        apl_rtn: aplObject.apl_rtn,
        code_lang: aplObject.code_lang
      })
      console.log(aplObject)
    },
    handleGroovyCode() {
      this.groovyCoder = true
    },
    onGroovyCoder(aplObject) {
      if (aplObject && aplObject.id) {
        this.$set(this.editingItem, "remoteFunc", {
          id: aplObject.id,
          name: aplObject.name,
          apl_rtn: aplObject.apl_rtn,
          code_lang: aplObject.code_lang
        })
      }
    },
    onClose() {
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    },
    nextDpId() {
      let id = 0;
      this.editingItem.params.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    }
  }
}
</script>
<style lang="scss">
  .engine-datapool {
    .engine-datapool-form-wrap {

      .el-button {
        padding: 0;
      }

      .engine-datapool-block-variable-icon {
        position: absolute;
        right: 10px;
        top: 2px;

        svg, i {
          width: 24px;
          height: 24px;
        }

        i {
          font-size: 16px;
          line-height: 24px;
          text-align: center;
        }
      }

      .engine-datapool-form-data-process-title {
        height: 28px;
        background: var(--color-block-background-light, rgba(31, 56, 88, 0.04));
        border-top: 1px solid var(--color-line-normal, rgba(31, 56, 88, 0.1));
        border-bottom: 1px solid var(--color-line-normal, rgba(31, 56, 88, 0.1));
        display: flex;
        align-items: center;
        padding-left: 10px;
        position: relative;

        .engine-datapool-form-data-process-title-icon {
          position: absolute;
          right: 10px;
          width: 14px;
        }
      }

      .engine-datapool-form-data-process-content {
        padding: 10px;
      }

      .engine-datapool-form-data-process-content-empty {
        text-align: center;
        color: rgba(0, 0, 0, 0.4);
        padding: 10px 0;
      }

      .engine-datapool-form-data-process-remove {
        position: absolute;
        right: 10px;
        top: 6px;
      }

      .engine-datapool-form {
        .ve-field.ve-block-field {
          .ve-field-body {
            margin: 10px;
          }
        }
      }

      .ve-code-control {
        .react-monaco-editor-container {
          min-height: 150px;
          height: 100%;
          width: 100%;
          background: transparent;
        }
      }
    }
  }
</style>
