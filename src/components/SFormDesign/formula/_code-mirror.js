// 引入全局实例
import _CodeMirror from 'codemirror'

import 'codemirror/lib/codemirror.css'; // 核心样式
import 'codemirror/addon/fold/foldgutter.css'; // 代码折叠
import 'codemirror/addon/hint/show-hint.css'; // 自动提示
import 'codemirror/addon/lint/lint.css' // 代码错误提示
import 'codemirror/addon/display/fullscreen.css'; // 全屏

import 'codemirror/addon/selection/active-line.js'; // 当前行高亮
import 'codemirror/addon/edit/matchbrackets.js'; // 匹配括号
import 'codemirror/addon/display/fullscreen.js'; // 全屏

// formula config
import 'codemirror/addon/hint/show-hint.js'; // 自动提示
import 'codemirror/addon/lint/lint.js'; // 错误校验
import './formula-lint.js'; //  错误校验
import './formula-hint.js'; //  自动提示
import './formula-mode.js' //  语法

// 尝试获取全局实例
const CodeMirror = window.CodeMirror || _CodeMirror;

import { getFunctionNames } from "@/components/SFormDesign/config/formula/Functions";
import { deepClone } from "@/utils";

const funcNameObj = {};
getFunctionNames().forEach(item => {
  funcNameObj[item.toUpperCase()] = true;
});

const FormulaModeOptions = {
  name: 'formula',
  keywords: funcNameObj,
  formItems: {},
  subItems: {},
  allFields: {}
}

export function createCodemirro(element, fields) {
  const ZeroWidthSpace = "\u200b";
  return new Promise(resolve => {
    const options = deepClone(FormulaModeOptions);
    (fields || []).forEach(item => {
      const itemName = ZeroWidthSpace + item.label + ZeroWidthSpace;
      options.formItems[itemName] = true;
      options.allFields[itemName] = item;
      if (item.children && item.children.length > 0) {
        item.children.forEach(subItem => {
          const subItemName = ZeroWidthSpace + item.label + '__' + subItem.label + ZeroWidthSpace;
          options.subItems[subItemName] = true;
          options.allFields[subItemName] = subItem;
        });
      }
    });
    const editor = CodeMirror.fromTextArea(element, {
      theme: "default", // 默认主题
      line: false, // 显示行
      lineNumbers: false, // 显示行号
      lineWrapping: false, // 自动换行
      flattenSpans: false, // 合并span
      styleActiveLine: true, // 选中行高亮
      indentWithTabs: true, // Tab缩进
      autofocus: true, // 自动聚焦
      matchBrackets: true, // 匹配括号
      completeSingle: false, // 自动匹配
      mode: options, // 语法匹配
      highlightSelectionMatches: { showToken: /\w/, annotateScrollbar: true }, // 可以启用该选项来突出显示当前选中的内容的所有实例
      hintOptions: { completeSingle: false }, // 自动提示配置
      extraKeys: { "Alt": "autocomplete" }, // 按下`alt`时出现代码提示
      specialChars: /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200e\u200f\u2028\u2029\ufeff\ufff9-\ufffc]/g
    });

    editor.setOption("extraKeys", {
      // Tab键换成4个空格
      Tab: function(cm) {
        const spaces = Array(cm.getOption("indentUnit") + 1).join(" ");
        cm.replaceSelection(spaces);
      },
      // F11键切换全屏
      "F11": function(cm) {
        cm.setOption("fullScreen", !cm.getOption("fullScreen", true));
      },
      // Esc键退出全屏
      "Esc": function(cm) {
        if (cm.getOption("fullScreen")) cm.setOption("fullScreen", false);
      },
      "Ctrl-Alt-L": function(cm) {
        decodeJsCode();
      },
      "Ctrl-F5": function(cm) {
        getExpress();
      }
    });
    editor.on('change', function(codemirror, change) {
      if (change.origin === "+delete") {
        const removed = change.removed && change.removed[0] || undefined;
        if (removed && removed.indexOf("\u200b") > -1 && change.from) {
          const token = codemirror.getTokenAt(change.from, true);
          if (token && token.string.indexOf("\u200b") > -1) {
            // 删除token
            let origin = ""; // 如何获取?：token.string.replace()
            if (token.end > change.to.ch) {
              origin = codemirror.getRange(change.from, { line: change.to.line, ch: token.end });
            }
            codemirror.replaceRange(origin, { line: change.to.line, ch: token.start }, { line: change.from.line, ch: token.end });
          }
        }
      }
    });
    editor.on("cursorActivity", function() {
      // 获取用户当前的编辑器中的编写的代码
      let words = editor.getValue() + "";
      // 利用正则取出用户输入的所有的英文的字母
      words = words.replace(/[a-z]+[\-|\']+[a-z]+/ig, '').match(/([a-z]+)/ig);
      // 将获取到的用户的单词传入CodeMirror,并在javascript-hint中做匹配
      CodeMirror.ukeys = words;
      // 调用显示提示
      // editor.showHint();
    });
    resolve({
      editor: editor,
      options: options
    });
  });
}

export default CodeMirror;

