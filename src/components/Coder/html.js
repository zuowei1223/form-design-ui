const ace = require('brace');

const keywords = []

module.exports = {
  render: function(h) {
    const height = this.height ? this.px(this.height) : '100%'
    const width = this.width ? this.px(this.width) : '100%'
    return h('div', {
      attrs: {
        style: "height: " + height + '; width: ' + width
      }
    })
  },
  props: {
    value: String,
    height: true,
    width: true,
    options: Object
  },
  data: function() {
    return {
      editor: null,
      contentBackup: ""
    }
  },
  methods: {
    px: function(n) {
      if (/^\d*$/.test(n)) {
        return n + "px";
      }
      return n;
    }
  },
  watch: {
    value: function(val) {
      if (this.contentBackup !== val) {
        this.editor.session.setValue(val, 1);
        this.contentBackup = val;
      }
    },
    options: function(newOption) {
      this.editor.setOptions(newOption);
    },
    height: function() {
      this.$nextTick(function() {
        this.editor.resize()
      })
    },
    width: function() {
      this.$nextTick(function() {
        this.editor.resize()
      })
    }
  },
  beforeDestroy: function() {
    this.editor.destroy();
    this.editor.container.remove();
  },
  mounted: function() {
    const vm = this

    require('brace/ext/emmet')
    require('brace/theme/chrome')
    require('brace/ext/language_tools')
    require('brace/mode/html')
    require('brace/snippets/html')
    require('brace/ext/searchbox')

    const editor = vm.editor = ace.edit(this.$el);
    editor.$blockScrolling = Infinity;

    this.$emit('init', editor);

    // editor.setOption("enableEmmet", true);
    const session = editor.session;
    editor.getSession().setMode('ace/mode/html', function() {
      const rules = session.$mode.$highlightRules.getRules();
      for (const name in rules) {
        rules[name].unshift(...keywords);
      }
      // force recreation of tokenizer
      session.$mode.$tokenizer = null;
      session.bgTokenizer.setTokenizer(session.$mode.getTokenizer());
      // force re-highlight whole document
      session.bgTokenizer.start(0);
    });

    editor.setTheme('ace/theme/chrome');

    if (this.value) { editor.setValue(this.value, 1); }
    this.contentBackup = this.value;

    editor.on('change', function() {
      const content = editor.getValue();
      vm.$emit('input', content);
      vm.contentBackup = content;
    });
    if (vm.options) {
      editor.setOptions(vm.options)
    }
  }
}