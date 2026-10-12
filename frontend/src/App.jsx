import { checkApiHealth } from './api'
import { useState, useEffect } from 'react'
import './App.css'
import portfolioSchema from './portfolioSchema'
import HeaderBlock from './components/HeaderBlock'
import AboutBlock from './components/AboutBlock'
import ProjectsBlock from './components/ProjectsBlock'
import BlockLibrary from './components/BlockLibrary'
import SkillsBlock from './components/SkillsBlock'
import ExperienceBlock from './components/ExperienceBlock'
import ContactBlock from './components/ContactBlock'

function App() {
  let [message, setMessage] = useState('Connecting to Pagecraft API...')
  let [blocks, setBlocks] = useState(portfolioSchema.blocks)
  
  function handleAddBlock(type){
    let blockContent = {
      Header: {
        name : `your name`,
        title: `your title`
      },
      About:{
        text:`write abt yourself here`
      },
      Projects:{
        title:`my projects`
      },
      Skills:{
        title:`my skills`,
        skills:[]
      },
      Experience:{
        title:`my experience`,
        experiences:[]
      },
      Contact:{
        title:`contact me`,
        email:``
      }
    }

    let newBlock = {
      id: `block-${Date.now()}`,
      type: type.toLowerCase(),
      content: blockContent[type]
    }

    setBlocks([...blocks, newBlock])
  }

  useEffect(() => {
  checkApiHealth()
    .then((data) => setMessage(data.message))
    .catch(() => setMessage('Could not connect to Pagecraft API'))
}, [])

  return (
    <main>
      <h1>Pagecraft</h1>
      <p>{message}</p>
      <BlockLibrary onAddBlock={handleAddBlock}/>

      {blocks.map((block) =>(
        <div key={block.id}>
          
          { block.type===`header`? (
            <HeaderBlock
            name={block.content.name}
            title={block.content.title}/>
          ) :  block.type === 'about' ? (
            <AboutBlock text={block.content.text} />
          ) : block.type === `projects` ? (
            <ProjectsBlock title={block.content.title}/>
          ) : block.type === `skills` ? (
            <SkillsBlock
            title = {block.content.title}
            skills = {block.content.skills}
            />
          ) : block.type === `experience` ? (
            <ExperienceBlock
            title={block.content.title}
            experiences={block.content.experiences}
            />
          ) : block.type === `contact` ? (
            <ContactBlock
            title={block.content.title}
            email={block.content.email}
            />
          ) : (
            <p>{block.type}</p>
          )}
        </div>
      ))}
    </main>
  )
}

export default App
