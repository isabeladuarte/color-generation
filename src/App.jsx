import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('#ffffff')

  const generationHex = () => {
    const randomNumber = Math.floor(Math.random() * 16777215)
    const hexValue = randomNumber.toString(16)
    const hexColor = `#${hexValue}`
    setColor(hexColor)
  }

  return (
    <div
      style={{
        backgroundColor: color,
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <h1 style={{ marginBottom: '20px' }}>{color}</h1>

      <button onClick={generationHex}>
        Mudar cor
      </button>
    </div>
  )
}

export default App