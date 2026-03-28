 import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Login.css'

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email: email,
          password: password
        }
      )

      if (response.status === 200 && response.data.success) {
        // alert(response.data.message)
        // For now just alert success
        // Later you can navigate to dashboard
        navigate('/dashboard') 
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Login failed")
      } else {
        alert("Server not reachable")
      }
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <h2 className="login-heading">Login</h2>

        <form onSubmit={handleSubmit}>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <button
          type="button"
          className="registerbutton"
          onClick={() => navigate('/register')}
        >
          Register
        </button>

      </div>
    </div>
  )
}

export default Login