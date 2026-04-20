<template>
  <div class="codeEditBox">
    <editor
      ref="codeEditor"
      v-model="codeStr"
      :options="editorOptions"
      @init="initEditor"
    />
  </div>
</template>
<script>
import Editor from './groovy';

export default {
  name: 'GroovyEditor',
  components: {
    Editor
  },
  props: {
    code: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      editor: null,
      codeStr: '',
      editorOptions: {
        // 设置代码编辑器的样式
        enableBasicAutocompletion: true, // 启用基本自动完成
        enableSnippets: true, // 启用代码段
        enableLiveAutocompletion: true, // 启用实时自动完成
        tabSize: 2, // 标签大小
        fontSize: 14, // 设置字号
        showPrintMargin: false // 去除编辑器里的竖线
      }
    };
  },
  mounted() {
    this.codeStr = this.code || ''
  },
  methods: {
    getValue() {
      this.codeStr = this.codeStr || ''
      return this.codeStr
    },
    formatCode() {
      return this.codeStr
    },
    getEditor() {
      return this.editor
    },
    initEditor(editor) {
      const me = this
      me.editor = editor

      this.codeStr = me.code || ''

      require('brace/theme/chrome')
      require('brace/mode/groovy')
      require('brace/snippets/groovy')
      require('brace/ext/language_tools')
      require('brace/ext/searchbox')
      require('brace/ext/beautify')
      me.editor.completers = [{
        getCompletions: function(editors, session, pos, prefix, callback) {
          me.setGroovyCompletions(editors, session, pos, prefix, callback)
        }
      }]
    },
    setGroovyCompletions(editor, session, pos, prefix, callback) {
      const data = [
        {
          meta: '函数主入口', caption: 'Fx', value: 'Fx', score: 1000, type: 'keyword'
        },
        {
          meta: '对象操作接口', caption: 'Fx.object', value: 'Fx.object', score: 1000
        },
        {
          meta: '获取单个对象',
          caption: 'Fx.object.get',
          value: 'Fx.object.get(/*必填：表单编码*/{formCode}, /*必填：对象ID*/{id})',
          score: 1000
        },
        {
          meta: '查找对象列表',
          caption: 'Fx.object.query',
          value: 'Fx.object.query(/*必填：表单编码*/{formCode}, SearchFilter[] filters, SearchOrder[] orders)',
          score: 1000
        },
        {
          meta: '插入对象',
          caption: 'Fx.object.insert',
          value: 'Fx.object.insert(/*必填：表单编码*/{formCode}, /*必填：对象Map*/ entity)',
          score: 1000
        },
        {
          meta: '更新对象',
          caption: 'Fx.object.update',
          value: 'Fx.object.update(/*必填：表单编码*/{formCode}, /*必填：对象ID*/{id}, /*必填：对象Map*/ entity)',
          score: 1000
        },
        {
          meta: '删除对象',
          caption: 'Fx.object.delete',
          value: 'Fx.object.delete(/*必填：表单编码*/{formCode}, /*必填：对象ID*/{id})',
          score: 1000
        },
        {
          meta: '数据操作接口', caption: 'Fx.dao', value: 'Fx.dao', score: 1000
        },
        {
          meta: '获取单个数据',
          caption: 'Fx.dao.get',
          value: 'Fx.dao.get(/*必填：表单编码*/{formCode}, /*必填：数据ID*/{id})',
          score: 1000
        },
        {
          meta: '插入数据',
          caption: 'Fx.dao.insert',
          value: 'Fx.data.insert(/*必填：表单编码*/{formCode}, /*必填：数据Map*/ entity)',
          score: 1000
        },
        {
          meta: '更新数据',
          caption: 'Fx.dao.update',
          value: 'Fx.data.update(/*必填：表单编码*/{formCode}, /*必填：数据ID*/{id}, /*必填：数据Map*/ entity)',
          score: 1000
        },
        {
          meta: '删除数据',
          caption: 'Fx.dao.delete',
          value: 'Fx.data.delete(/*必填：表单编码*/{formCode}, /*必填：数据ID*/{id})',
          score: 1000
        },
        {
          meta: '主数据', caption: 'Fx.data', value: 'Fx.data', score: 1000
        },
        {
          meta: '用户数据', caption: 'Fx.data.user', value: 'Fx.data.user', score: 1000
        },
        {
          meta: '获取单个用户数据',
          caption: 'Fx.data.user.get',
          value: 'Fx.data.user.get(/*必填：对象ID*/{id})',
          score: 1000
        },
        {
          meta: '角色数据', caption: 'Fx.data.role', value: 'Fx.data.role', score: 1000
        },
        {
          meta: '获取单个角色数据',
          caption: 'Fx.data.role.get',
          value: 'Fx.data.role.get(/*必填：对象ID*/{id})',
          score: 1000
        },
        {
          meta: '组织数据', caption: 'Fx.data.organ', value: 'Fx.data.organ', score: 1000
        },
        {
          meta: '获取单个组织数据',
          caption: 'Fx.data.organ.get',
          value: 'Fx.data.organ(/*必填：对象ID*/{id})',
          score: 1000
        },
        {
          mata: 'SQL', caption: 'Fx.sql', value: 'Fx.sql', score: 1000
        },
        {
          mata: 'SQL查询单个数据',
          caption: 'Fx.sql.get',
          value: 'Fx.sql.get(/*必填：SQL语句*/{sql}, /*参数Map*/{params})',
          score: 1000
        },
        {
          mata: 'SQL查询List数据',
          caption: 'Fx.sql.query',
          value: 'Fx.sql.query(/*必填：SQL语句*/{sql}, /*参数Map*/{params})',
          score: 1000
        },
        {
          mata: 'SQL新增更新删除',
          caption: 'Fx.sql.execute',
          value: 'Fx.sql.execute(/*必填：SQL语句*/{sql}, /*参数Map*/{params})',
          score: 1000
        },
        {
          mata: '函数接口', caption: 'Fx.function', value: 'Fx.function', score: 1000
        },
        {
          mata: '函数接口调用内部Groovy函数',
          caption: 'Fx.function.call',
          value: 'Fx.function.call(/*必填：函数 Name*/{funcCode}, /*参数Map*/{context})',
          score: 1000
        },
        {
          meta: '日志', caption: 'Fx.log', value: 'Fx.log', score: 1000
        }
      ]
      if (prefix.length === 0) {
        return callback(null, [])
      } else {
        return callback(null, data)
      }
    }
  }
}
</script>
<style scoped>
.codeEditBox {
  width: 100%;
  height: 100%;
  border: 1px solid #dcdee2;
}
</style>