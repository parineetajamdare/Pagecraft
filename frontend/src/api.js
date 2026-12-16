
let API_URL = import.meta.env.VITE_API_URL

//check backend connection
export let checkApiHealth = async () => {
  let response = await fetch(`${API_URL}/api/health`)

  if (!response.ok) {
    throw new Error('API health check failed')
  }

  let data = await response.json()
  return data
}

//REGISTER NEW USER
export let registerUser = async(name,email,password)=>{
  let response = await fetch(`${API_URL}/api/auth/register` ,{
    method: 'POST',
    headers:{
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  })

  let data = await response.json()

  if(!response.ok){
    throw new Error(data.message || 'Registration failed')
  }
  return data
}

//LOG IN AN EXISTING USER
export let loginUser = async(email,password)=>{
  let response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body: JSON.stringify({ email,password })
  })

  let data = await response.json()
  if(!response.ok){
    throw new Error(data.message || 'Login failed')
  }
  return data
}

//CREATE A PORTFOLIO
export let createPortfolio = async (portfolioData, token) => {
  let response = await fetch(`${API_URL}/api/portfolios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(portfolioData)
  })

  let data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create portfolio')
  }

  return data
}

// RETRIEVE LOGGED-IN USER'S PORTFOLIO
export let getMyPortfolio = async (token) => {
  let response = await fetch(`${API_URL}/api/portfolios/mine`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  let data = await response.json()

  if (!response.ok) {
    let error = new Error(data.message || 'Failed to load portfolio')
    error.status = response.status
    throw error
  }

  return data
}

// SAVE AN EXISTING PORTFOLIO
export let savePortfolio = async (portfolioId, portfolioData, token) => {
  let response = await fetch(`${API_URL}/api/portfolios/${portfolioId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(portfolioData)
  })

  let data = await response.json()

  if (!response.ok) {
    let error = new Error(data.message || 'Failed to save portfolio')
    error.status = response.status
    throw error
  }

  return data
}

// RETRIEVE A PUBLIC PORTFOLIO
export let getPublicPortfolio = async(slug)=>{
  let response = await fetch(`${API_URL}/api/portfolios/public/${slug}`)

  let data = await response.json()

  if(!response.ok){
    let error = new Error(data.message || 'Failed to load public portfolio')
    error.status = response.status
    throw error 
  }

  return data
}

// PUBLISH A PORTFOLIO
export let publishPortfolio = async (portfolioId, token) => {
  let response = await fetch(`${API_URL}/api/portfolios/${portfolioId}/publish`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  let data = await response.json()

  if (!response.ok) {
    let error = new Error(data.message || 'Failed to publish portfolio')
    error.status = response.status
    throw error
  }

  return data
}

// UNPUBLISH A PORTFOLIO
export let unpublishPortfolio = async (portfolioId, token) => {
  let response = await fetch(`${API_URL}/api/portfolios/${portfolioId}/publish`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  let data = await response.json()

  if (!response.ok) {
    let error = new Error(data.message || 'Failed to unpublish portfolio')
    error.status = response.status
    throw error
  }

  return data
}


