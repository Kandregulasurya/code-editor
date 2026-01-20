import Editor from "@monaco-editor/react";


function CodeEditor({ title, language, value, onChange, theme}) {
  return (
    <div
      className="editor-box"
      style={{
        border: theme === "vs-dark"
          ? "2px solid white"
          : "2px solid #1e293b"
      }}
    >
      <div className="editor-title"
      style={{
        border: theme === "vs-dark"
          ? "2px solid white"
          : "2px solid #1e293b"
      }}><span>{title}</span></div>

      <Editor
        height="100%"
        language={language}
        theme={theme}
        value={value}
        onChange={(value) => onChange(value)}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          wordWrap: "on",
          automaticLayout: true
        }}
      />
    </div>
  );
}

export default CodeEditor;
