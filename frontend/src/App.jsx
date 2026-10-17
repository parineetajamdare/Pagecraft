import { checkApiHealth, savePortfolio, getPortfolio } from './api'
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
import { useDrop } from 'react-dnd'
import SortableBlock from './components/SortableBlock'

function App() {
  let [message, setMessage] = useState('Connecting to Pagecraft API...')
  let [blocks, setBlocks] = useState(portfolioSchema.blocks)

  function moveBlock(fromIndex, toIndex) {
    setBlocks((previousBlocks) => {
      let updatedBlocks = [...previousBlocks]
      let [movedBlock] = updatedBlocks.splice(fromIndex, 1)
      updatedBlocks.splice(toIndex, 0, movedBlock)

      return updatedBlocks
    })
  }

  function handleBlockChange(blockId, field, value){
    setBlocks((previousBlocks) => {
      return previousBlocks.map((block)=>{
        if(block.id===blockId){
          return{
            ...block,
            content:{
              ...block.content,
              [field]: value
            }
          }
        }
        return block
      })
    })
  }

  
  async function handleSavePortfolio() {
    try {
      let portfolioData = {
        title: 'My Portfolio',
        theme: portfolioSchema.theme,
        blocks: blocks
      }

    let data = await savePortfolio(
        '6ad0ce410d58f041487be6ec',
        portfolioData
      )

      setMessage('Portfolio saved successfully!')
      console.log(data.portfolio)
      
    } catch (error) {
      setMessage('Failed to save portfolio')
      console.error(error.message)
    }
  }

  
  let [{ isOver }, drop] = useDrop(() => ({
  accept: 'PORTFOLIO_BLOCK',
  drop: (item) => {
    handleAddBlock(item.blockType)
  },
  collect: (monitor) => ({
    isOver: monitor.isOver()
  })
}))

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
        title:`my projects`,
        projects:[]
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

    setBlocks((previousBlocks) => [...previousBlocks, newBlock])
  }

  useEffect(() => {
  checkApiHealth()
    .then((data) => setMessage(data.message))
    .catch(() => setMessage('Could not connect to Pagecraft API'))

  getPortfolio(`6ad0ce410d58f041487be6ec`)
    .then((data)=>{
      setBlocks(data.portfolio.blocks)
    })
    .catch((error)=>{
      console.error(error.message)
    })
}, [])

  return (
    <main>
      <h1>Pagecraft</h1>
      <p>{message}</p>
      <button onClick={handleSavePortfolio}>Save Portfolio</button>
      <BlockLibrary onAddBlock={handleAddBlock}/>

      <div
        ref={drop}
        style={{
        minHeight: '300px',
        padding: '20px',
        backgroundColor: isOver ? '#e0f2fe' : 'transparent',
        border: '2px dashed #94a3b8',
        borderRadius: '8px'
      }}
      >
      
      {blocks.map((block, index) => (
      <SortableBlock
        key={block.id}
        id={block.id}
        index={index}
        moveBlock={moveBlock}
      >
          { block.type===`header`? (
            <HeaderBlock
            id={block.id} 
            name={block.content.name}
            title={block.content.title}
            onChange={handleBlockChange}/>
          ) :  block.type === 'about' ? (
            <AboutBlock 
            id={block.id}
            text={block.content.text}
            onChange={handleBlockChange} />
          ) : block.type === `projects` ? (
            <ProjectsBlock 
            id={block.id}
            title={block.content.title}
            projects={block.content.projects}
            onChange={handleBlockChange}/>
          ) : block.type === `skills` ? (
            <SkillsBlock
            id = {block.id}
            title = {block.content.title}
            skills = {block.content.skills}
            onChange = {handleBlockChange}
            />
          ) : block.type === `experience` ? (
            <ExperienceBlock
            id={block.id}
            title={block.content.title}
            experiences={block.content.experiences}
            onChange={handleBlockChange}
            />
          ) : block.type === `contact` ? (
            <ContactBlock
              id={block.id}
              title={block.content.title}
              email={block.content.email}
              onChange={handleBlockChange}
            />
          ) : (
            <p>{block.type}</p>
          )}
        </SortableBlock>
      ))}
    </div>
    </main>
  )
}

export default App
