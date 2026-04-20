<template>
  <transition name="el-drawer-fade" @enter="onOpened">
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
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head">
              <a class="ve-field-title" target="_blank" rel="noopener noreferrer" title="是否在页面加载前自动加载数据">
                <b class="ve-word">自</b><b class="ve-word">动</b><b class="ve-word">加</b><b class="ve-word">载</b>
              </a>
            </div>
            <div class="ve-field-body">
              <div class="ve-bool-control ve-on">
                <el-switch v-model="editingItem.autoLoad" />
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head">
              <a class="ve-field-title" target="_blank" rel="noopener noreferrer" title="加载方式">
                <b class="ve-word">加</b><b class="ve-word">载</b><b class="ve-word">方</b><b class="ve-word">式</b>
              </a>
            </div>
            <div class="ve-field-body">
              <el-radio-group v-model="editingItem.requestFlow" class="ve-choice-control ve-compact">
                <el-radio-button label="serial" class="ve-option" data-tip="所有串行数据源从上到下执行">串行</el-radio-button>
                <el-radio-button label="parallel" class="ve-option" data-tip="所有并行数据源同时执行">并行</el-radio-button>
              </el-radio-group>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head">
              <span class="ve-field-title">
                <b class="ve-word">请</b><b class="ve-word">求</b><b class="ve-word">地</b><b class="ve-word">址</b>
              </span>
            </div>
            <div class="ve-field-body">
              <div class="ve-text-control">
                <textarea v-model="editingItem.url" class="ve-input" rows="3" />
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head">
              <span class="ve-field-title">
                <b class="ve-word">请</b><b class="ve-word">求</b><b class="ve-word">方</b><b class="ve-word">法</b>
              </span>
            </div>
            <div class="ve-field-body">
              <el-radio-group v-model="editingItem.method" class="ve-choice-control ve-compact">
                <el-radio-button label="GET" class="ve-option" data-tip="GET">GET</el-radio-button>
                <el-radio-button label="POST" class="ve-option" data-tip="GET">POST</el-radio-button>
                <el-radio-button label="PUT" class="ve-option" data-tip="GET">PUT</el-radio-button>
                <el-radio-button label="DELETE" class="ve-option" data-tip="GET">DELETE</el-radio-button>
              </el-radio-group>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-block-field">
            <div class="ve-field-head">
              <span class="ve-field-title">请求参数</span><i class="ve-icon-tip">
                <el-tooltip popper-class="action-tips" content="URL 请求参数，等价于：?a=1&amp;b=2；如果使用变量模式，格式为：{key1: value1, key2: value2}" placement="top">
                  <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                </el-tooltip>
              </i>
            </div>
            <div class="ve-field-body">
              <div title="使用变量" class="ve-icon-button ve-icon-button-default engine-datapool-block-variable-icon ">
                <svg-icon icon-class="action-formula" class-name="svg-icon" />
              </div>
              <div class="vs-list vs-list-thin">
                <draggable class="ve-sortable vs-list-box" group="SRequestParamsGroup" :animation="340" :list="editingItem.params">
                  <div v-for="item in editingItem.params" :key="item.id" :data-id="item.id" class="ve-sortable-card">
                    <div class="vs-listitem">
                      <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                      </div>
                      <div class="vs-listitem-body" style="margin-right: 45px;">{{ getParamDisplay(item) }}</div>
                      <div class="vs-listitem-actions">
                        <el-popover
                          placement="left-start"
                          width="320"
                          trigger="click"
                          popper-class="ve-popup ve-align-left ve-visible-normal"
                        >
                          <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="closeParamPopup(item)">
                            <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
                          </div>
                          <param-popup :param="item" />
                          <div slot="reference" :ref="'paramElEdit' + item.id" class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
                            <svg-icon icon-class="vs-action-edit" class-name="ve-svgicon" />
                          </div>
                        </el-popover>
                        <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除">
                          <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="paramItemDelete(item)" />
                        </div>
                      </div>
                    </div>
                  </div>
                </draggable>
                <div>
                  <div class="vs-list-buttons">
                    <button class="vs-code-button" @click="addParamItem">添加一项</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="ve-field ve-block-field">
            <div class="ve-field-head"><span class="ve-field-title">是否发送请求</span>
              <a class="ve-icon-tip" rel="noopener noreferrer">
                <el-tooltip popper-class="action-tips" content="每次调用的请求前会执行该语句，可以使用变量动态控制是否请求" placement="top">
                  <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                </el-tooltip>
              </a>
            </div>
            <div class="ve-field-body">
              <div class="ve-bool-control ve-on">
                <el-switch v-model="editingItem.isSendRequest" />
              </div>
              <div title="使用变量" class="ve-icon-button ve-icon-button-default engine-datapool-block-variable-icon ">
                <svg-icon icon-class="action-formula" class-name="svg-icon" />
              </div>
            </div>
          </div>
          <div class="engine-datapool-form-data-process">
            <div class="engine-datapool-form-data-process-title">数据处理
              <span class="engine-datapool-form-data-process-title-icon">
                <el-dropdown @command="handleEventsCommand">
                  <div title="添加数据处理函数" class="ve-icon-button ve-icon-button-default">
                    <svg-icon icon-class="action-plus-o" class-name="ve-svgicon" />
                  </div>
                  <el-dropdown-menu slot="dropdown" class="engine-datapool-popup-content">
                    <el-dropdown-item command="events_willFetchAdd">请求发送前处理函数（willFetch）</el-dropdown-item>
                    <el-dropdown-item command="events_fitAdd">请求返回时的数据适配（fit）</el-dropdown-item>
                    <el-dropdown-item command="events_didFetchAdd">请求完成回调函数（didFetch）</el-dropdown-item>
                    <el-dropdown-item command="events_onErrorAdd">请求错误处理函数（onError）</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </span>
            </div>
            <div class="engine-datapool-form-data-process-content">
              <p v-if="!hideEventsEmpty" class="engine-datapool-form-data-process-content-empty">默认使用全局配置，你也可点击加号添加该数据源的处理函数</p>
              <div v-if="editingItem.events.willFetch === true" class="ve-field ve-block-field">
                <div class="ve-field-head">
                  <span class="ve-field-title">请求发送前处理函数（willFetch）</span>
                  <a class="ve-icon-tip" target="_blank" rel="noopener noreferrer">
                    <el-tooltip popper-class="action-tips" content="每次发送请求前会执行的参数，函数接收一个参数 vars，里面存储了需要发送的请求参数" placement="top">
                      <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                    </el-tooltip>
                  </a>
                </div>
                <div class="ve-field-body">
                  <div class="ve-icon-button ve-icon-button-default engine-datapool-form-data-process-remove" @click="events_willFetchRemove">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-code-control ve-outline">
                    <span v-if="!eventsEditor.willFetchCoder" class="loading">编辑器初始化中...</span>
                    <div ref="willFetchCoder" class="react-monaco-editor-container" style="width: 100%;" />
                  </div>
                </div>
              </div>
              <div v-if="editingItem.events.fit === true" class="ve-field ve-block-field">
                <div class="ve-field-head">
                  <span class="ve-field-title">请求返回时的数据适配（fit）</span>
                  <a class="ve-icon-tip" target="_blank" rel="noopener noreferrer">
                    <el-tooltip popper-class="action-tips" content="用于对远程返回的数据进行格式处理" placement="top">
                      <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                    </el-tooltip>
                  </a>
                </div>
                <div class="ve-field-body">
                  <div class="ve-icon-button ve-icon-button-default engine-datapool-form-data-process-remove" @click="events_fitRemove">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-code-control ve-outline">
                    <span v-if="!eventsEditor.fitCoder" class="loading">编辑器初始化中...</span>
                    <div ref="fitCoder" class="react-monaco-editor-container" style="width: 100%;" />
                  </div>
                </div>
              </div>
              <div v-if="editingItem.events.didFetch === true" class="ve-field ve-block-field">
                <div class="ve-field-head">
                  <span class="ve-field-title">请求完成回调函数（didFetch）</span>
                  <a class="ve-icon-tip" target="_blank" rel="noopener noreferrer">
                    <el-tooltip popper-class="action-tips" content="完成数据请求之后的回调函数，参数 content 为成功响应之后返回的结果对象" placement="top">
                      <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                    </el-tooltip>
                  </a>
                </div>
                <div class="ve-field-body">
                  <div class="ve-icon-button ve-icon-button-default engine-datapool-form-data-process-remove" @click="events_didFetchRemove">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-code-control ve-outline">
                    <span v-if="!eventsEditor.didFetchCoder" class="loading">编辑器初始化中...</span>
                    <div ref="didFetchCoder" class="react-monaco-editor-container" style="width: 100%;" />
                  </div>
                </div>
              </div>
              <div v-if="editingItem.events.onError === true" class="ve-field ve-block-field">
                <div class="ve-field-head">
                  <span class="ve-field-title">请求错误处理函数（onError）</span>
                  <a class="ve-icon-tip" target="_blank" rel="noopener noreferrer">
                    <el-tooltip popper-class="action-tips" content="远程接口报错时的统一处理函数" placement="top">
                      <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                    </el-tooltip>
                  </a>
                </div>
                <div class="ve-field-body">
                  <div class="ve-icon-button ve-icon-button-default engine-datapool-form-data-process-remove" @click="events_onErrorRemove">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-code-control ve-outline">
                    <span v-if="!eventsEditor.onErrorCoder" class="loading">编辑器初始化中...</span>
                    <div ref="onErrorCoder" class="react-monaco-editor-container" style="width: 100%;" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>
