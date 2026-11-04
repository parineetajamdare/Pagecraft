
import { useState } from 'react'
import { registerUser, loginUser } from '../api'

function Auth(props) {
  let [isLogin, setIsLogin] = useState(true)
  let [name, setName] = useState('')
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let [message, setMessage] = useState('')
  let [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      let data
      if (isLogin) {
        data = await loginUser(email, password)
      } else {
        data = await registerUser(name, email, password)
      }
      if (isLogin) {
        props.onAuthSuccess(data)
      } else {
        setMessage('Registration successful! Please log in.')
        setIsLogin(true)
        setPassword('')
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <h1>Pagecraft</h1>

      <h2>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>

      <form onSubmit={handleSubmit}>

        {!isLogin && (
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : isLogin
              ? 'Login'
              : 'Register'}
        </button>

      </form>

      {message && <p>{message}</p>}

      <p>
        {isLogin
          ? "Don't have an account?"
          : 'Already have an account?'}
        
        <button
          type="button"
          onClick={() => {
            setIsLogin(!isLogin)
            setMessage('')
            setPassword('')
          }}
        >
          {isLogin ? 'Register' : 'Login'}
        </button>
      </p>
    </div>
  )
}

export default Auth
