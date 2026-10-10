
let API_URL = import.meta.env.VITE_API_URL

export let checkApiHealth = async () => {
  let response = await fetch(`${API_URL}/api/health`)

  if (!response.ok) {
    throw new Error('API health check failed')
  }

  let data = await response.json()
  return data
}
