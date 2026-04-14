import '../styles/TabButton.css'

export default function TabButton({ name, isActive, onClick }) {
  return (
    <button
      className={`tab-button ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {name}
    </button>
  )
}
