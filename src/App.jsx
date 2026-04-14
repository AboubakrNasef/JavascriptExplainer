import { useState } from 'react'
import ExampleTabs from './components/ExampleTabs'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🚀 JavaScript Topics</h1>
        <p>Interactive demonstrations of all major JavaScript concepts</p>
      </header>
      <ExampleTabs />
    </div>
  )
}

export default App
