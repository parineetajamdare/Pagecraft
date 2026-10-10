import { checkApiHealth } from './api'
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  let [message, setMessage] = useState('Connecting to Pagecraft API...')

  useEffect(() => {
  checkApiHealth()
    .then((data) => setMessage(data.message))
    .catch(() => setMessage('Could not connect to Pagecraft API'))
}, [])

  return (
    <main>
      <h1>Pagecraft</h1>
      <p>{message}</p>
    </main>
  )
}

export default App
