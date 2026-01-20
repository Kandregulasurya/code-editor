import CodeEditor from "../CodeEditor/CodeEditor";
import './Editors.css';
function Editors({ html, css, js, setHtml, setCss, setJs, theme }) {
  return (
    <div className="editors">
      <CodeEditor
        title="HTML"
        language="html"
        value={html}
        onChange={setHtml}
        theme={theme}
      />
      <CodeEditor
        title="CSS"
        language="css"
        value={css}
        onChange={setCss}
        theme={theme}
      />
      <CodeEditor
        title="JavaScript"
        language="javascript"
        value={js}
        onChange={setJs}
        theme={theme}
      />
    </div>
  );
}

export default Editors;
