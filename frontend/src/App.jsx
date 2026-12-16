import {
  checkApiHealth,
  savePortfolio,
  createPortfolio,
  getMyPortfolio,
  publishPortfolio,
  unpublishPortfolio
} from './api'
import { useState, useEffect, useRef } from 'react'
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
import { Routes, Route } from 'react-router-dom'
import PublicPortfolio from './pages/publicPortfolio'

let blockComponents = {
  header: HeaderBlock,
  about: AboutBlock,
  projects: ProjectsBlock,
  skills: SkillsBlock,
  experience: ExperienceBlock,
  contact: ContactBlock
}

//FUNCTION APP
function PortfolioEditor() {
  let [message, setMessage] = useState('Connecting to Pagecraft API...')
  let [blocks, setBlocks] = useState(portfolioSchema.blocks)
  let [isPreview, setIsPreview] = useState(false)
  let [portfolioTitle, setPortfolioTitle] = useState(portfolioSchema.title)
  let [portfolioTheme, setPortfolioTheme] = useState(portfolioSchema.theme)
  let [token, setToken] = useState(localStorage.getItem('token'))
  let [portfolioId, setPortfolioId] = useState(null)
  let [isPublished, setIsPublished] = useState(false)
  let [portfolioSlug, setPortfolioSlug] = useState('')
  let [isPortfolioLoading, setIsPortfolioLoading] = useState(false)
  let [appStatus, setAppStatus] = useState(
  localStorage.getItem('token') ? 'loading' : 'unauthenticated'
)
  let [saveStatus, setSaveStatus] = useState('idle')

  let saveTimerRef = useRef(null)
  let latestPortfolioRef = useRef(null)
  let isSavingRef = useRef(false)
  let queuedPortfolioRef = useRef(null)
  let saveSessionRef = useRef(0)
  
  function moveBlock(fromIndex, toIndex) {
    setBlocks((previousBlocks) => {
      let updatedBlocks = [...previousBlocks]
      let [movedBlock] = updatedBlocks.splice(fromIndex, 1)
      updatedBlocks.splice(toIndex, 0, movedBlock)

      return updatedBlocks
    })
  }

  function handleDeleteBlock(blockId) {
    setBlocks((previousBlocks)=>
    previousBlocks.filter((block)=> block.id !== blockId)
  )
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
    setIsPublished(data.portfolio.isPublished)
    setPortfolioSlug(data.portfolio.slug || '')
    console.log('Portfolio ID:', data.portfolio._id)

  setPortfolioTitle(data.portfolio.title || portfolioSchema.title)
  setPortfolioTheme(data.portfolio.theme || portfolioSchema.theme)

  latestPortfolioRef.current = {
    title: data.portfolio.title || portfolioSchema.title,
    theme: data.portfolio.theme || portfolioSchema.theme,
    blocks: data.portfolio.blocks
  }

    setBlocks(data.portfolio.blocks)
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
        title: portfolioTitle,
        theme: portfolioTheme,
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

  async function handlePublishToggle() {
  try {
    // Save the latest portfolio content first
    let portfolioData = {
      title: portfolioTitle,
      theme: portfolioTheme,
      blocks: blocks
    }

    await savePortfolio(portfolioId, portfolioData, token)

    // Call the existing publish or unpublish API
    let data

    if (isPublished) {
      data = await unpublishPortfolio(portfolioId, token)
    } else {
      data = await publishPortfolio(portfolioId, token)
    }

    setIsPublished(data.portfolio.isPublished)
    setPortfolioSlug(data.portfolio.slug || '')
    setMessage(data.message)

  } catch (error) {
    setMessage(error.message || 'Unable to update publishing status')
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
      <button onClick={handlePublishToggle}>
  {isPublished ? 'Unpublish Portfolio' : 'Publish Portfolio'}
</button>

{isPublished && (
  <div>
    <p>Portfolio is published!</p>

    <p>
      Public URL: {window.location.origin}/portfolio/{portfolioSlug}
    </p>

    <button
      onClick={() =>
        navigator.clipboard.writeText(
          `${window.location.origin}/portfolio/${portfolioSlug}`
        )
      }
    >
      Copy Portfolio Link
    </button>
  </div>
)}
      <button onClick={()=> setIsPreview(!isPreview)}>{isPreview? 'Back to editior' : 'Preview portfolio'}</button>
      {!isPreview && (
          <BlockLibrary onAddBlock={handleAddBlock} />
      )}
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
      
      {blocks.map((block, index) => {
    let BlockComponent = blockComponents[block.type]

    if (isPreview) {
        return (
            <BlockComponent
                key={block.id}
                id={block.id}
                {...block.content}
                isPreview={isPreview}
                onChange={handleBlockChange}
            />
        )
    }

    return (
        <SortableBlock
            key={block.id}
            id={block.id}
            index={index}
            moveBlock={moveBlock}
            onDelete={handleDeleteBlock}
        >
            <BlockComponent
                id={block.id}
                {...block.content}
                isPreview={isPreview}
                onChange={handleBlockChange}
            />
        </SortableBlock>
    )
})}

    </div>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioEditor />} />
      <Route path="/portfolio/:slug" element={<PublicPortfolio />} />
    </Routes>
  )
}

export default App