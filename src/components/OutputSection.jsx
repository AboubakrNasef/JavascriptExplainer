import '../styles/OutputSection.css'

export default function OutputSection({ output }) {
  return (
    <div className="output-section">
      <h2>Output</h2>
      <div className="output-block">
        <div className="output-title">Console Output:</div>
        {!output ? (
          <p className="placeholder">Run the code to see output...</p>
        ) : output.type === 'error' ? (
          <div className="error-message">{output.message}</div>
        ) : output.type === 'info' ? (
          <p className="info-message">{output.message}</p>
        ) : (
          <div className="logs">
            {output.logs?.map((log, index) => (
              <div key={index} className="log-line">
                {log}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
