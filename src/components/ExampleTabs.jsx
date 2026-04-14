import { useState } from 'react'
import { examples } from '../data/examples'
import TabButton from './TabButton'
import CodeSection from './CodeSection'
import OutputSection from './OutputSection'
import '../styles/ExampleTabs.css'

// Define learning order - from basics to advanced
const LEARNING_ORDER = [
  // Basics
  'Primitives',
  'Objects',

  // Variables & Scope
  'var, let, const',
  'Scope & Closure',

  // Operators & Control Flow
  'Operators',
  'Control Flow',

  // Functions
  'Function Declarations',
  'Parameters & Callbacks',

  // Objects & Arrays
  'Object Creation',
  'Array Methods',

  // OOP
  'Classes',
  'Inheritance',

  // Error Handling
  'try/catch/finally',
  'Custom Errors',

  // Async Programming
  'Callbacks & Event Loop',
  'Promises & Async/Await',

  // DOM & Events
  'DOM Manipulation',
  'Event Handling',

  // ES6+ Features
  'Destructuring & Spread',
  'Modules & Generators',
]

export default function ExampleTabs() {
  const [activeTab, setActiveTab] = useState(LEARNING_ORDER[0])
  const [level, setLevel] = useState('intro') // 'intro' or 'advanced'
  const [outputs, setOutputs] = useState({})

  const runCode = async (code) => {
    const logs = []

    // Override console.log
    const originalLog = console.log
    console.log = (...args) => {
      logs.push(
        args
          .map((arg) => {
            if (typeof arg === 'object') {
              return JSON.stringify(arg, null, 2)
            }
            return String(arg)
          })
          .join(' ')
      )
      originalLog(...args)
    }

    try {
      // Execute the code
      eval(code)

      // Wait for async operations (promises, setTimeout) to complete
      // Use a combination of Promise and setTimeout to catch both microtasks and macrotasks
      await new Promise((resolve) => {
        // First, wait for all promises (microtasks)
        Promise.resolve().then(() => {
          // Then wait a bit for any setTimeout callbacks (macrotasks)
          setTimeout(() => {
            resolve()
          }, 100)
        })
      })

      // Update output after async operations complete
      setOutputs((prev) => ({
        ...prev,
        [activeTab]:
          logs.length === 0
            ? { type: 'info', message: 'Code executed (no console output)' }
            : { type: 'success', logs }
      }))
    } catch (error) {
      setOutputs((prev) => ({
        ...prev,
        [activeTab]: { type: 'error', message: error.message }
      }))
    } finally {
      console.log = originalLog
    }
  }

  const currentExample = examples[activeTab]?.[level]
  const currentOutput = outputs[activeTab]

  return (
    <div className="example-tabs">
      <div className="tabs-container">
        {LEARNING_ORDER.map((tabName) => (
          <TabButton
            key={tabName}
            name={tabName}
            isActive={activeTab === tabName}
            onClick={() => setActiveTab(tabName)}
          />
        ))}
      </div>

      <div className="level-toggle">
        <button
          className={`level-btn ${level === 'intro' ? 'active' : ''}`}
          onClick={() => setLevel('intro')}
        >
          🟢 Intro
        </button>
        <button
          className={`level-btn ${level === 'advanced' ? 'active' : ''}`}
          onClick={() => setLevel('advanced')}
        >
          🔴 Advanced
        </button>
      </div>

      <div className="content-area">
        <CodeSection
          title={currentExample.title}
          code={currentExample.code}
          onRunCode={runCode}
        />
        <OutputSection output={currentOutput} />
      </div>
    </div>
  )
}
