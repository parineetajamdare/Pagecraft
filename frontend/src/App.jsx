import { checkApiHealth, savePortfolio, createPortfolio, getMyPortfolio } from './api'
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
import Auth from './components/Auth'

function App() {
  let [message, setMessage] = useState('Connecting to Pagecraft API...')
  let [blocks, setBlocks] = useState(portfolioSchema.blocks)
  let [token, setToken] = useState(localStorage.getItem('token'))
  let [portfolioId, setPortfolioId] = useState(null)
  let [isPortfolioLoading, setIsPortfolioLoading] = useState(false)
  let [appStatus, setAppStatus] = useState(
  localStorage.getItem('token') ? 'loading' : 'unauthenticated'
)

  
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

 function handleAuthSuccess(data) {
  if (!data.token) {
    setMessage('Login failed: authentication token was not received.')
    return
  }

  localStorage.setItem('token', data.token)
  setToken(data.token)
  loadOrCreatePortfolio(data.token)
}

function handleLogout() {
  localStorage.removeItem('token')
  setToken(null)
  setPortfolioId(null)
  setBlocks(portfolioSchema.blocks)
  setAppStatus('unauthenticated')
  setMessage('You have been logged out.')
}

 async function loadOrCreatePortfolio(authToken) {
  setIsPortfolioLoading(true)
  setAppStatus('loading')

  try {
    let data

    try {
      data = await getMyPortfolio(authToken)
    } catch (error) {
      if (error.status !== 404) {
        throw error
      }

      data = await createPortfolio({
        title: portfolioSchema.title,
        theme: portfolioSchema.theme,
        blocks: portfolioSchema.blocks
      }, authToken)
    }

    if (!data.portfolio || !data.portfolio._id) {
      throw new Error('Invalid portfolio response from server')
    }

    setPortfolioId(data.portfolio._id)
    setBlocks(data.portfolio.blocks)
    setAppStatus('ready')
    setMessage('Your portfolio is ready!')
  } catch (error) {
    if (error.status === 401) {
      localStorage.removeItem('token')
      setToken(null)
      setPortfolioId(null)
      setAppStatus('unauthenticated')
      setMessage('Your session has expired. Please log in again.')
    } else {
      setAppStatus('error')
      setMessage(error.message || 'Unable to load your portfolio.')
      console.error(error)
    }
  } finally {
    setIsPortfolioLoading(false)
  }
}

  
  async function handleSavePortfolio() {
    if(!token || !portfolioId){
      setMessage('Please log in before saving your portfolio.')
      return
    }

    try{
      let portfolioData = {
        title: portfolioSchema.title,
        theme: portfolioSchema.theme,
        blocks: blocks
      }

      let data = await savePortfolio(
        portfolioId,
        portfolioData,
        token
      )

      setMessage('Portfolio saved successfully!')
      console.log(data.portfolio)
    }catch(error){
      setMessage(error.message)
      console.error(error)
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

  if(token){
    loadOrCreatePortfolio(token)
  }
}, [])

if (appStatus === 'unauthenticated') {
  return <Auth onAuthSuccess={handleAuthSuccess} />
}

if (appStatus === 'loading') {
  return (
    <main>
      <h1>Pagecraft</h1>
      <p>Loading your portfolio...</p>
    </main>
  )
}

if (appStatus === 'error') {
  return (
    <main>
      <h1>Pagecraft</h1>
      <p>{message}</p>
      <button onClick={() => loadOrCreatePortfolio(token)}>
        Retry
      </button>
      <button onClick={handleLogout}>
        Logout
      </button>
    </main>
  )
}

  return (
    <main>
      <h1>Pagecraft</h1>
      <p>{message}</p>
      <button onClick={handleLogout}>Logout</button>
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
