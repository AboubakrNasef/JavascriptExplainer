import { useState, useEffect } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { vscodeDark } from '@uiw/codemirror-theme-vscode'
import '../styles/CodeSection.css'

export default function CodeSection({ title, code, onRunCode }) {
  const [editableCode, setEditableCode] = useState(code)

  // Update editable code when tab changes
  useEffect(() => {
    setEditableCode(code)
  }, [code])

  const handleRunCode = () => {
    onRunCode(editableCode)
  }

  const handleReset = () => {
    setEditableCode(code)
  }

  return (
    <div className="code-section">
      <div className="code-header">
        <h2>{title}</h2>
        <button
          className="reset-btn"
          onClick={handleReset}
          title="Reset to original code"
        >
          ↻ Reset
        </button>
      </div>
      <div className="code-editor-wrapper">
        <CodeMirror
          value={editableCode}
          height="100%"
          extensions={[javascript()]}
          onChange={(val) => setEditableCode(val)}
          theme={vscodeDark}
          className="code-block"
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            foldGutter: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            highlightSelectionMatches: true,
            searchKeymap: true,
          }}
        />
      </div>
      <button className="run-btn" onClick={handleRunCode}>
        ▶ Run Code
      </button>
    </div>
  )
}
