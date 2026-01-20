import { useEffect, useState } from "react";
import Header from "../src/Components/header/Header";
import Editors from "../src/Components/Editors/Editors";
import Output from "../src/Components/Output/Output";
import "./App.css";

function App() {
  const [html, setHtml] = useState(localStorage.getItem("html") || "<h1>Hello World</h1>");
  const [css, setCss] = useState(localStorage.getItem("css") || "h1 { color: red; }");
  const [js, setJs] = useState(localStorage.getItem("js") || "console.log('JS Working');");

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "vs-dark");
  const [output, setOutput] = useState("");

  useEffect(() => {
    localStorage.setItem("html", html);
    localStorage.setItem("css", css);
    localStorage.setItem("js", js);
    localStorage.setItem("theme", theme);

    const timeout = setTimeout(() => {
      setOutput(`
        <html>
          <head>
            <style>${css}</style>
          </head>
          <body>
            ${html}
            <script>${js}<\/script>
          </body>
        </html>
      `);
    }, 300);

    return () => clearTimeout(timeout);
  }, [html, css, js, theme]);

  return (
    <div className="app">
      <Header theme={theme} setTheme={setTheme} />
      <Editors
        html={html}
        css={css}
        js={js}
        setHtml={setHtml}
        setCss={setCss}
        setJs={setJs}
        theme={theme}
      />
      <Output output={output} />
    </div>
  );
}

export default App;
