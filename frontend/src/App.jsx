import { checkApiHealth } from './api'
import { useState, useEffect } from 'react'
import './App.css'
import portfolioSchema from './portfolioSchema'
import HeaderBlock from './components/HeaderBlock'
import AboutBlock from './components/AboutBlock'
import ProjectsBlock from './components/ProjectsBlock'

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

      {portfolioSchema.blocks.map((block) =>(
        <div key={block.id}>
          
          { block.type===`header`? (
            <HeaderBlock
            name={block.content.name}
            title={block.content.title}/>
          ) :  block.type === 'about' ? (
            <AboutBlock text={block.content.text} />
          ) : block.type === `projects` ? (
            <ProjectsBlock title={block.content.title}/>
          ) : (
            <p>{block.type}</p>
          )}
        </div>
      ))}
    </main>
  )
}

export default App
