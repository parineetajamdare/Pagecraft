import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getPublicPortfolio } from '../api'
import HeaderBlock from '../components/HeaderBlock'
import AboutBlock from '../components/AboutBlock'
import ProjectsBlock from '../components/ProjectsBlock'
import SkillsBlock from '../components/SkillsBlock'
import ExperienceBlock from '../components/ExperienceBlock'
import ContactBlock from '../components/ContactBlock'
import html2pdf from 'html2pdf.js'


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

  function downloadPDF() {
  let element = document.getElementById('portfolio-content')

  if (!element) {
    alert('Portfolio content not found!')
    return
  }

  html2pdf()
    .set({
      margin: 10,
      filename: `${portfolio.title || 'My Portfolio'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    })
    .from(element)
    .save()
}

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
    <div id="portfolio-content">
      <h1>{portfolio.title}</h1>

      {portfolio.blocks.map((block) => {
        let BlockComponent = blockComponents[block.type]

        if (!BlockComponent) {
          return null
        }

        return (
          <BlockComponent
            key={block.id}
            id={block.id}
            {...block.content}
            isPreview={true}
          />
        )
      })}
    </div>

    <button onClick={downloadPDF}>
      Download PDF
    </button>
  </main>
)
}

export default PublicPortfolio