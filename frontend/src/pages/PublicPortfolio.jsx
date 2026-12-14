import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getPublicPortfolio } from '../api'
import HeaderBlock from '../components/HeaderBlock'
import AboutBlock from '../components/AboutBlock'
import ProjectsBlock from '../components/ProjectsBlock'
import SkillsBlock from '../components/SkillsBlock'
import ExperienceBlock from '../components/ExperienceBlock'
import ContactBlock from '../components/ContactBlock'


let blockComponents = {
  header: HeaderBlock,
  about: AboutBlock,
  projects: ProjectsBlock,
  skills: SkillsBlock,
  experience: ExperienceBlock,
  contact: ContactBlock
}


function PublicPortfolio() {
  let params = useParams()
  let slug = params.slug

  let [portfolio, setPortfolio] = useState(null)
  let [loading, setLoading] = useState(true)
  let [error, setError] = useState('')

  useEffect(() => {
    async function loadPortfolio() {
      try {
        let data = await getPublicPortfolio(slug)
        setPortfolio(data.portfolio)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadPortfolio()
  }, [slug])

  if (loading) {
  return <p>Loading portfolio...</p>
}

if (error) {
  return <p>{error}</p>
}

if (!portfolio) {
  return <p>Portfolio not found.</p>
}

  return (
    <main>
      <h1>{portfolio.title}</h1>

      {portfolio.blocks.map((block)=>{
        let BlockComponent = blockComponents[block.type]

        if(!BlockComponent){
            return null
        }

        return(
            <BlockComponent
            key={block.id}
            id={block.id}
            {...block.content}
            isPreview={true}
            />
        )
      })}
    </main>
  )
}

export default PublicPortfolio