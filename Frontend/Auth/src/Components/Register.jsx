 import { useState } from 'react'
import axios from 'axios'
import './Register.css'
import { useNavigate } from 'react-router-dom'

function Register() {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePassword = (password) => {
    const passwordRegex =  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    return passwordRegex.test(password)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateEmail(email)) {
      alert('Please enter a valid email address.')
      return
    }

    if (!validatePassword(password)) {
      alert('Password must be at least 8 characters long and contain both letters and numbers.')
      return
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        {
          username: username,
          email: email,
          password: password
        }
      )

      if (response.status === 201 && response.data.success) {
        alert(response.data.message)
        navigate('/')  // go back to login page
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Registration failed")
      } else {
        alert("Server not reachable")
      }
    }
  }

  return (
    <div className="register-container">
      <h2 className="register-heading">Register</h2>

      <form className="register-form" onSubmit={handleSubmit}>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <button
        className='loginbutton'
        onClick={() => navigate('/')}
      >
        Back to Login
      </button>
    </div>
  )
}

export default Register