<script>
import draggable from "vuedraggable";
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";
import RequestEvents from "@/components/SFormDesign/config/RequestEvents";
import ParamPopup from "@/components/SFormDesign/design/leftarea/ui/ParamPopup";

let beautifier;

export default {
  components: {
    draggable,
    ParamPopup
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
    crudAction: {
      type: String,
      default: 'add'
    }
  },
  data() {
    return {
      isLoaded: false,
      showExample: false,
      monacoEditor: null,
      eventsEditor: {
        willFetchCoder: null,
        fitCoder: null,
        didFetchCoder: null,
        onErrorCoder: null
      }
    }
  },
  computed: {
    header() {
      return this.crudAction === 'add' ? '添加数据源' : '编辑数据源'
    },
    hideEventsEmpty() {
      const events = this.editingItem.events || {};
      return events.willFetch === true || events.fit === true || events.didFetch === true || events.onError === true;
    }
  },
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
      // this.initMonacoEditor();
      this.initEventsEditor();
    });
  },
  beforeDestroy() {
    this.monacoEditor = null;
  },
  methods: {
    addParamItem() {
      const id = this.nextDpId();
      this.editingItem.params.push({
        id: id,
        name: null,
        value: null
      });
    },
    paramItemDelete(paramItem) {
      const index = this.editingItem.params.findIndex(item => paramItem.id === item.id)
      if (index > -1) {
        if (paramItem.name && paramItem.value) {
          this.$confirm(`您确定删除数据源 ${paramItem.name} 吗？`, '提示', {
            confirmButtonText: ' 确 定 ',
            cancelButtonText: ' 取 消 ',
            type: 'warning'
          }).then(() => {
            this.editingItem.params.splice(index, 1)
          }).catch(() => {
          })
        } else {
          this.editingItem.params.splice(index, 1)
        }
      }
    },
    closeParamPopup(item) {
      const el = this.$refs['paramElEdit' + item.id];
      (el && el[0] || el).click();
    },
    getParamDisplay(item) {
      return item.name ? `${item.name}=${item.value || ''}` : '项目-' + item.id
    },
    initMonacoEditor() {
      this.isLoaded = false;
      this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.respDataCoder, "json", {
        lineNumbers: false
      });
      this.setMonacoValue();
      this.monacoEditor.onDidChangeModelContent(e => {
        this.editingItem.data = this.monacoEditor.getValue();
      });
      this.isLoaded = true;
    },
    initEventsEditor() {
      const events = this.editingItem.events || {}
      if (events.willFetch === true) {
        // 加载编辑器
        this.loadEventMonaco("willFetchCoder", "willFetchCode");
      }
      if (events.fit === true) {
        // 加载编辑器
        this.loadEventMonaco("fitCoder", "fitCode");
      }
      if (events.didFetch === true) {
        // 加载编辑器
        this.loadEventMonaco("didFetchCoder", "didFetchCode");
      }
      if (events.onError === true) {
        // 加载编辑器
        this.loadEventMonaco("onErrorCoder", "onErrorCode");
      }
    },
    setMonacoValue() {
      const codeStr = beautifier.js(this.editingItem.data, beautifierConf.js);
      this.monacoEditor.setValue(codeStr);
    },
    handleEventsCommand(command) {
      switch (command) {
        case "events_willFetchAdd":
          this.editingItem.events.willFetch = true;
          this.editingItem.events.willFetchCode = this.editingItem.events.willFetchCode || RequestEvents.willFetch;
          // 加载编辑器
          this.loadEventMonaco("willFetchCoder", "willFetchCode");
          break;
        case "events_fitAdd":
          this.editingItem.events.fit = true;
          this.editingItem.events.fitCode = this.editingItem.events.fitCode || RequestEvents.fit;
          // 加载编辑器
          this.loadEventMonaco("fitCoder", "fitCode");
          break;
        case "events_didFetchAdd":
          this.editingItem.events.didFetch = true;
          this.editingItem.events.didFetchCode = this.editingItem.events.didFetchCode || RequestEvents.didFetch;
          // 加载编辑器
          this.loadEventMonaco("didFetchCoder", "didFetchCode");
          break;
        case "events_onErrorAdd":
          this.editingItem.events.onError = true;
          this.editingItem.events.onErrorCode = this.editingItem.events.onErrorCode || RequestEvents.onError;
          // 加载编辑器
          this.loadEventMonaco("onErrorCoder", "onErrorCode");
          break;
      }
    },
    loadEventMonaco(ref, codeField) {
      this.$nextTick(() => {
        let $ref = this.$refs[ref];
        if ($ref) {
          $ref = $ref[0] || $ref;
          const editor = this.eventsEditor[ref] = this.eventsEditor[ref] || initMonaco($ref, "javascript", {
            lineNumbers: false
          });
          const codeStr = beautifier.js(this.editingItem.events[codeField] || "", beautifierConf.js);
          editor.setValue(codeStr);
          editor.onDidChangeModelContent(e => {
            this.editingItem.events[codeField] = editor.getValue();
          });
        }
      });
    },
    events_willFetchRemove() {
      this.editingItem.events.willFetch = false;
      this.editingItem.events.willFetchCode = undefined;
      this.eventsEditor.willFetchCoder = null;
    },
    events_fitRemove() {
      this.editingItem.events.fit = false;
      this.editingItem.events.fitCode = undefined;
      this.eventsEditor.fitCoder = null;
    },
    events_didFetchRemove() {
      this.editingItem.events.didFetch = false;
      this.editingItem.events.didFetchCode = undefined;
      this.eventsEditor.didFetchCoder = null;
    },
    events_onErrorRemove() {
      this.editingItem.events.onError = false;
      this.editingItem.events.onErrorCode = undefined;
      this.eventsEditor.onErrorCoder = null;
    },
    onOpened() {
      // this.initMonacoEditor();
      this.initEventsEditor();
    },
    onClose() {
      this.monacoEditor = null;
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
      .engine-datapool-block-variable-icon {
        position: absolute;
        right: 10px;
        top: 2px;

        svg {
          width: 24px;
          height: 24px;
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
