import { useState } from 'react'
import './styles/App.css'
import './components/Keyboard'
import Keyboard from './components/Keyboard'

/** Hangman game web application
 * 
 * Key takeaways: unit testing, development with react 
 */

function App() {
  const [selected, setSelected] = useState(0)



  return (
    <>
      <h1>Welcome to HangMan</h1>
      <h2>find the word in 6 tries</h2>
      <Keyboard/>
    </>
  )
}

export default App
