import { useState } from 'react'
import './App.css'
import './components/Keyboard'
import Keyboard from './components/Keyboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Keyboard/>
    </>
  )
}

export default App
