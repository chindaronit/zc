import { useCallback, useMemo, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@mui/material";
import { FileCode2, Copy, Check, Search, Save, RotateCcw } from "lucide-react";
import styles from "../ConfigPage.module.css";

function registerTomlLanguage(monaco) {
  const languages = monaco.languages.getLanguages();
  if (languages.some((lang) => lang.id === "toml")) return;

  monaco.languages.register({ id: "toml" });

  monaco.languages.setMonarchTokensProvider("toml", {
    tokenizer: {
      root: [
        [/#.*$/, "comment"],
        [/^\s*\[\[.*\]\]/, "table.array"],
        [/^\s*\[.*\]/, "table"],
        [/([A-Za-z0-9_.-]+)(\s*=\s*)/, ["key", ""]],
        [/"""/, "string", "@stringMultiDouble"],
        [/'''/, "string", "@stringMultiSingle"],
        [/"([^"\\]|\\.)*"/, "string"],
        [/'([^'\\]|\\.)*'/, "string"],
        [
          /\b\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?\b/,
          "date",
        ],
        [/\b(true|false)\b/, "boolean"],
        [/\b0x[0-9a-fA-F_]+\b/, "number"],
        [/\b-?\d[\d_]*(\.\d+)?([eE][+-]?\d+)?\b/, "number"],
        [/[{}]/, "delimiter.bracket"],
        [/[[\],]/, "delimiter.array"],
        [/=/, "delimiter.equals"],
      ],
      stringMultiDouble: [
        [/"""/, "string", "@pop"],
        [/./, "string"],
      ],
      stringMultiSingle: [
        [/'''/, "string", "@pop"],
        [/./, "string"],
      ],
    },
  });

  monaco.languages.setLanguageConfiguration("toml", {
    comments: { lineComment: "#" },
    brackets: [
      ["[", "]"],
      ["{", "}"],
    ],
    autoClosingPairs: [
      { open: "[", close: "]" },
      { open: "{", close: "}" },
      { open: '"', close: '"' },
      { open: "'", close: "'" },
    ],
  });

  monaco.editor.defineTheme("toml-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "comment", foreground: "98a2b3", fontStyle: "italic" },
      { token: "table", foreground: "b45309", fontStyle: "bold" },
      { token: "table.array", foreground: "b45309", fontStyle: "bold" },
      { token: "key", foreground: "344054", fontStyle: "bold" },
      { token: "string", foreground: "15803d" },
      { token: "number", foreground: "c2410c" },
      { token: "boolean", foreground: "7c3aed" },
      { token: "date", foreground: "0891b2" },
      { token: "delimiter.equals", foreground: "98a2b3" },
      { token: "delimiter.bracket", foreground: "98a2b3" },
      { token: "delimiter.array", foreground: "98a2b3" },
    ],
    colors: {
      "editor.background": "#FBFBFC",
      "editor.lineHighlightBackground": "#F3F4F6",
      "editorLineNumber.foreground": "#C4CAD4",
      "editorLineNumber.activeForeground": "#667085",
      "editorCursor.foreground": "#15803D",
      "editor.selectionBackground": "#D1FADF",
      "editorIndentGuide.background": "#EEF0F3",
      "editorIndentGuide.activeBackground": "#D8DDE3",
      "editorWidget.background": "#FFFFFF",
      "editorWidget.border": "#E8EDF2",
    },
  });
}

export default function TomlEditor({
  value,
  onChange,
  fileName = "config.toml",
  onSave,
  onReset,
}) {
  const editorRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleBeforeMount = useCallback((monaco) => {
    registerTomlLanguage(monaco);
  }, []);

  const handleMount = useCallback((editor) => {
    editorRef.current = editor;

    const removeTooltips = () => {
      document
        .querySelectorAll(".monaco-editor [title]")
        .forEach((el) => el.removeAttribute("title"));
    };

    // Remove tooltips immediately
    removeTooltips();

    // Remove tooltips from widgets created later
    const observer = new MutationObserver((mutations) => {
      let shouldCleanup = false;

      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          shouldCleanup = true;
          break;
        }
      }

      if (shouldCleanup) {
        requestAnimationFrame(removeTooltips);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Some widgets are created asynchronously
    setTimeout(removeTooltips, 0);
    setTimeout(removeTooltips, 100);
    setTimeout(removeTooltips, 300);

    editor.onDidDispose(() => observer.disconnect());
  }, []);

  const editorOptions = useMemo(
    () => ({
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      fontSize: 13.5,
      lineHeight: 22,
      minimap: { enabled: false },
      automaticLayout: true,
      wordWrap: "on",
      tabSize: 2,
      insertSpaces: true,
      scrollBeyondLastLine: false,
      renderLineHighlight: "line",
      smoothScrolling: true,
      cursorBlinking: "smooth",
      padding: { top: 14, bottom: 14 },
      scrollbar: {
        verticalScrollbarSize: 8,
        horizontalScrollbarSize: 8,
      },
      hover: {
        enabled: false,
      },
      overviewRulerLanes: 0,
      hideCursorInOverviewRuler: true,
      renderWhitespace: "none",
      guides: { indentation: true },
      fixedOverflowWidgets: true,
      find: {
        addExtraSpaceOnTop: false,
        autoFindInSelection: "never",
        seedSearchStringFromSelection: "always",
      },
    }),
    [],
  );

  const handleFindReplace = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    editor.getAction("editor.action.startFindReplaceAction")?.run();
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access denied or unavailable — fail silently.
    }
  }, [value]);

  return (
    <>
      <div className={styles.editorBody}>
        <div className={styles.wrapper}>
          <div className={styles.toolbar}>
            <div className={styles.fileInfo}>
              <FileCode2 size={15} className={styles.fileIcon} />
              <span className={styles.fileName}>{fileName}</span>
              <span className={styles.langBadge}>TOML</span>
            </div>

            <div className={styles.toolbarActions}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={handleFindReplace}
                title="Find & Replace (Ctrl/Cmd+H)"
              >
                <Search size={14} />
                Find &amp; Replace
              </button>

              <button
                type="button"
                className={styles.copyButton}
                onClick={handleCopy}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className={styles.editorArea}>
            <Editor
              language="toml"
              theme="toml-light"
              value={value}
              onChange={(next) => onChange?.(next ?? "")}
              beforeMount={handleBeforeMount}
              onMount={handleMount}
              loading={<div className={styles.loading}>Loading editor…</div>}
              options={editorOptions}
            />
          </div>
        </div>
      </div>

      <div className={styles.editorActions}>
        <Button
          variant="contained"
          color="success"
          startIcon={<Save size={18} />}
          onClick={onSave}
        >
          Save config.toml
        </Button>

        <Button
          variant="text"
          color="inherit"
          startIcon={<RotateCcw size={16} />}
          onClick={onReset}
        >
          Reset changes
        </Button>
      </div>
    </>
  );
}
