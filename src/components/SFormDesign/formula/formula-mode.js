(function(mod) {
  if (typeof exports === "object" && typeof module === "object") // CommonJS
  { mod(require("codemirror/lib/codemirror")); } else if (typeof define === "function" && define.amd) // AMD
  { define(["codemirror/lib/codemirror"], mod); } else // Plain browser env
  { mod(CodeMirror); }
})(function(CodeMirror) {
  "use strict";

  CodeMirror.defineMode("formula", function(config, parserConfig) {
    const
      atoms = parserConfig.atoms || { "false": true, "true": true, "null": true };
    const builtin = parserConfig.builtin || set(defaultBuiltin);
    const keywords = parserConfig.keywords || {};
    const operatorChars = parserConfig.operatorChars || /^[*+\-%<>!=\/]/;
    const support = parserConfig.support || {};
    const hooks = parserConfig.hooks || {};
    const backslashStringEscapes = parserConfig.backslashStringEscapes !== false;
    const brackets = parserConfig.brackets || /^[\(\)]/;
    const punctuation = parserConfig.punctuation || /^[,]/;
    const formItems = parserConfig.formItems || {};
    const subItems = parserConfig.subItems || {};

    function tokenBase(stream, state) {
      const ch = stream.next();

      // call hooks from the mime type
      if (hooks[ch]) {
        const result = hooks[ch](stream, state);
        if (result !== false) return result;
      }

      if (ch === '\u200b') {
        stream.next();
        while (stream.next() !== undefined && stream.next() !== '\u200b') {}
        const word = stream.current();
        const prop = word.replace(/\s+/g, "");
        if (formItems.hasOwnProperty(prop) || formItems.hasOwnProperty(stream.string)) return "field field-value";
        if (subItems.hasOwnProperty(prop) || subItems.hasOwnProperty(stream.string)) return "field field-value";
      } else if (ch.charCodeAt(0) > 47 && ch.charCodeAt(0) < 58) {
        stream.match(/^[0-9]*(\.[0-9]+)?([eE][-+]?[0-9]+)?/);
        return "number";
      } else if (ch == "." && stream.match(/^\.+/)) {
        return "error"
      } else if (operatorChars.test(ch)) {
        stream.eatWhile(operatorChars);
        return "operator";
      } else if (brackets.test(ch)) {
        return "bracket";
      } else if (punctuation.test(ch)) {
        stream.eatWhile(punctuation);
        return "punctuation";
      } else {
        stream.eatWhile(/^[_\w\d]/);
        const word = stream.current().toUpperCase();
        if (atoms.hasOwnProperty(word)) return "atom";
        if (builtin.hasOwnProperty(word)) return "builtin";
        if (keywords.hasOwnProperty(word)) return "keyword";
        return 'error';
      }
    }

    // 'string', with char specified in quote escaped by '\'
    function tokenLiteral(quote, backslashEscapes) {
      return function(stream, state) {
        var escaped = false; var ch;
        while ((ch = stream.next()) != null) {
          if (ch === quote && !escaped) {
            state.tokenize = tokenBase;
            break;
          }
          escaped = (backslashStringEscapes || backslashEscapes) && !escaped && ch === "\\";
        }
        return "string";
      };
    }

    function pushContext(stream, state, type) {
      state.context = {
        prev: state.context,
        indent: stream.indentation(),
        col: stream.column(),
        type: type
      };
    }

    function popContext(state) {
      state.indent = state.context.indent;
      state.context = state.context.prev;
    }

    return {
      startState: function() {
        return { tokenize: tokenBase, context: null };
      },

      token: function(stream, state) {
        if (stream.sol()) {
          if (state.context && state.context.align == null) { state.context.align = false; }
        }
        if (state.tokenize === tokenBase && stream.eatSpace()) return null;

        const style = state.tokenize(stream, state);
        if (style === "comment") return style;
        // if (style === "field field-value") return style;

        if (state.context && state.context.align == null) state.context.align = true;

        const tok = stream.current();
        if (tok === "(") { pushContext(stream, state, ")"); } else if (state.context && state.context.type === tok) { popContext(state); }
        return style;
      },

      indent: function(state, textAfter) {
        const cx = state.context;
        if (!cx) return CodeMirror.Pass;
        const closing = textAfter.charAt(0) === cx.type;
        if (cx.align) return cx.col + (closing ? 0 : 1);
        else return cx.indent + (closing ? 0 : config.indentUnit);
      },

      closeBrackets: "()''\"\""
    };
  });

  // these keywords are used by all SQL dialects (however, a mode can still overwrite it)
  const sqlKeywords = '';

  // turn a space-separated list into an array
  function set(str) {
    const obj = {};
    const words = str.split(" ");
    for (let i = 0; i < words.length; ++i) {
      obj[words[i]] = true;
    }
    return obj;
  }

  const defaultBuiltin = "bool boolean bit long"
  CodeMirror.defineMIME("text/x-formula", {
    name: "formula",
    // keywords: set(sqlKeywords),
    builtin: set(defaultBuiltin),
    atoms: set("false true null"),
    dateSQL: set("date time timestamp")
  });
});
