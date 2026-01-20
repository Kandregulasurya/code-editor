import './Output.css'
function Output({ output }) {
  return (
    <div className="output">
      <div className="output-title">Output</div>
      <iframe
        srcDoc={output}
        title="output"
        sandbox="allow-scripts"
      />
    </div>
  );
}

export default Output;
