
let API_URL = import.meta.env.VITE_API_URL

export let checkApiHealth = async () => {
  let response = await fetch(`${API_URL}/api/health`)

  if (!response.ok) {
    throw new Error('API health check failed')
  }

  let data = await response.json()
  return data
}

export let savePortfolio = async(portfolioId, portfolioData)=>{
  let response = await fetch(`${API_URL}/api/portfolios/${portfolioId}`,{
    method: 'PUT',
    headers:{
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(portfolioData)
  })

  if (!response.ok) {
    throw new Error('Failed to save portfolio')
  }

    let data = await response.json()
    return data
}


export let getPortfolio = async (portfolioId) => {
  let response = await fetch(`${API_URL}/api/portfolios/${portfolioId}`)

  if (!response.ok) {
    throw new Error('Failed to load portfolio')
  }

  let data = await response.json()
  return data
}
