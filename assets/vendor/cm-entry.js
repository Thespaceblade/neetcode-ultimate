// Entry point bundled by esbuild into assets/vendor/codemirror.bundle.js.
// Attaches the CodeMirror 6 APIs the desktop app uses to window.CM.

import { EditorState, Compartment } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  drawSelection,
  dropCursor,
  rectangularSelection,
  crosshairCursor,
} from "@codemirror/view";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import {
  searchKeymap,
  highlightSelectionMatches,
} from "@codemirror/search";
import {
  syntaxHighlighting,
  defaultHighlightStyle,
  HighlightStyle,
  bracketMatching,
  indentOnInput,
  indentUnit,
  foldGutter,
  foldKeymap,
} from "@codemirror/language";
import { tags } from "@lezer/highlight";
import {
  closeBrackets,
  closeBracketsKeymap,
  autocompletion,
  completionKeymap,
} from "@codemirror/autocomplete";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";

// VS Code Dark+ token palette.
const vscodeDarkHighlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword, tags.modifier], color: "#c586c0" },
  { tag: [tags.definitionKeyword, tags.self, tags.null], color: "#569cd6" },
  { tag: [tags.typeName, tags.className, tags.namespace], color: "#4ec9b0" },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.definition(tags.variableName)),
    ],
    color: "#dcdcaa",
  },
  { tag: [tags.variableName, tags.propertyName, tags.attributeName], color: "#9cdcfe" },
  { tag: [tags.string, tags.special(tags.string), tags.regexp], color: "#ce9178" },
  { tag: [tags.number, tags.bool, tags.atom], color: "#b5cea8" },
  {
    tag: [tags.comment, tags.lineComment, tags.blockComment, tags.docComment],
    color: "#6a9955",
    fontStyle: "italic",
  },
  {
    tag: [
      tags.operator,
      tags.compareOperator,
      tags.logicOperator,
      tags.arithmeticOperator,
      tags.bitwiseOperator,
      tags.derefOperator,
    ],
    color: "#d4d4d4",
  },
  {
    tag: [tags.bracket, tags.paren, tags.brace, tags.squareBracket, tags.angleBracket],
    color: "#ffd700",
  },
  { tag: tags.punctuation, color: "#d4d4d4" },
  { tag: tags.invalid, color: "#f44747" },
  { tag: tags.meta, color: "#6a9955" },
  { tag: tags.heading, color: "#569cd6", fontWeight: "bold" },
]);

window.CM = {
  EditorState,
  Compartment,
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  drawSelection,
  dropCursor,
  rectangularSelection,
  crosshairCursor,
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
  searchKeymap,
  highlightSelectionMatches,
  syntaxHighlighting,
  defaultHighlightStyle,
  HighlightStyle,
  bracketMatching,
  indentOnInput,
  indentUnit,
  foldGutter,
  foldKeymap,
  tags,
  closeBrackets,
  closeBracketsKeymap,
  autocompletion,
  completionKeymap,
  python,
  java,
  vscodeDarkHighlight,
};
